import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const {persistAtom} = recoilPersist()

export const modalActivceState = atom({
    key:"modalActiveState",
    default:true,
    effects_UNSTABLE:[persistAtom],
    
})
export const isEditingState = atom({
    key:"isEditingState",
    default:false,
    effects_UNSTABLE:[persistAtom],
})
export const selectedVideoState = atom({
    key:"selectedVideoState",
    default:null,
    effects_UNSTABLE:[persistAtom],
})
export const isDropMenuOpenState  = atom({
     key: "isDropMenuOpenState", // ✅ 중복 없는 새 키로 변경
    default:false,
    effects_UNSTABLE:[persistAtom],
})
export const uploadingVideosState  = atom({
     key: "uploadingVideos", // ✅ 중복 없는 새 키로 변경
    default:[],
    effects_UNSTABLE:[persistAtom],
})


