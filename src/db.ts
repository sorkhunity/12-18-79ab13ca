// Global persistent local database and auth for the app
import { INITIAL_CHARACTERS, INITIAL_COURSES, PLANS } from './data/mockData';
import { Character, Course, Order, AppUser } from './types';

interface QueryOptions {
  limit?: number;
  offset?: number;
  where?: Record<string, any>;
  search?: { q: string; fields: string[] };
  order?: { field: string; dir: 'asc' | 'desc' };
}

// LocalStorage helpers
const getStorage = (key: string): any[] => {
  try {
    const raw = localStorage.getItem(`karakterinoo_${key}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const setStorage = (key: string, data: any[]) => {
  try {
    localStorage.setItem(`karakterinoo_${key}`, JSON.stringify(data));
  } catch {}
};

// Seed initial data if empty
const initSeed = () => {
  if (getStorage('characters').length === 0) {
    const seeded = INITIAL_CHARACTERS.map((c, idx) => ({
      ...c,
      id: `char_${idx + 1}_${Date.now()}`,
      created_at: new Date(Date.now() - idx * 3600000).toISOString()
    }));
    setStorage('characters', seeded);
  }

  if (getStorage('courses').length === 0) {
    const seeded = INITIAL_COURSES.map((c, idx) => ({
      ...c,
      id: `course_${idx + 1}_${Date.now()}`,
      created_at: new Date(Date.now() - idx * 7200000).toISOString()
    }));
    setStorage('courses', seeded);
  }

  if (getStorage('users').length === 0) {
    const defaultUser: AppUser = {
      id: 'owner_sorkh_1',
      name: 'مدیر کل کاراکترینو',
      email: 'owner@karakterinoo.ir',
      avatar: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
      plan: 'پلن طلایی',
      role: 'owner',
      status: 'active',
      profile: { interest: 'گرافیک و انیمیشن سه‌بعدی', level: 'پیشرفته' },
      created_at: new Date().toISOString()
    };
    setStorage('users', [defaultUser]);
  }
};

initSeed();

// Listeners for multi-tab liveness
const listeners: Record<string, (() => void)[]> = {};
const notify = (collection: string) => {
  if (listeners[collection]) {
    listeners[collection].forEach(cb => cb());
  }
};

export const db = {
  async list(collection: string): Promise<any[]> {
    return getStorage(collection);
  },

  async query(collection: string, opts?: QueryOptions): Promise<{ rows: Array<any & { id: string }>; total: number }> {
    let rows = getStorage(collection);

    if (opts?.where) {
      rows = rows.filter(row => {
        return Object.entries(opts.where!).every(([k, v]) => row[k] === v);
      });
    }

    if (opts?.search && opts.search.q) {
      const q = opts.search.q.toLowerCase().trim();
      const fields = opts.search.fields;
      rows = rows.filter(row => {
        return fields.some(f => {
          const val = row[f];
          return val && String(val).toLowerCase().includes(q);
        });
      });
    }

    if (opts?.order) {
      const { field, dir } = opts.order;
      rows.sort((a, b) => {
        const va = a[field] ?? '';
        const vb = b[field] ?? '';
        if (va < vb) return dir === 'asc' ? -1 : 1;
        if (va > vb) return dir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    const total = rows.length;
    const limit = opts?.limit ?? rows.length;
    const offset = opts?.offset ?? 0;
    const paged = rows.slice(offset, offset + limit);

    return { rows: paged, total };
  },

  async get(collection: string, id: string): Promise<any | null> {
    const rows = getStorage(collection);
    return rows.find(r => r.id === id) || null;
  },

  async insert(collection: string, data: any): Promise<any> {
    const rows = getStorage(collection);
    const newRow = {
      ...data,
      id: `${collection.slice(0, 4)}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    rows.unshift(newRow);
    setStorage(collection, rows);
    notify(collection);
    return newRow;
  },

  async update(collection: string, id: string, patch: any): Promise<any> {
    const rows = getStorage(collection);
    const index = rows.findIndex(r => r.id === id);
    if (index === -1) throw new Error('Row not found');
    const updated = {
      ...rows[index],
      ...patch,
      updated_at: new Date().toISOString()
    };
    rows[index] = updated;
    setStorage(collection, rows);
    notify(collection);
    return updated;
  },

  async remove(collection: string, id: string): Promise<boolean> {
    let rows = getStorage(collection);
    const len = rows.length;
    rows = rows.filter(r => r.id !== id);
    setStorage(collection, rows);
    notify(collection);
    return rows.length < len;
  },

  subscribe(collection: string, cb: () => void): () => void {
    if (!listeners[collection]) listeners[collection] = [];
    listeners[collection].push(cb);
    return () => {
      listeners[collection] = listeners[collection].filter(f => f !== cb);
    };
  }
};

// Current signed-in user session state in localStorage
const CURRENT_USER_KEY = 'karakterinoo_current_user_id';

export const auth = {
  async me(): Promise<{ actorId: string; role: 'owner' | 'member'; user: AppUser | null }> {
    const currentId = localStorage.getItem(CURRENT_USER_KEY) || 'owner_sorkh_1';
    const users = getStorage('users');
    let user = users.find((u: AppUser) => u.id === currentId);
    
    if (!user && users.length > 0) {
      user = users[0];
      localStorage.setItem(CURRENT_USER_KEY, user.id);
    }

    if (!user) {
      return { actorId: '', role: 'member', user: null };
    }

    return {
      actorId: user.id,
      role: user.role,
      user
    };
  },

  async login(credentials: { email: string; password?: string }): Promise<{ user: AppUser }> {
    const users = getStorage('users');
    const found = users.find((u: AppUser) => u.email.toLowerCase() === credentials.email.toLowerCase());
    
    if (found) {
      localStorage.setItem(CURRENT_USER_KEY, found.id);
      return { user: found };
    }

    // If logging in as owner with sorkh account
    if (credentials.email.toLowerCase() === 'owner@karakterinoo.ir') {
      const ownerUser: AppUser = {
        id: 'owner_sorkh_1',
        name: 'مدیر کل کاراکترینو',
        email: 'owner@karakterinoo.ir',
        avatar: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
        plan: 'پلن طلایی',
        role: 'owner',
        status: 'active',
        profile: { interest: 'گرافیک و انیمیشن', level: 'پیشرفته' },
        created_at: new Date().toISOString()
      };
      users.unshift(ownerUser);
      setStorage('users', users);
      localStorage.setItem(CURRENT_USER_KEY, ownerUser.id);
      return { user: ownerUser };
    }

    throw new Error('کاربری با این ایمیل یافت نشد. لطفا ابتدا ثبت‌نام کنید.');
  },

  async loginWithGoogle(): Promise<{ user: AppUser }> {
    const users = getStorage('users');
    let googleUser = users.find((u: AppUser) => u.email === 'gamer.teen@karakterinoo.ir');
    
    if (!googleUser) {
      googleUser = {
        id: `user_google_${Date.now()}`,
        name: 'آریا گرافیک',
        email: 'gamer.teen@karakterinoo.ir',
        avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
        plan: 'پلن برنز',
        role: 'member',
        status: 'active',
        profile: { interest: 'ساخت کاراکتر بازی', level: 'متوسط' },
        created_at: new Date().toISOString()
      };
      users.push(googleUser);
      setStorage('users', users);
    }

    localStorage.setItem(CURRENT_USER_KEY, googleUser.id);
    return { user: googleUser };
  },

  async register(data: { name: string; email: string; password?: string; profile?: any }): Promise<{ user: AppUser }> {
    const users = getStorage('users');
    const existing = users.find((u: AppUser) => u.email.toLowerCase() === data.email.toLowerCase());
    if (existing) {
      throw new Error('این ایمیل قبلاً ثبت‌نام کرده است. لطفاً وارد شوید.');
    }

    const newUser: AppUser = {
      id: `user_${Date.now()}`,
      name: data.name,
      email: data.email,
      avatar: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
      plan: 'رایگان',
      role: data.email === 'owner@karakterinoo.ir' ? 'owner' : 'member',
      status: 'active',
      profile: data.profile || { interest: 'طراحی کاراکتر گیم', level: 'مبتدی' },
      created_at: new Date().toISOString()
    };

    users.push(newUser);
    setStorage('users', users);
    localStorage.setItem(CURRENT_USER_KEY, newUser.id);
    return { user: newUser };
  },

  async logout(): Promise<void> {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  async updateProfile(patch: { name?: string; profile?: any }): Promise<{ user: AppUser }> {
    const current = await this.me();
    if (!current.user) throw new Error('ابتدا وارد شوید');
    const users = getStorage('users');
    const idx = users.findIndex((u: AppUser) => u.id === current.user?.id);
    if (idx === -1) throw new Error('کاربر یافت نشد');

    const updated = {
      ...users[idx],
      ...(patch.name ? { name: patch.name } : {}),
      ...(patch.profile ? { profile: { ...users[idx].profile, ...patch.profile } } : {})
    };

    users[idx] = updated;
    setStorage('users', users);
    return { user: updated };
  },

  async purchasePlan(data: { planId: string; planName: string; amount: number; currency: string }): Promise<Order> {
    const current = await this.me();
    const user = current.user;
    if (!user) throw new Error('برای خرید باید وارد حساب کاربری خود شوید.');

    const orders = getStorage('orders');
    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      userName: user.name,
      userEmail: user.email,
      planName: data.planName,
      price: data.amount,
      status: 'pending',
      date: new Date().toLocaleDateString('fa-IR'),
      created_at: new Date().toISOString()
    };

    orders.unshift(newOrder);
    setStorage('orders', orders);
    notify('orders');
    return newOrder;
  },

  async listPurchases(): Promise<Order[]> {
    return getStorage('orders');
  },

  async listUsers(searchQ?: string): Promise<AppUser[]> {
    let users = getStorage('users');
    if (searchQ) {
      const q = searchQ.toLowerCase();
      users = users.filter((u: AppUser) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }
    return users;
  },

  async setUserStatus(userId: string, status: 'active' | 'suspended'): Promise<AppUser> {
    const users = getStorage('users');
    const idx = users.findIndex((u: AppUser) => u.id === userId);
    if (idx === -1) throw new Error('کاربر یافت نشد');
    users[idx].status = status;
    setStorage('users', users);
    notify('users');
    return users[idx];
  },

  async reviewPurchase(purchaseId: string, status: 'approved' | 'rejected', note?: string): Promise<Order> {
    const orders = getStorage('orders');
    const idx = orders.findIndex((o: Order) => o.id === purchaseId);
    if (idx === -1) throw new Error('سفارش یافت نشد');
    
    orders[idx].status = status;
    if (note) orders[idx].note = note;
    setStorage('orders', orders);

    if (status === 'approved') {
      const users = getStorage('users');
      const buyerEmail = orders[idx].userEmail;
      const uIdx = users.findIndex((u: AppUser) => u.email === buyerEmail);
      if (uIdx !== -1) {
        users[uIdx].plan = orders[idx].planName;
        setStorage('users', users);
        notify('users');
      }
    }

    notify('orders');
    return orders[idx];
  },

  async listContent(): Promise<any[]> {
    return getStorage('courses');
  },

  async saveContent(data: any): Promise<any> {
    return db.insert('courses', data);
  },

  async deleteContent(id: string): Promise<boolean> {
    return db.remove('courses', id);
  },

  async uploadMedia(file: File): Promise<{ path: string; kind: string; url: string; name: string; size: number; mimeType: string }> {
    return {
      path: `media_${Date.now()}`,
      kind: file.type.startsWith('video') ? 'video' : 'image',
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      mimeType: file.type
    };
  }
};
