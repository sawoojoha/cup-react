import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';

const { persistAtom } = recoilPersist();

export const paypalUserState = atom({
  key: 'paypalUserState',
  default: {
    isAuthenticated: false,
    email: null,
    userId: null,
    exp: null, // 🔥 JWT 만료 시간 (ms)
  },
  effects_UNSTABLE: [persistAtom],
});
