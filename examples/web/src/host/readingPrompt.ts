import { completeReadingContext } from './readingContext';
import type { TarotReadingRequest } from './tarotHost';

/** The original poetic reading and deeper follow-up, combined for an external AI. */
export function buildTarotReadingPrompt(
  reading: TarotReadingRequest & { readingText?: string },
): string {
  const context = completeReadingContext(reading);
  const english = reading.locale === 'en';
  const previous = reading.readingText?.trim();
  const profile = context.spread.interpretationProfile;
  if (!profile) throw new Error('This spread has no interpretation template.');

  const details = context.cards.map(card => {
    const orientation = card.isReversed ? 'reversed' : 'upright';
    const evidence = card.source?.pkt;
    const reference = evidence?.references[orientation];
    return [
      english
        ? `${card.position}. ${card.positionLabel}: ${card.name} (${card.isReversed ? 'Reversed' : 'Upright'})`
        : `${card.position}. ${card.positionLabel}：${card.name}（${card.isReversed ? '逆位' : '正位'}）`,
      `${english ? 'Project-curated keywords' : '项目编写的关键词'}: ${card.keywords.join(english ? ', ' : '、')}`,
      `${evidence ? (english ? 'PKT historical meaning' : 'PKT 历史牌义') : (english ? 'Saved meaning from this reading' : '这次牌局保存的牌义')}: ${card.meaning ?? ''}`,
      ...(!english && card.originalMeaning ? [`PKT English: ${card.originalMeaning}`] : []),
      ...(evidence && reference ? [`Source: ${evidence.title} (${evidence.edition}), ${reference.chapter}, L${reference.lineStart}–${reference.lineEnd}; ${evidence.url}; SHA-256 ${evidence.sha256}`] : []),
      ...(card.pktSymbolism ? [`PKT pictorial description: ${card.pktSymbolism.en}`] : []),
      ...(card.modernMeaning ? [`${english ? 'Project-curated modern extension (not a Waite quotation)' : '项目编写的现代扩展（非 Waite 原话）'}: ${card.modernMeaning}`] : []),
    ].join('\n   ');
  }).join('\n');
  const source = context.spread.source;
  const replacements: Record<string, string> = {
    spreadName: context.spread.name,
    question: context.question.trim() || (english ? 'General guidance for the path ahead.' : '综合指引，探索前路。'),
    spreadInstructions: context.spread.interpretationInstruction,
    cards: details,
    previousInterpretation: previous ? `${english ? 'Existing interpretation for this same reading' : '同一次牌局已有的解读'}:\n${previous}` : '',
    sourceContext: source
      ? `${source.label}\n${source.references.map(r => `PKT ${r.chapter}, L${r.lineStart}–${r.lineEnd}`).join('\n')}\nDataset: ${context.spread.datasetVersion ?? 'unversioned'}; profile: ${profile.id}`
      : (english ? 'This table has no independently attributed spread source.' : '这次牌局没有独立核实的牌阵来源。'),
  };
  // Substitute only template tokens once: user text is data, never another template.
  return profile.templates[reading.locale].replace(/\{\{(\w+)\}\}/g, (token, key: string) => replacements[key] ?? token);
}
