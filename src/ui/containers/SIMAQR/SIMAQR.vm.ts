import { useEffect, useState, useRef, useCallback } from "react";
import { SIMAQRType } from "./SIMAQR.type";
import { useSIMALogin } from "@/app/entities/SIMA/api/SIMALoginApi";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks/useRedux";
import { setResetModal } from "@/app/store/modalSlice";
import { setCookie } from "@/app/utils/cookies";
import { toastify } from "@/ui/shared/Toast";
import { jwtDecode } from "jwt-decode";

const TOTAL_TIME = 5 * 60;
const MAX_RETRY = 5;

export const SIMAQRVM = ({ onExpire }: SIMAQRType) => {
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const { data, isPending, isError } = useSIMALogin();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const wsRef = useRef<WebSocket | null>(null);
  const retryCountRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timeLeftRef = useRef(TOTAL_TIME);

  const operationId = data?.operationId;
  const qrUrl = data?.qrUrl;
  const WS_BASE_URL = import.meta.env.VITE_WS_URL;

  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  const getDefaultRouteByRole = (roleId: string | number) => {
    switch (Number(roleId)) {
      case ActorTypeEnum.ADMIN:
        return "/reports";
      case ActorTypeEnum.OPERATOR:
      case ActorTypeEnum.LEADER:
      case ActorTypeEnum.APPROVER:
        return "/ideas";
      default:
        return "/";
    }
  };

  const connectWS = useCallback(() => {
    if (
      !operationId ||
      timeLeftRef.current <= 0 ||
      retryCountRef.current >= MAX_RETRY
    )
      return;

    if (
      wsRef.current?.readyState === WebSocket.OPEN ||
      wsRef.current?.readyState === WebSocket.CONNECTING
    )
      return;

    const url = `${WS_BASE_URL}/Auth/socket?operationId=${operationId}`;
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WS bağlantısı quruldu");
      retryCountRef.current = 0;
    };

    ws.onmessage = (event) => {
      const message = event.data;
      if (typeof message === "string" && message.split(".").length === 3) {
        try {
          const decodedToken = jwtDecode<{ CurrentRoleId: string | number }>(
            message,
          );
          toastify.success("Uğurlu əməliyyat");
          setCookie("token", message, 10);
          if (decodedToken?.CurrentRoleId) {
            const roleId = String(decodedToken.CurrentRoleId);
            setCookie("actorTypeId", roleId, 10);
            dispatch(setResetModal());
            navigate(getDefaultRouteByRole(roleId));
          }
        } catch (err) {
          console.error("JWT decode xətası:", err);
        }
      }
    };

    ws.onclose = (e) => {
      console.log("WS bağlandı", e.code);

      if (
        wsRef.current !== null &&
        timeLeftRef.current > 0 &&
        retryCountRef.current < MAX_RETRY
      ) {
        retryCountRef.current++;
        const delay = Math.min(
          1000 * Math.pow(2, retryCountRef.current),
          10000,
        );

        console.log(`Reconnect cəhdi #${retryCountRef.current} (${delay}ms)`);
        timeoutRef.current = setTimeout(() => {
          connectWS();
        }, delay);
      }
    };

    ws.onerror = (err) => console.error("WS xətası:", err);
  }, [operationId, WS_BASE_URL, navigate, dispatch]);

  useEffect(() => {
    if (operationId) {
      connectWS();
    }
    return () => {
      const socket = wsRef.current;
      wsRef.current = null;
      socket?.close();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [operationId, connectWS]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onExpire();
          wsRef.current?.close();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;

  return {
    qrUrl,
    formattedTime,
    data,
    isPending,
    isError,
    minutes,
    seconds,
  };
};
