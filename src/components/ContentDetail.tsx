import {
    useEffect,
    useState
} from 'react';

import {
    Link,
    useParams
} from 'react-router-dom';

import styles from './ContentDetail.module.css';

type Props<T> = {

    load: (
        id: string
    ) => Promise<T | null>;

    title: (
        item: T
    ) => string;

    image: (
        item: T
    ) => string | undefined;

    lead: (
        item: T
    ) => string | undefined;

    body: (
        item: T
    ) => string | undefined;

    back: string;
};

export default function ContentDetail<T>({
    load,
    title,
    image,
    lead,
    body,
    back
}: Props<T>) {

    const { id = '' } =
        useParams();

    const [item, setItem] =
        useState<T | null>(null);

    useEffect(() => {

        load(id).then(setItem);

    }, [id]);

    if (!item) {

        return (
            <div>
                Loading...
            </div>
        );

    }

    return (

        <article className={styles.wrap}>

            <Link
                to={back}
                className={styles.back}
            >
                ← BACK
            </Link>

            <div className={styles.hero}>

                {image(item) && (

                    <div className={styles.visual}>

                        <img
                            src={image(item)}
                            alt={title(item)}
                        />

                    </div>

                )}

                <div className={styles.copy}>

                    <h1>
                        {title(item)}
                    </h1>

                    {lead(item) && (

                        <p>
                            {lead(item)}
                        </p>

                    )}

                </div>

            </div>

            {body(item) && (

                <div
                    className={
                        styles.article
                    }
                    dangerouslySetInnerHTML={{
                        __html:
                            body(item) ?? ''
                    }}
                />

            )}

        </article>

    );

}