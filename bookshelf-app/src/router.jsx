import {createBrowserRouter} from 'react-router'
import MainLayout from './layouts/MainLayout/MainLayout'
import MainPage from './pages/MainPage'
import NotFoundPage from './pages/NotFoundPage'
import AddPage from './pages/AddPage'
import MyBooksPage from './pages/MyBooksPage'
import BookPage from './pages/BookPage'
import StatsPage from './pages/StatsPage'
import ErrorPage from './pages/ErrorPage'
import { LoadingPage } from './pages/LoadingPage'

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {index: true, Component: MainPage, ErrorBoundary: ErrorPage, HydrateFallback: LoadingPage},
            {path: '/add', Component: AddPage, ErrorBoundary: ErrorPage, HydrateFallback: LoadingPage},
            {path: '/books', Component: MyBooksPage, ErrorBoundary: ErrorPage, HydrateFallback: LoadingPage},
            {path: '/books/:id', Component: BookPage, ErrorBoundary: ErrorPage, HydrateFallback: LoadingPage},
            {path: '/stats', Component: StatsPage, ErrorBoundary: ErrorPage, HydrateFallback: LoadingPage},
            {path: '*', Component: NotFoundPage, ErrorBoundary: ErrorPage, HydrateFallback: LoadingPage}
        ]
    }
])