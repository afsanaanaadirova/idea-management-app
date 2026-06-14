import { useAppSelector } from "@/app/hooks/useRedux";
import { useDispatch } from "react-redux";

const LoginContainerVM = () => {
  const showSidebar = useAppSelector(
    (state) => state.mobileScreenChange.showSidebar
  );
  const dispatch = useDispatch();
  return { showSidebar, dispatch };
};

export default LoginContainerVM;
