import  { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { store } from "./app/store";
import "@/index.css";
import Loading from "./ui/shared/Loading/index.tsx";

const App = lazy(() => import("./App.tsx"));

const router = createBrowserRouter([
  {
    path: "/*",
    element: <App />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <Suspense fallback={<Loading/>}>
      <RouterProvider router={router} />
    </Suspense>
  </Provider>
);
