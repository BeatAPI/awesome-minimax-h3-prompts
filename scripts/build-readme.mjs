import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises';

const readmeFile = new URL('../README.md', import.meta.url);
const chineseReadmeFile = new URL('../README.zh-CN.md', import.meta.url);
const catalogFile = new URL('../prompts/catalog.json', import.meta.url);

const startMarker = '<!-- GENERATED_VIDEO_GALLERY_START -->';
const endMarker = '<!-- GENERATED_VIDEO_GALLERY_END -->';
const zhStartMarker = '<!-- GENERATED_ZH_VIDEO_GALLERY_START -->';
const zhEndMarker = '<!-- GENERATED_ZH_VIDEO_GALLERY_END -->';

const pageSize = 25;
const featuredCount = 30;
const pagesDir = new URL('../prompts/pages/', import.meta.url);
const categoriesDir = new URL('../prompts/categories/', import.meta.url);
const useCasesDir = new URL('../prompts/use-cases/', import.meta.url);
const casesDir = new URL('../prompts/cases/', import.meta.url);
const catalogIndexFile = new URL('../prompts/README.md', import.meta.url);
const playButton =
  'https://img.shields.io/badge/PLAY_VIDEO-3158E8?style=for-the-badge';
const playWebmButton =
  'https://img.shields.io/badge/PLAY_WEBM-3158E8?style=for-the-badge';

