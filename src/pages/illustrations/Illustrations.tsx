import {
    useEffect,
    useState
} from 'react';

import Card from '@/components/Card';

import { api } from '@/lib/microcms';

import type {
    Illustration
} from '@/types/content';

import pageStyles from '../PageList.module.css';

export default function Illustrations() {

    const [illustrations, setIllustrations] =
        useState<Illustration[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(false);


    useEffect(() => {

        async function fetchIllustrations() {

            try {

                setLoading(true);
                setError(false);

                const result =
                    await api.illustrations();

                setIllustrations(result);

            } catch (err) {

                console.error(
                    'イラストの取得に失敗しました。',
                    err
                );

                setError(true);

            } finally {

                setLoading(false);

            }

        }

        fetchIllustrations();

    }, []);


    return (
        <section className={pageStyles.wrap}>

            <header className={pageStyles.hero}>

                <p className={pageStyles.label}>
                    CREATIVE ARCHIVE
                </p>

                <h1 className={pageStyles.title}>
                    Illustrations
                </h1>

            </header>


            {loading && (
                <p className={pageStyles.status}>
                    Loading...
                </p>
            )}


            {error && (
                <p className={pageStyles.error}>
                    イラストを取得できませんでした。
                </p>
            )}


            {!loading && !error && (

                <div className={pageStyles.grid}>

                    {illustrations.map(
                        (illustration) => (

                            <Card
                                key={illustration.id}
                                to={`/illustrations/${illustration.id}`}
                                title={illustration.title}
                                image={illustration.image?.url}
                                meta={illustration.year}
                            />

                        )
                    )}


                    {illustrations.length === 0 && (

                        <p className={pageStyles.empty}>
                            イラストはまだ登録されていません。
                        </p>

                    )}

                </div>

            )}

        </section>
    );
}