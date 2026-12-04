import assert from 'node:assert/strict';
import test from 'node:test';
import { registerRemoteSpreads } from '../src/features/tarot/constants/spreads';
import { buildTarotReadingPrompt } from '../src/host/readingPrompt';
import type { TarotReadingRequest } from '../src/host/tarotHost';

registerRemoteSpreads([{id:'THREE',names:{en:'Timeline','zh-CN':'时间线'},descriptions:{en:'', 'zh-CN':''},cardCount:3,
  labelsByLocale:{en:['Past','Present','Future'],'zh-CN':['过去','现在','未来']},cardPools:['FULL','FULL','FULL'],
  interpretationProfile:{id:'pkt-reflection-v1',templates:{
    en:"{{question}}\n{{spreadInstructions}}\n{{cards}}\n{{previousInterpretation}}",
    'zh-CN':'{{question}}\n{{spreadInstructions}}\n{{cards}}\n{{previousInterpretation}}',
  }},
  interpretationInstructions:{en:'Connect past, present and future.', 'zh-CN':'串联过去、现在、未来的变化。'},layout:{type:'flex',positions:null}}]);
const cards = [1,2,3].map(id=>({id,nameEn:`Card ${id}`,nameCn:`牌${id}`,image:`card${id}`,suit:null,rank:id,
  keywords:['中文关键词'],keywordsEn:['English keyword'],positive:'正位含义',negative:'逆位含义',positiveEn:'Upright hint',negativeEn:'Reversed hint',isReversed:id===2}));
const reading: TarotReadingRequest = {question:'工作方向？',spread:'THREE',cards,revealedCardIds:[1,2,3],locale:'zh-CN'};

test('Chinese prompt fills the API template with the exact spread and prior reading',()=>{
  const prompt=buildTarotReadingPrompt({...reading,readingText:'已经保存的整体解读'});
  assert.ok(prompt.includes('串联过去、现在、未来的变化。'));
  assert.ok(prompt.includes('2. 现在：牌2（逆位）\n   项目编写的关键词: 中文关键词\n   这次牌局保存的牌义: 逆位含义'));
  assert.ok(prompt.includes('工作方向？'));
  assert.ok(prompt.includes('已经保存的整体解读'));
});
test('English prompt uses localized spread rules, orientation-specific meanings and default guidance',()=>{
  const prompt=buildTarotReadingPrompt({...reading,question:' ',locale:'en'});
  assert.ok(prompt.includes('General guidance for the path ahead.'));
  assert.ok(prompt.includes('Connect past, present and future.'));
  assert.ok(prompt.includes('2. Present: Card 2 (Reversed)\n   Project-curated keywords: English keyword\n   Saved meaning from this reading: Reversed hint'));
  assert.ok(!prompt.includes('Existing interpretation for this same reading:'));
});
test('external AI prompt rejects incomplete and duplicate readings',()=>{
  assert.throws(()=>buildTarotReadingPrompt({...reading,revealedCardIds:[1,2]}));
  assert.throws(()=>buildTarotReadingPrompt({...reading,cards:[cards[0],cards[0],cards[2]]}));
});
