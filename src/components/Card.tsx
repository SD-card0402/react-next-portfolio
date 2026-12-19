import { Link } from "react-router-dom";
import s from "./Card.module.css";

export default function Card({
    to,
    title,
    image,
    meta,
}: {
    to: string;
    title: string;
    image?: string;
    meta?: string;
}) {
    return (
        <Link className={s.card} to={to}>
            <div className={s.thumb}>
                {image ? (
                    <img src={image} alt={title} />
                ) : (
                    <div className={s.empty}>NO IMAGE</div>
                )}
            </div>
            <h3>{title}</h3>
            {meta && <p>{meta}</p>}
        </Link>
    );
}