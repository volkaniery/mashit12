import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const SRC = path.join(ROOT, 'src');

// Official Raspan Answer Key (Pages 41-42 of PDF): 0=א, 1=ב, 2=ג, 3=ד
const LETTER_TO_IDX = { א: 0, ב: 1, ג: 2, ד: 3 };
const OFFICIAL_KEY_RAW = `
1 א 32 ד 63 ב 94 ב 125 ד 156 ג 187 ד 218 ב
2 ד 33 ד 64 ג 95 ד 126 ד 157 ב 188 א 219 ג
3 ג 34 ד 65 ב 96 ג 127 ד 158 ג 189 ד 220 א
4 ד 35 א 66 ג 97 ב 128 ד 159 ב 190 ד 221 ג
5 ד 36 א 67 א 98 ג 129 ד 160 ב 191 ד 222 ב
6 ד 37 ג 68 ד 99 א 130 ג 161 ג 192 ב 223 ב
7 ד 38 ג 69 ד 100 א 131 ב 162 א 193 ד 224 ד
8 ב 39 א 70 ד 101 ד 132 ג 163 ד 194 א 225 ד
9 ב 40 א 71 א 102 א 133 ג 164 ג 195 א 226 ב
10 א 41 ג 72 א 103 ד 134 ב 165 א 196 ד 227 ב
11 ג 42 ג 73 א 104 ד 135 ב 166 א 197 א 228 ג
12 ג 43 ד 74 ב 105 ג 136 ב 167 ב 198 ב 229 א
13 ד 44 ב 75 ד 106 ג 137 ב 168 ב 199 ד 230 א
14 ד 45 א 76 ד 107 א 138 ד 169 ג 200 ד 231 ב
15 ב 46 א 77 ג 108 ג 139 ג 170 ד 201 ב 232 ג
16 ב 47 ד 78 ג 109 ב 140 ג 171 ד 202 ג 233 א
17 א 48 ד 79 ג 110 א 141 ב 172 ב 203 ד 234 ג
18 ד 49 ג 80 ד 111 ב 142 ג 173 ב 204 ב 235 ד
19 ב 50 ג 81 ב 112 א 143 ד 174 ג 205 ג 236 ב
20 ד 51 ד 82 ג 113 ג 144 ג 175 א 206 ד 237 ד
21 ב 52 ב 83 ג 114 ד 145 א 176 ג 207 ב 238 ד
22 א 53 א 84 ב 115 ד 146 ד 177 ג 208 ד 239 ג
23 א 54 ג 85 ג 116 ב 147 ב 178 ג 209 א 240 ב
24 ג 55 ג 86 ג 117 א 148 ד 179 ב 210 ג 241 ד
25 ד 56 ב 87 א 118 ב 149 ב 180 ד 211 ג 242 ב
26 ד 57 ב 88 א 119 ד 150 א 181 ג 212 ג 243 א
27 ב 58 ב 89 ג 120 ד 151 א 182 א 213 ד 244 ב
28 א 59 א 90 ג 121 ג 152 ג 183 א 214 ד 245 ד
29 ד 60 א 91 א 122 א 153 ב 184 ג 215 ג 246 א
30 ב 61 ב 92 ד 123 ג 154 ג 185 א 216 ב 247 ג
31 ד 62 ד 93 א 124 ד 155 ג 186 ד 217 ג 248 ג
249 ג 270 ד 291 ב 312 ד
250 א 271 א 292 א 313 ד
251 ג 272 ג 293 ג 314 ב
252 ד 273 ג 294 ג 315 ב
253 א 274 ד 295 ג
254 ב 275 ג 296 ג
255 ד 276 ג 297 א
256 ב 277 א 298 א
257 ב 278 ד 299 ג
258 ד 279 ב 300 ב
259 א 280 ג 301 א
260 ד 281 ג 302 ב
261 ב 282 ד 303 א
262 ב 283 א 304 ד
263 ב 284 ב 305 ב
264 א 285 א 306 ד
265 ב 286 ב 307 ב
266 א 287 א 308 ד
267 ד 288 א 309 ג
268 ב 289 א 310 ב
269 ב 290 ב 311 ב
`;

