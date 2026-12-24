// National Curriculum in England programmes of study (Department for Education)
// for Computing, Science, Geography and Citizenship.
// Contains public sector information licensed under the Open Government Licence v3.0.
//
// Which videos cover which statements comes from the "National Curriculum.txt" file in each video
// folder (read by `npm run curriculum` into curriculum.json).
import data from './curriculum.json';
import { videoBySlug, type KeyStage, type Video } from './catalogue';

export type CurriculumSubject = 'computing' | 'science' | 'geography' | 'citizenship';

export interface SubjectSource {
  id: CurriculumSubject;
  name: string;
  source: string;
  url: string;
}

export const SUBJECT_SOURCES: Record<CurriculumSubject, SubjectSource> = {
  computing: {
    id: 'computing',
    name: 'Computing',
    source: 'National Curriculum in England: computing programmes of study (Department for Education). Contains public sector information licensed under the Open Government Licence v3.0.',
    url: 'https://www.gov.uk/government/publications/national-curriculum-in-england-computing-programmes-of-study',
  },
  science: {
    id: 'science',
    name: 'Science',
    source: 'National Curriculum in England: science programmes of study (Department for Education). Contains public sector information licensed under the Open Government Licence v3.0.',
    url: 'https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study',
  },
  geography: {
    id: 'geography',
    name: 'Geography',
    source: 'National Curriculum in England: geography programmes of study (Department for Education). Contains public sector information licensed under the Open Government Licence v3.0.',
    url: 'https://www.gov.uk/government/publications/national-curriculum-in-england-geography-programmes-of-study',
  },
  citizenship: {
    id: 'citizenship',
    name: 'Citizenship',
    source: 'National Curriculum in England: citizenship programmes of study for key stages 3 and 4, and DfE non-statutory Citizenship framework for key stages 1 and 2 (Department for Education). Contains public sector information licensed under the Open Government Licence v3.0.',
    url: 'https://www.gov.uk/government/publications/national-curriculum-in-england-citizenship-programmes-of-study',
  },
};

export const CURRICULUM_SUBJECTS: SubjectSource[] = [
  SUBJECT_SOURCES.computing,
  SUBJECT_SOURCES.science,
  SUBJECT_SOURCES.geography,
  SUBJECT_SOURCES.citizenship,
];

// Keep backwards-compatible exports for Computing.
export const SOURCE = SUBJECT_SOURCES.computing.source;
export const SOURCE_URL = SUBJECT_SOURCES.computing.url;

export interface Statement {
  id: string;
  subject: CurriculumSubject;
  ks: 'KS2' | 'KS3';
  short: string;
  lead: string;
  text: string;
}

const COMPUTING_STATEMENTS: Statement[] = [
  { id: 'ks2-programs', subject: 'computing', ks: 'KS2', short: 'Design, write and debug programs', lead: 'Pupils should be taught to',
    text: 'design, write and debug programs that accomplish specific goals, including controlling or simulating physical systems; solve problems by decomposing them into smaller parts' },
  { id: 'ks2-sequence', subject: 'computing', ks: 'KS2', short: 'Sequence, selection, repetition and variables', lead: 'Pupils should be taught to',
    text: 'use sequence, selection, and repetition in programs; work with variables and various forms of input and output' },
  { id: 'ks2-reasoning', subject: 'computing', ks: 'KS2', short: 'Explaining algorithms and fixing errors', lead: 'Pupils should be taught to',
    text: 'use logical reasoning to explain how some simple algorithms work and to detect and correct errors in algorithms and programs' },
  { id: 'ks2-networks', subject: 'computing', ks: 'KS2', short: 'Networks and the internet', lead: 'Pupils should be taught to',
    text: 'understand computer networks including the internet; how they can provide multiple services, such as the world wide web; and the opportunities they offer for communication and collaboration' },
  { id: 'ks2-search', subject: 'computing', ks: 'KS2', short: 'Searching well and judging what you find', lead: 'Pupils should be taught to',
    text: 'use search technologies effectively, appreciate how results are selected and ranked, and be discerning in evaluating digital content' },
  { id: 'ks2-software', subject: 'computing', ks: 'KS2', short: 'Using software to create and present', lead: 'Pupils should be taught to',
    text: 'select, use and combine a variety of software (including internet services) on a range of digital devices to design and create a range of programs, systems and content that accomplish given goals, including collecting, analysing, evaluating and presenting data and information' },
  { id: 'ks2-safety', subject: 'computing', ks: 'KS2', short: 'Using technology safely and respectfully', lead: 'Pupils should be taught to',
    text: 'use technology safely, respectfully and responsibly; recognise acceptable/unacceptable behaviour; identify a range of ways to report concerns about content and contact' },
  { id: 'ks3-abstraction', subject: 'computing', ks: 'KS3', short: 'Abstraction and modelling', lead: 'Pupils should be taught to',
    text: 'design, use and evaluate computational abstractions that model the state and behaviour of real-world problems and physical systems' },
  { id: 'ks3-algorithms', subject: 'computing', ks: 'KS3', short: 'Key algorithms, including searching and sorting', lead: 'Pupils should be taught to',
    text: 'understand several key algorithms that reflect computational thinking [for example, ones for sorting and searching]; use logical reasoning to compare the utility of alternative algorithms for the same problem' },
  { id: 'ks3-languages', subject: 'computing', ks: 'KS3', short: 'Programming in two or more languages', lead: 'Pupils should be taught to',
    text: 'use 2 or more programming languages, at least one of which is textual, to solve a variety of computational problems; make appropriate use of data structures [for example, lists, tables or arrays]; design and develop modular programs that use procedures or functions' },
  { id: 'ks3-boolean', subject: 'computing', ks: 'KS3', short: 'Boolean logic and binary numbers', lead: 'Pupils should be taught to',
    text: 'understand simple Boolean logic [for example, AND, OR and NOT] and some of its uses in circuits and programming; understand how numbers can be represented in binary, and be able to carry out simple operations on binary numbers [for example, binary addition, and conversion between binary and decimal]' },
  { id: 'ks3-systems', subject: 'computing', ks: 'KS3', short: 'Hardware, software and how systems communicate', lead: 'Pupils should be taught to',
    text: 'understand the hardware and software components that make up computer systems, and how they communicate with one another and with other systems' },
  { id: 'ks3-data', subject: 'computing', ks: 'KS3', short: 'How computers run instructions and store data', lead: 'Pupils should be taught to',
    text: 'understand how instructions are stored and executed within a computer system; understand how data of various types (including text, sounds and pictures) can be represented and manipulated digitally, in the form of binary digits' },
  { id: 'ks3-projects', subject: 'computing', ks: 'KS3', short: 'Creative digital projects', lead: 'Pupils should be taught to',
    text: 'undertake creative projects that involve selecting, using, and combining multiple applications, preferably across a range of devices, to achieve challenging goals, including collecting and analysing data and meeting the needs of known users' },
  { id: 'ks3-artefacts', subject: 'computing', ks: 'KS3', short: 'Creating digital content for an audience', lead: 'Pupils should be taught to',
    text: 'create, re-use, revise and re-purpose digital artefacts for a given audience, with attention to trustworthiness, design and usability' },
  { id: 'ks3-safety', subject: 'computing', ks: 'KS3', short: 'Staying safe, secure and private online', lead: 'Pupils should be taught to',
    text: 'understand a range of ways to use technology safely, respectfully, responsibly and securely, including protecting their online identity and privacy; recognise inappropriate content, contact and conduct, and know how to report concerns' },
];

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').slice(0, 8).join(' ');
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

