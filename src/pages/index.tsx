import AuthenticatedRoute from "@/services/hoc/useAuthenticatedRoute";
import { permanentRedirect } from "next/navigation";
import { NextPage } from "next";
import { useRouter } from "next/router";
import { useEffect } from "react";

const Home: NextPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace("/shifts");
  }, []);

  return null;
};

export default AuthenticatedRoute(Home);
