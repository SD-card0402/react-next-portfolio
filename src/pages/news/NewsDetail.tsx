import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import { api } from "@/lib/microcms";

import type { News } from "@/types/content";

import ds from "../Detail.module.css";

export default function NewsDetail() {
    const { id = "" } = useParams();

    const [news, setNews] = useState<News | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchNews() {
            try {
                const result = await api.newsDetail(id);

                if (!result) {
                    setError(true);

                    return;
                }

                setNews(result);
            } catch (err) {
                console.error("ニュース取得失敗", err);

                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchNews();
    }, [id]);

    /* Loading */

    if (loading) {
        return (
            <section className={ds.wrap}>
                <div className={ds.article}>Loading...</div>
            </section>
        );
    }

    console.log(news);
    
    /* Not Found */

    if (error || !news) {
        return (
            <section className={ds.wrap}>
                <Link to="/news" className={ds.back}>
                    ← BACK
                </Link>

                <div className={ds.article}>
                    <h1>News Not Found</h1>
                </div>
            </section>
        );
    }

    return (
        <article className={ds.wrap}>
            <Link to="/news" className={ds.back}>
                ← BACK
            </Link>

            <div className={ds.hero}>
                {news.eyecatch?.url && (
                    <div className={ds.visual}>
                        <img src={news.eyecatch.url} alt={news.title} />
                    </div>
                )}

                <div className={ds.copy}>
                    {news.category && (
                        <p>
                            {typeof news.category === "string"
                                ? news.category
                                : news.category.name}
                        </p>
                    )}

                    <h1>{news.title}</h1>

                    {news.publishedAt && <p>{news.publishedAt.slice(0, 10)}</p>}
                </div>
            </div>

            {news.content && (
                <div
                    className={ds.article}
                    dangerouslySetInnerHTML={{
                        __html: news.content,
                    }}
                />
            )}
        </article>
    );
}