const animatedPreviewOrder = [
  'modern-warfare-fps-gameplay',
  'luxury-perfume-commercial',
  '1980s-open-source-family-comedy',
  'radio-operator-evacuation-bridge',
  'giant-koi-park-incident',
  'greenhouse-tea-isekai-anime',
];
const animatedPreviewSlugs = new Set(animatedPreviewOrder);
const useCases = [
  {
    slug: 'stories-films',
    label: 'Stories & Films',
    categories: [
      'cinematic-story',
      'cinematic-travel',
      'title-sequence',
      'horror',
      'anime',
      'animation',
    ],
  },
  {
    slug: 'action-fantasy',
    label: 'Action & Fantasy',
    categories: ['action', 'gameplay', 'motion-graphics'],
  },
  {
    slug: 'ads-products',
    label: 'Ads & Products',
    categories: ['product-commercial', 'product-demo', 'brand-film', 'fashion'],
  },
  {
    slug: 'music-performance',
    label: 'Music & Performance',
    categories: ['music-video'],
  },
  {
    slug: 'vlog-social',
    label: 'Vlog & Social',
    categories: ['vlog', 'comedy', 'viral-short'],
  },
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function titleFor(entry, lang = 'en') {
  if (typeof entry.title === 'string') return entry.title;
  if (lang === 'zh') return entry.title.zh || entry.title.en;
  return entry.title.en;
}

function mediaFor(entry) {
  if (!/^https:\/\/media\.beatapi\.io\/prompt-gallery\/minimax-h3\/.+\.webm$/.test(entry.video)) {
    throw new Error(`${entry.slug}: exact public WebM URL is required`);
  }
  if (!/^https:\/\/media\.beatapi\.io\/prompt-gallery\/minimax-h3\/.+\.jpg$/.test(entry.thumbnail)) {
    throw new Error(`${entry.slug}: exact public poster URL is required`);
  }
  return {
    video: entry.video,
    thumbnail: entry.thumbnail,
  };
}

function previewFor(entry, assetPrefix = '.') {
  const media = mediaFor(entry);
  return animatedPreviewSlugs.has(entry.slug)
    ? `${assetPrefix}/assets/readme-previews/${entry.slug}.webp`
    : media.thumbnail;
}

function promptPreview(prompt, limit = 180) {
  const compact = prompt.replace(/\s+/g, ' ').trim();
  if (compact.length <= limit) return escapeHtml(compact);

  const clipped = compact.slice(0, limit).replace(/\s+\S*$/, '').trimEnd();
  return `${escapeHtml(clipped)}...`;
}

function sourceHandleFor(entry) {
  if (!/^@[A-Za-z0-9_]{1,15}$/.test(entry.source.name)) {
    throw new Error(`${entry.slug}: source name must be an X @handle`);
  }
  return entry.source.name;
}

function renderEntry(entry, index, heading = '###', assetPrefix = '.') {
  const title = titleFor(entry);
  const media = mediaFor(entry);
  const preview = previewFor(entry, assetPrefix);
  const category = entry.category.replaceAll('-', ' ');
  const sourceName = sourceHandleFor(entry);

  return `${heading} ${index + 1}. ${title}

<a href="${media.video}">
  <img src="${preview}" alt="${escapeHtml(title)} video preview" width="700" />
</a>

<details>
<summary><strong>Prompt</strong> — ${promptPreview(entry.prompt)}</summary>

~~~~text
${entry.prompt.trim()}
~~~~

</details>

[![Play video](${playButton})](${media.video})

**Source:** [${sourceName}](${entry.source.url}) · ${entry.duration} · ${entry.aspectRatio} · ${category}

---`;
}

function renderCardCell(entry, lang = 'en') {
  const title = titleFor(entry, lang);
  const media = mediaFor(entry);
  const preview = previewFor(entry, '.');
  const sourceName = sourceHandleFor(entry);
  const caseHref = `./prompts/cases/${entry.slug}.md`;
  const videoLabel = lang === 'zh' ? '视频' : 'Video';
  const galleryUrl =
    lang === 'zh'
      ? 'https://beatapi.io/zh/minimax-h3-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts'
      : 'https://beatapi.io/minimax-h3-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts';
  const galleryLabel = lang === 'zh' ? '在线画廊' : 'Web Gallery';

  return `    <td width="33%" valign="top">
      <a href="${caseHref}"><img src="${preview}" alt="${escapeHtml(title)}" width="100%" /></a><br />
      <a href="${caseHref}"><strong>${escapeHtml(title)}</strong></a><br />
      <a href="${entry.source.url}">${sourceName}</a> · <a href="${caseHref}">Prompt</a> · <a href="${media.video}">${videoLabel}</a><br />
      <sub>${entry.duration} · ${entry.aspectRatio} · <a href="${galleryUrl}">${galleryLabel}</a></sub>
    </td>`;
}

function renderVisualGrid(featuredEntries, lang = 'en') {
  const rows = [];
  for (let i = 0; i < featuredEntries.length; i += 3) {
    const slice = featuredEntries.slice(i, i + 3);
    const cells = slice.map((entry) => renderCardCell(entry, lang));
    while (cells.length < 3) {
      cells.push('    <td width="33%" valign="top"></td>');
    }
    rows.push(`  <tr>\n${cells.join('\n')}\n  </tr>`);
  }
  return `<table>\n${rows.join('\n')}\n</table>`;
}

function caseDocument(entry, totalCount) {
  const titleEn = titleFor(entry, 'en');
  const titleZh = titleFor(entry, 'zh');
  const media = mediaFor(entry);
  const preview = previewFor(entry, '../..');
  const sourceName = sourceHandleFor(entry);
  const category = entry.category.replaceAll('-', ' ');
  const zhHeading =
    titleZh && titleZh !== titleEn ? `\n> **中文标题：** ${titleZh}\n` : '';
  const descLines = [];
  if (entry.description?.en) descLines.push(entry.description.en);
  if (entry.description?.zh && entry.description.zh !== entry.description?.en) {
    descLines.push(entry.description.zh);
  }
  const descriptionBlock = descLines.length ? `\n${descLines.join('\n\n')}\n` : '';

  return `# ${titleEn}
${zhHeading}
[← Back to Featured Gallery](../../README.md) · [中文 README](../../README.zh-CN.md) · [Browse all ${totalCount} prompts](../README.md)

<p align="center">
  <a href="${media.video}">
    <img src="${preview}" alt="${escapeHtml(titleEn)} video preview" width="720" />
  </a>
</p>

[![Play WebM](${playWebmButton})](${media.video})

**[Play WebM Video](${media.video})** · **Author Source:** [${sourceName} on X](${entry.source.url}) · **JSON Record:** [\`prompts/${entry.slug}.json\`](../${entry.slug}.json)
${descriptionBlock}
## Metadata

| Field | Value |
| --- | --- |
| **Model** | MiniMax H3 |
| **Author** | [${sourceName}](${entry.source.url}) |
| **Category** | \`${entry.category}\` (${category}) |
| **Mode** | \`${entry.mode}\` |
| **Duration** | ${entry.duration} |
| **Aspect Ratio** | ${entry.aspectRatio} |
| **Ingredients** | ${entry.ingredients.join(', ')} |
| **Verification** | \`${entry.outputStatus}\` · \`${entry.promptVisibility}\` |

## Full Prompt

~~~~text
${entry.prompt.trim()}
~~~~

## Run MiniMax H3 on BeatAPI

- **[Live Interactive Prompt Gallery](https://beatapi.io/minimax-h3-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts)** — browse and filter MiniMax H3 showcases on the web ([中文画廊](https://beatapi.io/zh/minimax-h3-prompts?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts))
- **[Use MiniMax H3 API](https://beatapi.io/minimax-h3-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts)** — unified API access, model docs, and live pricing ([中文 API 页](https://beatapi.io/zh/minimax-h3-api?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts))
- **[Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts)** · **[API Docs](https://beatapi.io/docs/quick-guide?utm_source=github&utm_medium=referral&utm_campaign=awesome-minimax-h3-prompts)**
`;
}

const [readme, chineseReadme, catalogSource] = await Promise.all([
  readFile(readmeFile, 'utf8'),
  readFile(chineseReadmeFile, 'utf8'),
  readFile(catalogFile, 'utf8'),
]);
for (const requiredLink of [
  'https://beatapi.io/minimax-h3-prompts',
  'https://beatapi.io/minimax-h3-api',
]) {
  if (!readme.includes(requiredLink)) {
    throw new Error(`README is missing required BeatAPI CTA: ${requiredLink}`);
  }
}
const catalog = JSON.parse(catalogSource);
const catalogEntries = catalog.prompts.filter(
  (entry) => entry.outputStatus === 'source-verified'
);
const featuredOrder = new Map(
  animatedPreviewOrder.map((slug, index) => [slug, index])
);
const entries = catalogEntries
  .map((entry, index) => ({ entry, index }))
  .sort((a, b) => {
    const aFeatured = featuredOrder.get(a.entry.slug);
    const bFeatured = featuredOrder.get(b.entry.slug);
    if (aFeatured !== undefined || bFeatured !== undefined) {
      return (
        (aFeatured ?? Number.POSITIVE_INFINITY) -
        (bFeatured ?? Number.POSITIVE_INFINITY)
      );
    }
    return a.index - b.index;
  })
  .map(({ entry }) => entry);
const featuredEntries = entries.slice(0, featuredCount);
const samePostCount = entries.filter(
  (entry) => entry.promptVisibility === 'same-post'
).length;
const sameAuthorThreadCount = entries.length - samePostCount;

for (const entry of entries) {
  const matchingUseCases = useCases.filter((useCase) =>
    useCase.categories.includes(entry.category)
  );
  if (matchingUseCases.length !== 1) {
    throw new Error(
      `${entry.slug}: category ${entry.category} must map to exactly one use case`
    );
  }
}
const categoryNames = [...new Set(entries.map((entry) => entry.category))].sort();
const pageCount = Math.ceil(entries.length / pageSize);

function pageDocument(pageEntries, pageIndex) {
  const start = pageIndex * pageSize;
  return `# MiniMax H3 prompts — page ${pageIndex + 1}

[Back to the full gallery](../../README.md) · [Catalog index](../README.md)

${pageEntries.map((entry, index) => renderEntry(entry, start + index, '##', '../..')).join('\n\n')}
`;
}

function categoryDocument(category) {
  const categoryEntries = entries.filter((entry) => entry.category === category);
  return `# MiniMax H3 ${category.replaceAll('-', ' ')} prompts

[Back to the full gallery](../../README.md) · [Catalog index](../README.md)

${categoryEntries.map((entry, index) => renderEntry(entry, index, '##', '../..')).join('\n\n')}
`;
}

function useCaseDocument(useCase) {
  const categorySet = new Set(useCase.categories);
  const useCaseEntries = entries.filter((entry) => categorySet.has(entry.category));
  return `# MiniMax H3 ${useCase.label} prompts

[Back to all ${entries.length} prompts](../../README.md)

${useCaseEntries.map((entry, index) => renderEntry(entry, index, '##', '../..')).join('\n\n')}
`;
}

const useCaseLinks = useCases
  .map((useCase) => `[${useCase.label}](./prompts/use-cases/${useCase.slug}.md)`)
  .join(' · ');

const catalogIndex = `# Browse all ${entries.length} MiniMax H3 prompts

[Back to the full gallery](../README.md)

## Use cases

${useCases.map((useCase) => `- [${useCase.label}](./use-cases/${useCase.slug}.md)`).join('\n')}

## Pages

${Array.from({ length: pageCount }, (_, index) =>
  `- [Page ${index + 1}](./pages/${index + 1}.md) — prompts ${index * pageSize + 1}–${Math.min((index + 1) * pageSize, entries.length)}`
).join('\n')}

## Categories

${categoryNames.map((category) => `- [${category.replaceAll('-', ' ')}](./categories/${category}.md)`).join('\n')}
`;

const enGalleryBlock = `${startMarker}

**Browse by use case:** ${useCaseLinks}

${renderVisualGrid(featuredEntries, 'en')}

→ **[Browse all ${entries.length} prompts](./prompts/README.md)** (${pageCount} pages · ${categoryNames.length} categories · ${useCases.length} use cases) · [Contribute a prompt](https://github.com/BeatAPI/awesome-minimax-h3-prompts/issues/new?template=prompt.yml)

${endMarker}`;

const zhGalleryBlock = `${zhStartMarker}

**按场景浏览：** ${useCaseLinks}

${renderVisualGrid(featuredEntries, 'zh')}

→ **[浏览全部 ${entries.length} 条案例](./prompts/README.md)**（${pageCount} 页 · ${categoryNames.length} 个分类 · ${useCases.length} 大场景） · [提交 Prompt](https://github.com/BeatAPI/awesome-minimax-h3-prompts/issues/new?template=prompt.yml)

${zhEndMarker}`;

const markerPattern = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`, 'm');
if (!markerPattern.test(readme)) {
  throw new Error('README gallery markers are missing');
}
const zhMarkerPattern = new RegExp(
  `${zhStartMarker}[\\s\\S]*?${zhEndMarker}`,
  'm'
);
if (!zhMarkerPattern.test(chineseReadme)) {
  throw new Error('Chinese README gallery markers are missing');
}

const nextReadme = readme
  .replace(/\[Browse all \d+ prompts\]/, `[Browse all ${entries.length} prompts]`)
  .replace(
    /## Featured Gallery \(\d+ of \d+\)/,
    `## Featured Gallery (${featuredEntries.length} of ${entries.length})`
  )
  .replace(markerPattern, enGalleryBlock);

