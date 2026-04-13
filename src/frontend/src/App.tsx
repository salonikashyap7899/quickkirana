import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import React, { Suspense } from "react";
import { Toaster } from "sonner";
import { CartButton } from "./components/CartButton";
import { Layout } from "./components/Layout";

// Lazy-loaded pages
const HomePage = React.lazy(() => import("./pages/HomePage"));
const ProductDetailPage = React.lazy(() => import("./pages/ProductDetailPage"));
const CheckoutPage = React.lazy(() => import("./pages/CheckoutPage"));
const OtpPage = React.lazy(() => import("./pages/OtpPage"));
const TrackingPage = React.lazy(() => import("./pages/TrackingPage"));
const SearchPage = React.lazy(() => import("./pages/SearchPage"));
const AdminPage = React.lazy(() => import("./pages/AdminPage"));
const AdminOrdersPage = React.lazy(
  () => import("./pages/admin/AdminOrdersPage"),
);
const AdminProductsPage = React.lazy(
  () => import("./pages/admin/AdminProductsPage"),
);
const AdminStockPage = React.lazy(() => import("./pages/admin/AdminStockPage"));
const AdminSettingsPage = React.lazy(
  () => import("./pages/admin/AdminSettingsPage"),
);

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground font-body">Loading...</p>
      </div>
    </div>
  );
}

// Root route wraps everything in Layout
const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <RouterOutlet />
      </Suspense>
      <CartButton />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "oklch(1.0 0.0 0)",
            border: "1px solid oklch(0.92 0.008 260)",
            color: "oklch(0.12 0.015 260)",
          },
        }}
      />
    </Layout>
  ),
});

// Individual routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/product/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProductDetailPage />
    </Suspense>
  ),
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CheckoutPage />
    </Suspense>
  ),
});

const otpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/otp",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <OtpPage />
    </Suspense>
  ),
});

const trackingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/track",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TrackingPage />
    </Suspense>
  ),
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SearchPage />
    </Suspense>
  ),
});

const categoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/categories",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPage />
    </Suspense>
  ),
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/orders",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminOrdersPage />
    </Suspense>
  ),
});

const adminProductsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/products",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminProductsPage />
    </Suspense>
  ),
});

const adminStockRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/stock",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminStockPage />
    </Suspense>
  ),
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/settings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminSettingsPage />
    </Suspense>
  ),
});

// Build the route tree
const routeTree = rootRoute.addChildren([
  homeRoute,
  productDetailRoute,
  checkoutRoute,
  otpRoute,
  trackingRoute,
  searchRoute,
  categoriesRoute,
  adminRoute,
  adminOrdersRoute,
  adminProductsRoute,
  adminStockRoute,
  adminSettingsRoute,
]);

const router = createRouter({ routeTree });

// Augment the TanStack Router module for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// RouterOutlet renders the matched child route
function RouterOutlet() {
  return <Outlet />;
}

export default function App() {
  return <RouterProvider router={router} />;
}
