export type Image = {
    url: string;
    width?: number;
    height?: number;
};

export type BaseContent = {
    id: string;
    createdAt?: string;
    updatedAt?: string;
    publishedAt?: string;
    revisedAt?: string;
};


/* ================================
Illustration
================================ */

export type Illustration = BaseContent & {
    title: string;
    image?: Image;
    description?: string;
    year?: string;
};


/* ================================
Character
================================ */

export type Character = BaseContent & {
    name: string;
    image?: Image;
    catchcopy?: string;
    profile?: string;
    birthday?: string;
    height?: string;
};


/* ================================
Novel
================================ */

export type Novel = BaseContent & {
    title: string;
    cover?: Image;
    summary?: string;
    body?: string;
    author?: string;
};


/* ================================
News
================================ */

export type News = BaseContent & {

    title: string;

    content?: string;

    category?: {
        id: string;
        name: string;
    }| string;

    eyecatch?: {
        url: string;
        width?: number;
        height?: number;
    }

};
export type Work = BaseContent & {
    title: string;
    thumbnail?: Image;
    description?: string;
    genre?: string;
    url?: string;
};