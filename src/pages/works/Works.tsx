import {
    useEffect,
    useState
} from 'react';

import Card from '@/components/Card';

import { api } from '@/lib/microcms';

import type {
    Work
} from '@/types/content';

import pageStyles from '../PageList.module.css';

export default function Works() {

    const [works, setWorks] =
        useState<Work[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(false);


    useEffect(() => {

        async function fetchWorks() {

            try {

                setLoading(true);
                setError(false);

                const result =
                    await api.works();

                setWorks(result);

            } catch (err) {

                console.error(
                    '作品の取得に失敗しました。',
                    err
                );

                setError(true);

            } finally {

                setLoading(false);

            }

        }

        fetchWorks();

    }, []);


    return (
        <section className={pageStyles.wrap}>

            <header className={pageStyles.hero}>

                <p className={pageStyles.label}>
                    GAME · APPLICATION · WEB
                </p>

                <h1 className={pageStyles.title}>
                    Works
                </h1>

            </header>


            {loading && (
                <p className={pageStyles.status}>
                    Loading...
                </p>
            )}


            {error && (
                <p className={pageStyles.error}>
                    作品を取得できませんでした。
                </p>
            )}


            {!loading && !error && (

                <div className={pageStyles.grid}>

                    {works.map((work) => (

                        <Card
                            key={work.id}
                            to={`/works/${work.id}`}
                            title={work.title}
                            image={work.thumbnail?.url}
                            meta={work.genre}
                        />

                    ))}


                    {works.length === 0 && (

                        <p className={pageStyles.empty}>
                            作品はまだ登録されていません。
                        </p>

                    )}

                </div>

            )}

        </section>
    );
}