const nextChineseReadme = chineseReadme
  .replace(/\[浏览全部 \d+ 条案例\]/, `[浏览全部 ${entries.length} 条案例]`)
  .replace(
    /## 精选可视化案例（\d+ \/ \d+）/,
    `## 精选可视化案例（${featuredEntries.length} / ${entries.length}）`
  )
  .replace(/现有 \d+ 个案例都已回查 X/, `现有 ${entries.length} 个案例都已回查 X`)
  .replace(
    /完整 Prompt 位于同帖（\d+ 条）或同一作者的回复（\d+ 条）/,
    `完整 Prompt 位于同帖（${samePostCount} 条）或同一作者的回复（${sameAuthorThreadCount} 条）`
  )
  .replace(zhMarkerPattern, zhGalleryBlock);

const expectedCaseFiles = new Set(
  featuredEntries.map((entry) => `${entry.slug}.md`)
);

if (process.argv.includes('--check')) {
  if (nextReadme !== readme) {
    throw new Error('README gallery is out of date; run npm run readme:build');
  }
  if (nextChineseReadme !== chineseReadme) {
    throw new Error('Chinese README is out of date; run npm run readme:build');
  }
  const actualCaseFiles = (await readdir(casesDir))
    .filter((file) => file.endsWith('.md'))
    .sort();
  const sortedExpectedCaseFiles = [...expectedCaseFiles].sort();
  if (JSON.stringify(actualCaseFiles) !== JSON.stringify(sortedExpectedCaseFiles)) {
    throw new Error('prompts/cases/ file list is out of date; run npm run readme:build');
  }
  const generatedFiles = [
    [catalogIndexFile, catalogIndex],
    ...featuredEntries.map((entry) => [
      new URL(`${entry.slug}.md`, casesDir),
      caseDocument(entry, entries.length),
    ]),
    ...Array.from({ length: pageCount }, (_, index) => [
      new URL(`${index + 1}.md`, pagesDir),
      pageDocument(entries.slice(index * pageSize, (index + 1) * pageSize), index),
    ]),
    ...categoryNames.map((category) => [
      new URL(`${category}.md`, categoriesDir),
      categoryDocument(category),
    ]),
    ...useCases.map((useCase) => [
      new URL(`${useCase.slug}.md`, useCasesDir),
      useCaseDocument(useCase),
    ]),
  ];
  for (const [file, expected] of generatedFiles) {
    const actual = await readFile(file, 'utf8');
    if (actual !== expected) {
      throw new Error(`${file.pathname} is out of date; run npm run readme:build`);
    }
  }
  console.log(`README gallery is current (${entries.length} prompts, ${featuredEntries.length} featured cards).`);
} else {
  await Promise.all([
    mkdir(pagesDir, { recursive: true }),
    mkdir(categoriesDir, { recursive: true }),
    mkdir(useCasesDir, { recursive: true }),
    mkdir(casesDir, { recursive: true }),
  ]);
  const expectedUseCaseFiles = new Set(
    useCases.map((useCase) => `${useCase.slug}.md`)
  );
  const [staleUseCaseFiles, staleCaseFiles] = await Promise.all([
    readdir(useCasesDir).then((files) =>
      files.filter((file) => file.endsWith('.md') && !expectedUseCaseFiles.has(file))
    ),
    readdir(casesDir).then((files) =>
      files.filter((file) => file.endsWith('.md') && !expectedCaseFiles.has(file))
    ),
  ]);
  await Promise.all([
    ...staleUseCaseFiles.map((file) => unlink(new URL(file, useCasesDir))),
    ...staleCaseFiles.map((file) => unlink(new URL(file, casesDir))),
  ]);
  await Promise.all([
    writeFile(readmeFile, nextReadme),
    writeFile(chineseReadmeFile, nextChineseReadme),
    writeFile(catalogIndexFile, catalogIndex),
    ...featuredEntries.map((entry) =>
      writeFile(new URL(`${entry.slug}.md`, casesDir), caseDocument(entry, entries.length))
    ),
    ...Array.from({ length: pageCount }, (_, index) =>
      writeFile(
        new URL(`${index + 1}.md`, pagesDir),
        pageDocument(entries.slice(index * pageSize, (index + 1) * pageSize), index)
      )
    ),
    ...categoryNames.map((category) =>
      writeFile(new URL(`${category}.md`, categoriesDir), categoryDocument(category))
    ),
    ...useCases.map((useCase) =>
      writeFile(new URL(`${useCase.slug}.md`, useCasesDir), useCaseDocument(useCase))
    ),
  ]);
  console.log(
    `Updated README & README.zh-CN with ${featuredEntries.length} featured visual cards, ${featuredEntries.length} case detail pages, and views for all ${entries.length} prompts.`
  );
}
