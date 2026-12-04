import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { file } from "astro/loaders";

const challengesSchema = z.object({
    name: z.object({
        en: z.string(),
        ru: z.string()
    }),
    isHard: z.boolean(),
    subTasks: z
        .array(
            z.object({
                id: z.string(),
                name: z.object({
                    en: z.string(),
                    ru: z.string()
                })
            })
        )
        .optional()
});

const collectionSchema = z.object({
    name: z.union([
        z.string(),
        z.object({
            en: z.string(),
            ru: z.string()
        })
    ]),
    hint: z.object({
        en: z.string(),
        ru: z.string()
    }),
    imageUrl: z.string()
});

const changelogSchema = z.object({
    title: z.object({
        en: z.string(),
        ru: z.string()
    }),
    date: z.string(),
    features: z.object({
        en: z.array(z.string()),
        ru: z.array(z.string())
    })
});

const easyChallenges = defineCollection({
    loader: file("src/data/challenges/easy.json"),
    schema: challengesSchema
});

const normalChallenges = defineCollection({
    loader: file("src/data/challenges/normal.json"),
    schema: challengesSchema
});

const hardChallenges = defineCollection({
    loader: file("src/data/challenges/hard.json"),
    schema: challengesSchema
});

const insaneChallenges = defineCollection({
    loader: file("src/data/challenges/insane.json"),
    schema: challengesSchema
});

const musicDiscsCollection = defineCollection({
    loader: file("src/data/collections/music-discs.json"),
    schema: collectionSchema
});

const armorTrimsCollection = defineCollection({
    loader: file("src/data/collections/armor-trims.json"),
    schema: collectionSchema
});

const changelogCollection = defineCollection({
    loader: file("src/data/changelog.json"),
    schema: changelogSchema
});

export const collections = {
    easyChallenges,
    normalChallenges,
    hardChallenges,
    insaneChallenges,
    musicDiscsCollection,
    armorTrimsCollection,
    changelogCollection
};
