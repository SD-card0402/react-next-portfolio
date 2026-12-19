import ContentDetail from '@/components/ContentDetail';

import { api } from '@/lib/microcms';

import type {
    Illustration
} from '@/types/content';

export default function IllustrationDetail() {

    return (

        <ContentDetail<Illustration>

            load={api.illustration}

            title={(item) =>
                item.title
            }

            image={(item) =>
                item.image?.url
            }

            lead={(item) =>
                item.year
            }

            body={(item) =>
                item.description
            }

            back="/illustrations"

        />

    );

}