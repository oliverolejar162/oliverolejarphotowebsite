import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    HydrateFallback: Layout,
    children: [
      { index: true, Component: HomePage },
      {
        path: "portfolio",
        lazy: () =>
          import("./components/FullPortfolioPage").then((m) => ({
            Component: m.FullPortfolioPage,
          })),
      },
      {
        path: "pricing",
        lazy: () =>
          import("./components/PricingPage").then((m) => ({
            Component: m.PricingPage,
          })),
      },
      {
        path: "pricing/:service",
        lazy: () =>
          import("./components/PricingPage").then((m) => ({
            Component: m.PricingPage,
          })),
      },
      {
        path: "faq",
        lazy: () =>
          import("./components/FaqPage").then((m) => ({
            Component: m.FaqPage,
          })),
      },
    ],
  },
]);
