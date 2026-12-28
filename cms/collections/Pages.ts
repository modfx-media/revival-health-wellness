import type { CollectionConfig } from "payload";

import { authenticated, authenticatedOrPublished } from "../access";
import { draftsWithoutAutosave, uniqueTextField } from "../fields";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks";
import { previewFromPath } from "../preview";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "path", "pageKind", "_status", "updatedAt"],
    preview: (doc) => previewFromPath(doc?.path),
    livePreview: {
      url: ({ data }) => previewFromPath(data?.path),
    },
  },
  access: {
    read: authenticatedOrPublished,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  versions: draftsWithoutAutosave,
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "excerpt",
      type: "textarea",
    },
    {
      name: "content",
      type: "richText",
    },
    {
      name: "legacyBody",
      type: "textarea",
      admin: {
        description: "Imported article or page copy. The designed page stays live until this document is published.",
      },
    },
    {
      name: "servicePage",
      type: "group",
      admin: {
        description:
          "Service and geo template copy. Empty fields keep the designed ServicePage text.",
        condition: (data) =>
          data?.pageKind === "geo" ||
          data?.path === "/iv-hydration" ||
          data?.slug === "iv-hydration",
      },
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "title", type: "text" },
        { name: "intro", type: "textarea" },
        {
          name: "highlights",
          type: "array",
          fields: [{ name: "item", type: "text" }],
        },
        {
          name: "gallery",
          type: "array",
          admin: {
            description: "Hero image paths. Leave empty to keep the title-based gallery.",
          },
          fields: [{ name: "src", type: "text" }],
        },
        { name: "expectHeading", type: "text" },
        { name: "expectBody", type: "textarea" },
        { name: "ctaTitle", type: "text" },
        { name: "ctaSubtitle", type: "textarea" },
        { name: "ctaPrimaryLabel", type: "text" },
        { name: "ctaPrimaryHref", type: "text" },
      ],
    },
    {
      name: "pageKind",
      type: "select",
      defaultValue: "content",
      options: [
        { label: "Home", value: "home" },
        { label: "Pillar", value: "pillar" },
        { label: "Sub-service", value: "sub-service" },
        { label: "Content", value: "content" },
        { label: "Blog index", value: "blog-index" },
        { label: "Utility", value: "utility" },
        { label: "Legal", value: "legal" },
        { label: "Geo", value: "geo" },
        { label: "Area", value: "area" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "searchPriority",
      type: "number",
      defaultValue: 10,
      min: 0,
      max: 100,
      admin: {
        position: "sidebar",
        description: "On-site search weight. Blog posts are boosted above pages.",
      },
    },
    uniqueTextField("slug"),
    uniqueTextField("path", {
      admin: {
        position: "sidebar",
        description: "Public path, leading slash, no trailing slash. Generated from the slug when left blank.",
      },
    }),
    uniqueTextField("legacyId"),
    {
      name: "sourceUrl",
      type: "text",
      admin: { position: "sidebar" },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (!data) return data;
        if ((data.path === null || data.path === undefined || data.path === "") && data.slug) {
          data.path = data.slug === "home" ? "/" : `/${data.slug}`;
        }
        return data;
      },
    ],
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
};
