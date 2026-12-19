import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/microcms";
import type { Character, Illustration, Novel, Work, News } from "@/types/content";
import Card from "@/components/Card";
import s from "./Home.module.css";
export default function Home() {

// microCMS データ↓

    const [illustrations, setIllustrations] = useState<Illustration[]>([]);

    const [characters, setCharacters] = useState<Character[]>([]);

    const [novels, setNovels] = useState<Novel[]>([]);

    const [works, setWorks] = useState<Work[]>([]);

    const [news, setNews] = useState<News[]>([]);

// microCMS データ取得↓

    useEffect(() => {
        const fetchContents = async () => {
            try {
                const [illustrationData, characterData, novelData, workData, newsData] =
                    await Promise.all([
                        api.illustrations(),
                        api.characters(),
                        api.novels(),
                        api.works(),
                        api.news(),
                    ]);

                setIllustrations(illustrationData);
                setCharacters(characterData);
                setNovels(novelData);
                setWorks(workData);
                setNews(newsData);
            } catch (error) {
                console.error("microCMSのデータ取得に失敗しました。", error);
            }
        };

        fetchContents();
    }, []);

// Page↓

    return (
        <>

            {/* HERO */}

            <section className={s.hero}>
                <div>
                    <p className={s.eyebrow}>
                        About/Work/Hobby
                    </p>

                    <h1>My Portfolio</h1>

                    <p className={s.lead}>
                        課題で制作した作品や趣味で制作した作品も含め展示しています。
                    </p>
                </div>
            </section>

            {/* ABOUT */}

            <section className={s.about}>
                <div className={s.aboutInner}>
                    <p className={s.aboutLabel}>ABOUT</p>

                    <h2 className={s.aboutTitle}>
                        このサイトと制作者について
                    </h2>
                    
                    <p className={s.aboutText}>
                        イラスト、キャラクター、小説、ゲームなどの 創作活動を行っています。
                        このサイトでは、制作した作品や それぞれの背景を紹介しています。
                    </p>
                    
                    <Link className={s.aboutLink} to="/about">
                        <span>VIEW PROFILE</span>
                        <span className={s.aboutArrow} aria-hidden="true">
                            →
                        </span>
                    </Link>
                </div>
            </section>

            {/* ILLUSTRATIONS */}

            <Section title="Illustrations" to="/illustrations">
                {illustrations.slice(0, 3).map((item) => (
                    <Card
                        key={item.id}
                        to={`/illustrations/${item.id}`}
                        title={item.title}
                        image={item.image?.url}
                        meta={item.year}
                    />
                ))}
            </Section>

            {/* CHARACTERS */}

            <Section title="Characters" to="/characters">
                {characters.slice(0, 3).map((item) => (
                    <Card
                        key={item.id}
                        to={`/characters/${item.id}`}
                        title={item.name}
                        image={item.image?.url}
                        meta={item.catchcopy}
                    />
                ))}
            </Section>

            {/* NOVELS */}

            <Section title="Novels" to="/novels">
                {novels.slice(0, 3).map((item) => (
                    <Card
                        key={item.id}
                        to={`/novels/${item.id}`}
                        title={item.title}
                        image={item.cover?.url}
                        meta={item.author}
                    />
                ))}
            </Section>

                        {/* News */}

            <Section title="News" to="/news">
                {news.slice(0, 3).map((item) => (
                    <Card
                        key={item.id}
                        to={`/news/${item.id}`}
                        title={item.title}
                        image={item.eyecatch?.url}
                    />
                ))}
            </Section>

            {/* WORKS */}
            
                        <Section title="Works" to="/works">
                {works.slice(0, 3).map((item) => (
                    <Card
                        key={item.id}
                        to={`/works/${item.id}`}
                        title={item.title}
                    />
                ))}
            </Section>

        </>
    );
}

/* =============================
    Section Component
============================= */

function Section({
    title,
    to,
    children,
}: {
    title: string;
    to: string;
    children: ReactNode;
}) {
    return (
        <section className={s.section}>
            <div className={s.heading}>
                <h2>{title}</h2>

                <Link to={to}>VIEW ALL →</Link>
            </div>

            <div className={s.grid}>{children}</div>
        </section>
    );
}
