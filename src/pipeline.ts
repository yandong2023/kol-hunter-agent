import fs from 'node:fs';
import path from 'node:path';
import { buildProductProfile, type ProductProfile } from './productProfile.js';

export interface PipelineInput {
  productName: string;
  productUrl: string;
}

export interface KolCandidateMock {
  handle: string;
  name: string;
  profileUrl: string;
  followers: number;
  focus: string;
  notes: string;
}

function generateMockCandidates(profile: ProductProfile): KolCandidateMock[] {
  const baseHandle = profile.productName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 8) || 'product';

  return [1, 2, 3, 4, 5].map((idx) => ({
    handle: `@${baseHandle}_fan${idx}`,
    name: `${profile.productName} KOL ${idx}`,
    profileUrl: `https://twitter.com/${baseHandle}_fan${idx}`,
    followers: 1000 * idx,
    focus: profile.targetUsers[0] ?? 'AI / SaaS / indie hackers',
    notes: `Mock candidate ${idx} likely talks about ${profile.oneLiner || 'products like yours'}`
  }));
}

function ensureOutputDir(): string {
  const outDir = path.resolve('output');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  return outDir;
}

function writeCsv(outDir: string, profile: ProductProfile, cands: KolCandidateMock[]): string {
  const csvPath = path.join(outDir, 'kol_candidates.csv');
  const header = 'handle,name,profileUrl,followers,focus,notes';
  const lines = cands.map((c) => [
    c.handle,
    c.name,
    c.profileUrl,
    String(c.followers),
    c.focus.replace(/"/g, '""'),
    c.notes.replace(/"/g, '""')
  ].map((v) => `"${v}"`).join(','));

  fs.writeFileSync(csvPath, [header, ...lines].join('\n'), 'utf8');
  return csvPath;
}

function writeMarkdown(outDir: string, profile: ProductProfile, cands: KolCandidateMock[]): string {
  const mdPath = path.join(outDir, 'report.md');
  const lines: string[] = [];
  lines.push(`# KOL Hunter Demo Report`);
  lines.push('');
  lines.push(`产品：${profile.productName}`);
  lines.push(`网址：${profile.productUrl}`);
  lines.push('');
  lines.push('> 说明：这是基于 mock 数据的示例报告，用于验证 KOL Hunter 的输入/输出结构。后续会接入真实 Twitter API。');
  lines.push('');
  lines.push('## 产品画像（示例）');
  lines.push('');
  lines.push(`- 一句话介绍：${profile.oneLiner || '（示例占位）'}`);
  lines.push(`- 目标用户：${profile.targetUsers.join('、') || '（示例占位）'}`);
  lines.push(`- 关键痛点：${profile.painPoints.join('、') || '（示例占位）'}`);
  lines.push('');
  lines.push('## 候选 KOL 列表（mock）');
  lines.push('');
  cands.forEach((c, idx) => {
    lines.push(`${idx + 1}. **${c.name}** (${c.handle})`);
    lines.push(`   - 主页：${c.profileUrl}`);
    lines.push(`   - 粉丝数：${c.followers}`);
    lines.push(`   - 关注主题：${c.focus}`);
    lines.push(`   - 备注：${c.notes}`);
    lines.push('');
  });

  fs.writeFileSync(mdPath, lines.join('\n'), 'utf8');
  return mdPath;
}

export async function runPipeline(input: PipelineInput) {
  const outDir = ensureOutputDir();

  // 1. 构建产品画像（目前仍是占位逻辑，后续接入 Kimi）
  const profile = await buildProductProfile(input.productName, input.productUrl);

  // 2. 基于画像生成一批 mock KOL 候选
  const candidates = generateMockCandidates(profile);

  // 3. 写出 CSV + Markdown 报告
  const csvPath = writeCsv(outDir, profile, candidates);
  const mdPath = writeMarkdown(outDir, profile, candidates);

  console.log('✅ KOL Hunter demo 完成');
  console.log('  产品:', input.productName, input.productUrl);
  console.log('  输出文件:');
  console.log('   -', csvPath);
  console.log('   -', mdPath);
}
