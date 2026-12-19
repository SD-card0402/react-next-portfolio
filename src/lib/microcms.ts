import { createClient } from "microcms-js-sdk";

import type { Character, Illustration, News, Novel, Work } from "@/types/content";

const serviceDomain = import.meta.env.VITE_MICROCMS_SERVICE_DOMAIN;

const apiKey = import.meta.env.VITE_MICROCMS_API_KEY;

const client =
    serviceDomain && apiKey
    ? createClient({
        serviceDomain,
        apiKey,
        })
    : null;

/* ================================
LIST
================================ */

async function getList<T>(endpoint: string) {
    if (!client) {
    console.error("microCMSの環境変数が設定されていません。");

    return [] as T[];
    }

    try {
    const response = await client.getList<T>({
        endpoint,
        queries: {
        limit: 100,
        },
    });

    return response.contents;
    } catch (error) {
    console.error(`microCMS APIの取得に失敗しました: ${endpoint}`, error);

    return [] as T[];
    }
}

/* ================================
DETAIL
================================ */

async function getDetail<T>(endpoint: string, contentId: string) {
    if (!client) {
    console.error("microCMSの環境変数が設定されていません。");

    return null;
    }

    try {
    return await client.getListDetail<T>({
        endpoint,
        contentId,
    });
    } catch (error) {
    console.error(
        `microCMS APIの取得に失敗しました: ${endpoint}/${contentId}`,
        error,
    );

    return null;
    }
}

/* ================================
API
================================ */

export const api = {
  /* Illustrations */

    illustrations: () => getList<Illustration>("illustrations"),

    illustration: (id: string) => getDetail<Illustration>("illustrations", id),

  /* Characters */

    characters: () => getList<Character>("characters"),

    character: (id: string) => getDetail<Character>("characters", id),

  /* Novels */

    novels: () => getList<Novel>("novels"),

    novel: (id: string) => getDetail<Novel>("novels", id),

  /* News */

    news: () => getList<News>("news"),

    newsDetail: (id: string) => getDetail<News>("news", id),

      /* Work */

    works: () => getList<Work>("works"),

    work: (id: string) => getDetail<Work>("works", id),

};