const officialKey = new Map();
const tokens = OFFICIAL_KEY_RAW.trim().split(/\s+/);
for (let i = 0; i < tokens.length; i += 2) {
  officialKey.set(Number(tokens[i]), LETTER_TO_IDX[tokens[i + 1]]);
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else results.push(full);
  }
  return results;
}

const errors = [];

// 1. Check zero emojis across all src/ files
const EMOJI_RE = /\p{Extended_Pictographic}/u;
for (const file of walkFiles(SRC)) {
  const content = fs.readFileSync(file, 'utf8');
  if (EMOJI_RE.test(content)) {
    const match = content.match(EMOJI_RE);
    errors.push(`Emoji found in ${path.relative(ROOT, file)}: ${match?.[0]}`);
  }
}

// 2. Parse all question files
const qDir = path.join(SRC, 'data', 'questions');
const qFiles = fs.readdirSync(qDir).filter((f) => f.startsWith('topic') && f.endsWith('.ts'));

const questions = [];
for (const f of qFiles) {
  const text = fs.readFileSync(path.join(qDir, f), 'utf8');
  // Extract array literal between "= [" and "];"
  const start = text.indexOf('= [');
  const end = text.lastIndexOf('];');
  if (start === -1 || end === -1) {
    errors.push(`Could not parse array in ${f}`);
    continue;
  }
  const arrCode = text.slice(start + 2, end + 1);
  const parsed = new Function(`return (${arrCode});`)();
  questions.push(...parsed);
}

const seen = new Set();
const topicCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
let mandatoryCount = 0;
let withImagesCount = 0;
let withWheelCount = 0;

for (const q of questions) {
  if (seen.has(q.id)) {
    errors.push(`Duplicate question ID: ${q.id}`);
  }
  seen.add(q.id);
  topicCounts[q.topicId] = (topicCounts[q.topicId] || 0) + 1;

  if (q.options.length !== 4) {
    errors.push(`Q${q.id}: expected 4 options, got ${q.options.length}`);
  }

  const expectedIdx = officialKey.get(q.id);
  if (expectedIdx !== q.correctIndex) {
    errors.push(`Q${q.id}: correctIndex=${q.correctIndex} does not match official Raspan key=${expectedIdx}`);
  }

  if (!q.explanation || q.explanation.trim().length < 10) {
    errors.push(`Q${q.id}: missing or too short explanation`);
  }
  if (!q.sourceRef || q.sourceRef.trim().length < 3) {
    errors.push(`Q${q.id}: missing sourceRef`);
  }
  if (q.isMandatory) {
    mandatoryCount++;
    if (!q.mandatoryCriterion || !q.mandatoryReason) {
      errors.push(`Q${q.id}: mandatory question missing criterion or reason`);
    }
  }

  // Check diagram references for "תמונה X"
  const imgMatches = [...q.text.matchAll(/תמונה\s+(\d+)/g), ...q.options.join(' ').matchAll(/תמונה\s+(\d+)/g)];
  const referencedNums = [...new Set(imgMatches.map((m) => Number(m[1])))];
  if (referencedNums.length > 0) {
    const actualNums = q.diagram?.imageNumbers ?? [];
    for (const num of referencedNums) {
      if (num < 1 || num > 126) {
        errors.push(`Q${q.id}: invalid image number ${num}`);
      }
      if (!actualNums.includes(num)) {
        errors.push(`Q${q.id}: mentions תמונה ${num} but missing from diagram.imageNumbers`);
      }
    }
  }
  if (q.diagram?.imageNumbers?.length) withImagesCount++;
  if (q.diagram?.sailingWheel?.boats?.length) withWheelCount++;
}

// 3. Verify all IDs 1..315 exist
for (let id = 1; id <= 315; id++) {
  if (!seen.has(id)) {
    errors.push(`Missing question ID: ${id}`);
  }
}

console.log('=== Mashit 12 Dataset Verification Report ===');
console.log(`Total questions: ${questions.length} / 315`);
console.log('Topic distribution:', topicCounts);
console.log(`Mandatory questions tagged: ${mandatoryCount}`);
console.log(`Questions with Official SVG images (1-126): ${withImagesCount}`);
console.log(`Questions with Sailing Wheel (A-P): ${withWheelCount}`);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error('  -', e);
  process.exit(1);
} else {
  console.log('\nALL CHECKS PASSED: 315/315 questions verified against official Raspan key, 0 missing diagrams, 0 emojis!');
}
