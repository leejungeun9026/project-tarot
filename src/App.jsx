import { Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import BottomNav from "./components/common/AskSwiper";
import GlobalAlertDialog from "./components/common/GlobalAlertDialog";
import TopNav from "./components/common/TopNav";
import { containerHeight } from "./constants/appHeight";
import AuthGuard from "./guards/AuthGuard";
import { Role } from "./models/Role";
import NotFound from "./pages/error/NotFound";
import UnAuthorized from "./pages/error/UnAuthorized";
import Guide from "./pages/guide/Guide";
import Home from "./pages/Home";
import Reading from "./pages/reading/Reading";
import Join from "./pages/user/Join";
import Login from "./pages/user/Login";
import MyPage from "./pages/user/MyPage";

function App() {
  return (
    <div className="App m-auto min-w-xs max-w-3xl max-h-lvh h-full flex flex-col justify-start align-stretch overflow-hidden">
      <TopNav />
      <div className="container max-w-3xl overflow-y-auto" style={containerHeight}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/reading" element={<Reading />} />
          <Route path="/mypage" element={
            <AuthGuard roles={[Role.ADMIN, Role.USER]}>
              <MyPage />
            </AuthGuard>
          } />
          <Route path="/login" element={<Login />}></Route>
          <Route path="/join" element={<Join />}></Route>

          <Route path="/401" element={<UnAuthorized />}></Route>
          <Route path="/404" element={<NotFound />}></Route>
          <Route path="/*" element={<NotFound />}></Route>
        </Routes>
      </div>
      <BottomNav />

      {/* globalComponent */}
      <Toaster position="bottom-center" />
      <GlobalAlertDialog />
    </div>
  );
}

export default App;
