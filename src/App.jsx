import axios from "axios";
import { Suspense, lazy } from "react";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import store from "../src/redux/store";

// Importación directa de Layout (para evitar fallback duplicado en nested routes)
import { HelmetProvider } from "react-helmet-async";
import Layout from "./components/Layouts/Layout";
import ReportsLayout from "./components/Layouts/ReportsLayout";
import Loader from "./components/Loader";

// Lazy-loaded pages
const Welcome = lazy(() => import("./pages/Welcome"));
const Start = lazy(() => import("./pages/Start"));
const DashBoard = lazy(() => import("./pages/Dashboard"));
const Usuarios = lazy(() => import("./pages/users/Usuarios"));
const Artesanos = lazy(() => import("./pages/Artesanos"));
const Almacenes = lazy(() => import("./pages/Almacenes"));
const Empaque = lazy(() => import("./pages/products/Empaque"));
const Tarimas = lazy(() => import("./pages/Tarimas"));
const Traspaleo = lazy(() => import("./pages/Traspaleo"));
const Viaticos = lazy(() => import("./pages/Viaticos"));
const Precios = lazy(() => import("./pages/Precios"));
const Productos = lazy(() => import("./pages/Productos"));
const Profile = lazy(() => import("./pages/profile"));
const Page404 = lazy(() => import("./pages/404"));
const SignIn = lazy(() => import("./pages/Login"));
const Lotes = lazy(() => import("./pages/products/Lotes"));
const Lote = lazy(() => import("./pages/products/Lote"));
const Usuario = lazy(() => import("./pages/users/Usuario"));
const Artesano = lazy(() => import("./pages/Artesano"));
const Producto = lazy(() => import("./pages/Producto"));
const Clientes = lazy(() => import("./pages/Clientes"));
const Scrapt = lazy(() => import("./pages/Scrapt"));
const Devoluciones = lazy(() => import("./pages/Devoluciones"));
const Cliente = lazy(() => import("./pages/Cliente"));
const SingleScrapt = lazy(() => import("./pages/SingleScrapt"));
const Almacen = lazy(() => import("./pages/Almacen"));
const Box = lazy(() => import("./pages/Box"));
const Devolucion = lazy(() => import("./pages/Devolucion"));
const Tarima = lazy(() => import("./pages/Tarima"));
const SingleTraspaleo = lazy(() => import("./pages/SingleTraspaleo"));
const Etiquetas = lazy(() => import("./pages/Labels"));
const Pedidos = lazy(() => import("./pages/Pedidos"));
const Pedido = lazy(() => import("./pages/Pedido"));
const Transits = lazy(() => import("./pages/Transits"));
const Sales = lazy(() => import("./pages/Sales"));
const Sale = lazy(() => import("./components/Sale"));
const Descargas = lazy(() => import("./pages/Descargas"));
const Desentarimar = lazy(() => import("./pages/Desentarimar"));
const Pagos = lazy(() => import("./pages/Pagos"));
const Checker = lazy(() => import("./pages/users/Checker"));
const Checks = lazy(() => import("./pages/users/Checks"));
const BoxReport = lazy(() => import("./pages/reports/BoxReport"));

axios.defaults.baseURL = import.meta.env.VITE_URL;

const App = () => {
  return (
    <BrowserRouter>

      <HelmetProvider>

        <Provider store={store}>
          <Suspense fallback={<Loader />}>
            <Routes>
              {/* Público */}
              <Route path="" element={<Welcome />} />
              <Route path="/auth/sign-in" element={<SignIn />} />
              <Route path="*" element={<Page404 />} />


              <Route path="/reportes/*" element={<ReportsLayout />}>
                <Route path="detalle-caja" element={<BoxReport />} />
                <Route path="*" element={<Page404 />} />
              </Route>

              {/* Rutas protegidas */}
              <Route path="/admin/*" element={<Layout />}>
                <Route path="" element={<Start />} />
                <Route path="dashboard" element={<DashBoard />} />
                <Route path="usuarios" element={<Usuarios />} />
                <Route path="usuario" element={<Usuario />} />
                <Route path="artesanos" element={<Artesanos />} />
                <Route path="almacenes" element={<Almacenes />} />
                <Route path="empaque" element={<Empaque />} />
                <Route path="tarimas" element={<Tarimas />} />
                <Route path="traspaleo" element={<Traspaleo />} />
                <Route path="viaticos" element={<Viaticos />} />
                <Route path="precios" element={<Precios />} />
                <Route path="productos" element={<Productos />} />
                <Route path="profile" element={<Profile />} />
                <Route path="lotes" element={<Lotes />} />
                <Route path="lote" element={<Lote />} />
                <Route path="artesano" element={<Artesano />} />
                <Route path="producto" element={<Producto />} />
                <Route path="clientes" element={<Clientes />} />
                <Route path="scrapt" element={<Scrapt />} />
                <Route path="devoluciones" element={<Devoluciones />} />
                <Route path="cliente" element={<Cliente />} />
                <Route path="singlescrapt" element={<SingleScrapt />} />
                <Route path="almacen" element={<Almacen />} />
                <Route path="caja" element={<Box />} />
                <Route path="devolucion" element={<Devolucion />} />
                <Route path="tarima" element={<Tarima />} />
                <Route path="singletraspaleo" element={<SingleTraspaleo />} />
                <Route path="etiquetas" element={<Etiquetas />} />
                <Route path="pedidos" element={<Pedidos />} />
                <Route path="pedido" element={<Pedido />} />
                <Route path="transitos" element={<Transits />} />
                <Route path="ventas" element={<Sales />} />
                <Route path="venta" element={<Sale />} />
                <Route path="descargas" element={<Descargas />} />
                <Route path="desentarimar" element={<Desentarimar />} />
                <Route path="pagos" element={<Pagos />} />
                <Route path="checador" element={<Checker />} />
                <Route path="checks" element={<Checks />} />
                <Route path="*" element={<Page404 />} />
              </Route>
            </Routes>
          </Suspense>
        </Provider>
      </HelmetProvider>
    </BrowserRouter>
  );
};

export default App;
