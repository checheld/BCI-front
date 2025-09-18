import { useEffect } from "react";
import SocketApi from "../api/socket/socketApi";

export const useConnectSocket = () => {
  useEffect(() => {
    SocketApi.createConnection();
  }, []);
};
