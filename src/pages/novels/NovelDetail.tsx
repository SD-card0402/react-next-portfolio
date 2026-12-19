import ContentDetail from '@/components/ContentDetail';

import { api } from '@/lib/microcms';

import type {
    Novel
} from '@/types/content';

export default function NovelDetail() {

    return (

        <ContentDetail<Novel>

            load={api.novel}

            title={(item) =>
                item.title
            }

            image={(item) =>
                item.cover?.url
            }

            lead={(item) =>
                item.summary
            }

            body={(item) =>
                item.body
            }

            back="/novels"

        />

    );

}