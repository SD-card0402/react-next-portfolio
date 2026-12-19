import s from './About.module.css';

export default function About() {

    return (

        <section className={s.wrap}>

            <p className={s.label}>
                PROFILE
            </p>

            <h1>
                中澤 めぐみ
            </h1>

            <p className={s.text}>
                ホワイトハッカー専攻
                スーパーAI＆テクノロジー科。

                イラスト制作、
                キャラクター創作、
                小説執筆、
                ゲーム開発を行っています。
            </p>

            <p className={s.text}>
                本サイトでは、
                制作した作品や
                オリジナルキャラクター、
                小説作品を公開しています。
            </p>

        </section>

    );
}