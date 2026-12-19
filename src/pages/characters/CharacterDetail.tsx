import ContentDetail from '@/components/ContentDetail';

import { api } from '@/lib/microcms';

import type {
    Character
} from '@/types/content';

export default function CharacterDetail() {

    return (

        <ContentDetail<Character>

            load={api.character}

            title={(character) =>
                character.name
            }

            image={(character) =>
                character.image?.url
            }

            lead={(character) =>
                character.catchcopy
            }

            body={(character) =>
                character.profile
            }

            back="/characters"

        />

    );

}