const computingByKey = new Map(COMPUTING_STATEMENTS.map((s) => [`${s.ks} ${key(s.text)}`, s]));
const dynamicByKey = new Map<string, Statement>();
const usedIds = new Set(COMPUTING_STATEMENTS.map((s) => s.id));

interface RawPoint { ks: string; label?: string; lead?: string; text: string }
interface Raw { subject?: string; stages: string[]; summary: string; points: RawPoint[] }
export interface VideoCurriculum {
  subject: CurriculumSubject;
  stages: string[];
  summary: string;
  statements: Statement[];
}

const perVideo = new Map<string, VideoCurriculum>();

function statementFor(subject: CurriculumSubject, p: RawPoint): Statement | null {
  const ks: 'KS2' | 'KS3' = p.ks === 'KS3' ? 'KS3' : 'KS2';
  if (subject === 'computing') {
    const match = computingByKey.get(`${ks} ${key(p.text)}`);
    if (match) return match;
    return null;
  }
  const mapKey = `${subject}|${ks}|${key(p.text)}`;
  let st = dynamicByKey.get(mapKey);
  if (!st) {
    const baseId = `${subject}-${ks.toLowerCase()}-${slugify(p.text)}`;
    let id = baseId;
    let n = 2;
    while (usedIds.has(id)) { id = `${baseId}-${n++}`; }
    usedIds.add(id);
    st = {
      id,
      subject,
      ks,
      short: p.label?.trim() || `${SUBJECT_SOURCES[subject].name} (${ks})`,
      lead: p.lead?.trim() || 'Pupils should be taught to',
      text: p.text,
    };
    dynamicByKey.set(mapKey, st);
  }
  return st;
}

for (const [slug, raw] of Object.entries(data as Record<string, Raw>)) {
  const subject: CurriculumSubject = raw.subject === 'science' || raw.subject === 'geography' || raw.subject === 'citizenship' ? raw.subject : 'computing';
  const statements = raw.points
    .map((p) => statementFor(subject, p))
    .filter((s): s is Statement => Boolean(s));
  perVideo.set(slug, { subject, stages: raw.stages, summary: raw.summary, statements: [...new Set(statements)] });
}

export const STATEMENTS: Statement[] = [...COMPUTING_STATEMENTS, ...dynamicByKey.values()];

export const curriculumFor = (slug: string) => perVideo.get(slug) ?? null;

/** Every lesson (not quizzes or Shorts) that covers a statement, in catalogue order. */
export function lessonsCovering(id: string): Video[] {
  const out: Video[] = [];
  for (const [slug, c] of perVideo) {
    if (!c.statements.some((s) => s.id === id)) continue;
    const v = videoBySlug(slug);
    if (v && v.kind === 'lesson') out.push(v);
  }
  return out;
}

export const statementsFor = (ks: KeyStage, subject?: CurriculumSubject) =>
  STATEMENTS.filter((s) => s.ks.toLowerCase() === ks && (!subject || s.subject === subject));
