import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools/production";
import AppRoutes from "@/app/routes";
import { Tooltip } from "react-tooltip";
import { ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import Modal from "./ui/shared/Modal";
import Button from "./ui/shared/Button";
import { ButtonVariantsEnum } from "./data/enum/button_variants.enum";
import { CallOutWarning } from "./data/assets/vectors";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const [showSessionModal, setShowSessionModal] = useState(false);

  useEffect(() => {
    const handler = () => {
      setShowSessionModal(true);
    };

    window.addEventListener("TOKEN_EXPIRED", handler);

    return () => {
      window.removeEventListener("TOKEN_EXPIRED", handler);
    };
  }, []);

  const handleLogout = () => {
    document.cookie = "token=; Max-Age=0";
    document.cookie = "actorTypeId=; Max-Age=0";
    window.location.href = "/login";
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="h-full w-full">
        <AppRoutes />
      </div>

      <Tooltip id="my-tooltip" />

      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar
        limit={5}
        theme="light"
      />

      <ReactQueryDevtools initialIsOpen={false} />

      <Modal
        visible={showSessionModal}
        setVisible={setShowSessionModal}
        dialogClassName="rounded-3xl bg-white w-154 px-10 pb-10"
        backgroundClassName="bg-modalBackground backdrop-blur-lg "
        clickOutside={false}
      >
        <div className="flex items-center justify-center flex-col p-10 text-center">
          <CallOutWarning />
          <h2 className="text-30px400 pt-5">Sessiya müddəti bitmişdir</h2>
          <p>Davam etmək üçün hesabınıza yenidən daxil olun</p>
        </div>
        <Button variant={ButtonVariantsEnum.FILLED} onClick={handleLogout}>Giriş səhifəsinə keç</Button>
      </Modal>
    </QueryClientProvider>
  );
}

export default App;
