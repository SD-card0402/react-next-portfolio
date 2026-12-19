import {
    useEffect,
    useState
} from 'react';

import {
    Link,
    useParams
} from 'react-router-dom';

import { api } from '@/lib/microcms';

import type { Work } from '@/types/content';

import ds from '../Detail.module.css';

export default function WorkDetail() {

    const { id = '' } =
        useParams();

    const [work, setWork] =
        useState<Work | null>(null);

    useEffect(() => {

        api.work(id).then(setWork);

    }, [id]);

    if (!work) {

        return (
            <div>
                Loading...
            </div>
        );
    }

    return (

        <article className={ds.wrap}>

            <Link
                to="/works"
                className={ds.back}
            >
                ← BACK
            </Link>

            <div className={ds.hero}>

                <div className={ds.visual}>

                    <img
                        src={
                            work.thumbnail?.url
                        }
                        alt={work.title}
                    />

                </div>

                <div className={ds.copy}>

                    <h1>
                        {work.title}
                    </h1>

                    <p>
                        {work.genre}
                    </p>

                    {work.url && (

                        <a
                            href={work.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            PLAY GAME →
                        </a>

                    )}

                </div>

            </div>

            <div
                className={ds.article}
                dangerouslySetInnerHTML={{
                    __html:
                        work.description ??
                        ''
                }}
            />

        </article>

    );
}