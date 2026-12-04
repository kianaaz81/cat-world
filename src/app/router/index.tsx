import { createBrowserRouter } from "react-router-dom";

import Home from "../../pages/Home";
import Breeds from "../../pages/Breeds";
import Gallery from "../../pages/Gallery";
import Favorites from "../../pages/Favorites";
import MainLayout from "../../components/MainLayout";
import BreedDetailsPage from "../../pages/BreedDetails";
import QuizPage from "../../features/quiz/pages/QuizPage";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/breeds",
        element: <Breeds />,
      },
      {
        path: "/gallery",
        element: <Gallery />,
      },
      {
        path: "/favorites",
        element: <Favorites />,
      },
      {
        path: "/breeds/:breedId",
        element: <BreedDetailsPage />,
      },
      {
        path: "/quiz",
        element: <QuizPage/>
      }
    ],
  },
]);