import {
    useEffect,
    useState
} from 'react';

import {
    Link
} from 'react-router-dom';

import { api } from '@/lib/microcms';

import type {
    News as NewsType
} from '@/types/content';

import pageStyles from '../PageList.module.css';
import styles from './News.module.css';


function getCategoryName(
    category: NewsType['category']
) {

    if (!category) {
        return '';
    }

    if (typeof category === 'string') {
        return category;
    }

    if (Array.isArray(category)) {

        return category
            .map((item) => item.name)
            .join(' / ');

    }

    return category.name;
}


export default function News() {

    const [news, setNews] =
        useState<NewsType[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(false);


    useEffect(() => {

        async function fetchNews() {

            try {

                setLoading(true);
                setError(false);

                const result =
                    await api.news();

                setNews(result);

            } catch (err) {

                console.error(
                    'NEWSの取得に失敗しました。',
                    err
                );

                setError(true);

            } finally {

                setLoading(false);

            }

        }

        fetchNews();

    }, []);


    return (
        <section className={pageStyles.wrap}>

            <header className={pageStyles.hero}>

                <p className={pageStyles.label}>
                    INFORMATION
                </p>

                <h1 className={pageStyles.title}>
                    News
                </h1>

            </header>


            {loading && (
                <p className={pageStyles.status}>
                    Loading...
                </p>
            )}


            {error && (
                <p className={pageStyles.error}>
                    NEWSを取得できませんでした。
                </p>
            )}


            {!loading && !error && (

                <div className={styles.list}>

                    {news.map((item) => (

                        <Link
                            key={item.id}
                            className={styles.news}
                            to={`/news/${item.id}`}
                        >

                            <div
                                className={
                                    styles.thumbnail
                                }
                            >

                                {item.eyecatch?.url ? (

                                    <img
                                        src={
                                            item.eyecatch.url
                                        }
                                        alt=""
                                    />

                                ) : (

                                    <div
                                        className={
                                            styles.noImage
                                        }
                                    >
                                        NO IMAGE
                                    </div>

                                )}

                            </div>


                            <div
                                className={
                                    styles.content
                                }
                            >

                                <div
                                    className={
                                        styles.meta
                                    }
                                >

                                    <time>
                                        {item.publishedAt
                                            ?.slice(0, 10)}
                                    </time>

                                    {item.category && (

                                        <span>
                                            {getCategoryName(
                                                item.category
                                            )}
                                        </span>

                                    )}

                                </div>


                                <h2>
                                    {item.title}
                                </h2>


                                <span
                                    className={
                                        styles.more
                                    }
                                >
                                    READ MORE →
                                </span>

                            </div>

                        </Link>

                    ))}


                    {news.length === 0 && (

                        <p className={pageStyles.empty}>
                            NEWSはまだ登録されていません。
                        </p>

                    )}

                </div>

            )}

        </section>
    );
}