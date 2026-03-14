import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom"
import { RecoilRoot } from 'recoil';
import Studio from './studio/Studio';
import AuthRoutes from './auth/AuthRoutes';
import VideoDetail from './watch/VideoDetail';
import { Stream } from './watch/Stream';
import Home from './homepage/Home';
import { Google } from './login/Google';
import Comments from './comment/Comment';
import MyComponent from './MyComponent';
import SearchResults from './watch/SearchResults';
import UserProfile from './studio/UserProfile';
import MyProfile from './studio/MyProfile';
import LoginSuccess from './login/LoginSuccess';
import Apppp from './apppp';
import Board from './board/Board';
import SeeBoard from './board/SeeBoard';
import InBoard from './board/InBoard';
import Load from './homepage/Load';
import VideoLoad from './homepage/Ad';
import PaypalIntegration from './paypal/PaypalIntegration';
import PaypalSuccess from './paypal/PaypalSuccess';
import PaymentError from './paypal/PaypalError';
import Checkout from './paypal/Checkout';
import Purchase from './purchase/Purchase';
import ToToTest from './homepage/ToToTest';
import Totest from './homepage/Totest';
import Optimal from './videoFrame/preview/Optimal';
import SpriteImage from './homepage/SpriteImage';
import History from './history/Histroy';

import TagSearch from './search/TagSearch';
import SeePicture from './homepage/SeePicture';
import InPicture from './homepage/InPicture';
import PaymentCancelled from './paypal/PaypalCancelled';
import Ad from './homepage/Ad';
import PaypalLoginSuccess from './paypal/PaypalLoginSuccess';



function App() {
  return (

<BrowserRouter>
<RecoilRoot>
<Routes>
<Route path='history' element={< History/>} />
<Route path='comments' element={< Comments/>} />
<Route path='watch' element={< VideoDetail/>} />
<Route path='ToTest' element={< Totest/>} />
<Route path='/whereyou' element={< ToToTest/>} />
<Route path='/searchh' element={< SearchResults/>} />
<Route path ="/search/tag/:tag" element={< TagSearch/>} />
<Route path="/login/success" element={<LoginSuccess />} />
<Route path="/My" element={<MyComponent/>} />
<Route path='/apppp' element={< Apppp/>} />
<Route path='/' element={< Home />} />
<Route path='load' element={< Load />} />
<Route path='ad' element={<  Ad/>} />
<Route path ="/day" element={< Stream/>} />
<Route path ="/google" element={< Google/>} />
<Route path ="/board" element={< Board/>} />
<Route path ="/seeBoard" element={< SeeBoard/>} />
<Route path ="/paypal" element={< PaypalIntegration/>} />
<Route path ="/payment/success" element={< PaypalSuccess/>} />
<Route path ="/payment/cancel?token" element={<PaymentCancelled/>} />
<Route path ="/paypaltwo" element={< Checkout/>} />
<Route path ="/payment/failure" element={< PaymentError/>} />
<Route path='/board/:id' element={< InBoard/>} />
<Route path ="/UserProfile/:id" element={< UserProfile/>} />
<Route path ="/MyProfile/*" element={< MyProfile/>} />
<Route path ="/purchase" element={<Purchase/>} />
<Route path ="/optimal" element={<Optimal/>} />
<Route path ="/spriteImage" element={<SpriteImage/>} />
<Route path ="/picture" element={<SeePicture/>} />
<Route path ="/picture/:id" element={<InPicture/>} />
<Route path ="/paypal-success" element={<PaypalLoginSuccess/>} />

<Route element={<AuthRoutes />}>
<Route path='/studio/*' element={< Studio/>} />
</Route> 
</Routes>
</RecoilRoot>
</BrowserRouter>
  );
}

export default App;
