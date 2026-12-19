import {
    useEffect,
    useState
} from 'react';

import Card from '@/components/Card';

import { api } from '@/lib/microcms';

import type {
    Character
} from '@/types/content';

import pageStyles from '../PageList.module.css';

export default function Characters() {

    const [characters, setCharacters] =
        useState<Character[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(false);


    useEffect(() => {

        async function fetchCharacters() {

            try {

                setLoading(true);
                setError(false);

                const result =
                    await api.characters();

                setCharacters(result);

            } catch (err) {

                console.error(
                    'キャラクターの取得に失敗しました。',
                    err
                );

                setError(true);

            } finally {

                setLoading(false);

            }

        }

        fetchCharacters();

    }, []);


    return (
        <section className={pageStyles.wrap}>

            <header className={pageStyles.hero}>

                <p className={pageStyles.label}>
                    CREATIVE ARCHIVE
                </p>

                <h1 className={pageStyles.title}>
                    Characters
                </h1>

            </header>


            {loading && (
                <p className={pageStyles.status}>
                    Loading...
                </p>
            )}


            {error && (
                <p className={pageStyles.error}>
                    キャラクターを取得できませんでした。
                </p>
            )}


            {!loading && !error && (

                <div className={pageStyles.grid}>

                    {characters.map(
                        (character) => (

                            <Card
                                key={character.id}
                                to={`/characters/${character.id}`}
                                title={character.name}
                                image={character.image?.url}
                                meta={character.catchcopy}
                            />

                        )
                    )}


                    {characters.length === 0 && (

                        <p className={pageStyles.empty}>
                            キャラクターはまだ登録されていません。
                        </p>

                    )}

                </div>

            )}

        </section>
    );
}