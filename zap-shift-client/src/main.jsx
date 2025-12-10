import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "swiper/css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { router } from './routes/router';
import { RouterProvider } from 'react-router';
import AuthProvider from './providers/AuthProvider';
import {Toaster} from "react-hot-toast"
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <Toaster />
      <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      </QueryClientProvider>
    </AuthProvider>
  </StrictMode>
);
