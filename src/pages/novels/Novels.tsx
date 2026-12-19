import {
    useEffect,
    useState
} from 'react';

import Card from '@/components/Card';

import { api } from '@/lib/microcms';

import type {
    Novel
} from '@/types/content';

import pageStyles from '../PageList.module.css';

export default function Novels() {

    const [novels, setNovels] =
        useState<Novel[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(false);


    useEffect(() => {

        async function fetchNovels() {

            try {

                setLoading(true);
                setError(false);

                const result =
                    await api.novels();

                setNovels(result);

            } catch (err) {

                console.error(
                    '小説の取得に失敗しました。',
                    err
                );

                setError(true);

            } finally {

                setLoading(false);

            }

        }

        fetchNovels();

    }, []);


    return (
        <section className={pageStyles.wrap}>

            <header className={pageStyles.hero}>

                <p className={pageStyles.label}>
                    CREATIVE ARCHIVE
                </p>

                <h1 className={pageStyles.title}>
                    Novels
                </h1>

            </header>


            {loading && (
                <p className={pageStyles.status}>
                    Loading...
                </p>
            )}


            {error && (
                <p className={pageStyles.error}>
                    小説を取得できませんでした。
                </p>
            )}


            {!loading && !error && (

                <div className={pageStyles.grid}>

                    {novels.map(
                        (novel) => (

                            <Card
                                key={novel.id}
                                to={`/novels/${novel.id}`}
                                title={novel.title}
                                image={novel.cover?.url}
                                meta={novel.author}
                            />

                        )
                    )}


                    {novels.length === 0 && (

                        <p className={pageStyles.empty}>
                            小説はまだ登録されていません。
                        </p>

                    )}

                </div>

            )}

        </section>
    );
}