import {
    createBrowserRouter,
    RouterProvider,
} from 'react-router-dom';

import Layout from '@/components/Layout';

import Home from '@/pages/home/Home';

import About from '@/pages/about/About';

import Illustrations from '@/pages/illustrations/Illustrations';
import IllustrationDetail from '@/pages/illustrations/IllustrationDetail';

import Characters from '@/pages/characters/Characters';
import CharacterDetail from '@/pages/characters/CharacterDetail';

import Novels from '@/pages/novels/Novels';
import NovelDetail from '@/pages/novels/NovelDetail';

import News from '@/pages/news/News';
import NewsDetail from '@/pages/news/NewsDetail';

import Works from '@/pages/works/Works';
import WorkDetail from '@/pages/works/WorkDetail';


const router = createBrowserRouter([
    
    {
        
        path: '/',
        element: <Layout />,


        children: [

            /* =========================
               HOME
            ========================= */

            {
                index: true,
                element: <Home />
            },

            /* =========================
               ABOUT
            ========================= */

            {
                path: 'about',
                element: <About />
            },

            /* =========================
               ILLUSTRATIONS
            ========================= */

            {
                path: 'illustrations',
                element: <Illustrations />
            },

            {
                path: 'illustrations/:id',
                element: <IllustrationDetail />
            },

            /* =========================
               CHARACTERS
            ========================= */

            {
                path: 'characters',
                element: <Characters />
            },

            {
                path: 'characters/:id',
                element: <CharacterDetail />
            },

            /* =========================
               NOVELS
            ========================= */

            {
                path: 'novels',
                element: <Novels />
            },

            {
                path: 'novels/:id',
                element: <NovelDetail />
            },

            /* =========================
               NEWS
            ========================= */

            {
                path: 'news',
                element: <News />
            },

            {
                path: 'news/:id',
                element: <NewsDetail />
            },

            /* =========================
               WORKS
            ========================= */

            {
                path: 'works',
                element: <Works />
            },

            {
                path: 'works/:id',
                element: <WorkDetail />
            }

        ]
    }
]);

function App() {
    return <RouterProvider router={router}/>
}

export default App;