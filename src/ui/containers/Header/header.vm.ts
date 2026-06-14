import { useAppDispatch, useAppSelector } from "@/app/hooks/useRedux"
import { getCookie } from "@/app/utils/cookies";
import { jwtDecode, JwtPayload } from "jwt-decode";

export const HeaderVM = () => {
  interface CustomJwtPayload extends JwtPayload {
    UserName?: string;
    UserSurname?: string;
    Roles: string[];
    CurrentRoleId:string
  }
  const header = useAppSelector((state) => state.header)
  const modal = useAppSelector((state) => state.modal);
  const dispatch = useAppDispatch();
  const token = getCookie("token")
  let decodedToken: CustomJwtPayload | null = null;

  if (token) {
    try {
      decodedToken = jwtDecode<CustomJwtPayload>(token);
    } catch (error) {
      console.log("Invalid token", error);
    }
  }
  return {
    header, modal, dispatch, decodedToken
  }
}