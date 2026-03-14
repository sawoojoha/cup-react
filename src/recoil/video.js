import { atom, atomFamily } from "recoil";
import { recoilPersist } from "recoil-persist";

const {persistAtom} = recoilPersist()


// videoId별로 좋아요 상태를 관리하는 atom
export const likeState = atomFamily({
    key: "likeState",
    default: false, // 기본 값은 false (좋아요 안함)
    effects_UNSTABLE: [persistAtom],  // persistAtom 효과 추가
  });
export const boardOrVideoState = atom({
    key:"state",
    default:false,
    effects_UNSTABLE:[persistAtom]
})
