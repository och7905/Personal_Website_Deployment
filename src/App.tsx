import React, { useState, useEffect, useRef } from "react";
import { createClient } from "@supabase/supabase-js";
import { marked } from "marked";
import DOMPurify from "dompurify";
import {
  Mail,
  FileText,
  Sun,
  Moon,
  MapPin,
  Coffee,
  GraduationCap,
  Briefcase,
  BookOpen,
  Award,
  Trophy,
  Code2,
  FolderGit2,
  ExternalLink,
  Users,
  User,
  Menu,
  X,
  ZoomIn,
  ChevronDown,
  ChevronUp,
  Loader2,
  Globe,
  Image as ImageIcon,
  AlertCircle,
  Folder,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

// ============================================================================
// 1. 소셜 SVG 아이콘 (GitHub & LinkedIn)
// ============================================================================
const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const BlogIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
    <path d="M6 6h10" />
    <path d="M6 10h10" />
  </svg>
);

const OrcidIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M9 10v5" />
    <circle cx="9" cy="7.5" r="0.6" fill="currentColor" stroke="none" />
    <path d="M12.5 15V10h1.8a2.5 2.5 0 0 1 0 5h-1.8" />
  </svg>
);

// ============================================================================
// 2. 다국어 지원 (한국어 / 日本語 / English) 포트폴리오 데이터
// ============================================================================
export type Language = "ko" | "ja" | "en";

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  url?: string;
  lab?: string;
  description?: string;
}

export interface ArchiveDetails {
  why?: string; // 문제 / 시작 계기
  role?: string; // 팀 구성 / 담당 역할
  decision?: string; // 기술 선택 이유 / 트러블슈팅
  result?: string; // 성과 / 검증 지표
  learning?: string; // 회고 / 한계 / 보완점
}

export interface ExperienceItem {
  period: string;
  category?: string;
  role: string;
  institution: string;
  location: string;
  url?: string;
  lab?: string;
  certNo?: string;
  badges?: string[];
  docLink?: {
    label: string;
    url: string;
  };
  docLinks?: Array<{
    label: string;
    url: string;
  }>;
  description: string;
  details?: ArchiveDetails;
}

export interface ProjectItem {
  period: string;
  category?: string;
  title: string;
  subtitle?: string;
  description: string;
  badges?: string[];
  githubUrl?: string;
  githubLabel?: string;
  inquiryLabel?: string;
  inquiryNote?: string;
  inquiryUrl?: string;
  details?: ArchiveDetails;
}

export interface FeaturedAwardMedia {
  src: string;
  caption: string;
  alt: string;
}

export interface FeaturedAwardLink {
  label: string;
  url: string;
  isExternal?: boolean;
  disabled?: boolean;
}

export interface FeaturedAward {
  badge: string;
  year: string;
  title: string;
  titleSub?: string;
  issuer: string;
  roleSummary: string;
  media: FeaturedAwardMedia[];
  links: FeaturedAwardLink[];
}

export interface HonorItem {
  year: string;
  category?: string;
  title: string;
  issuer: string;
  description?: string;
  badge?: string;
}

export interface CompetitionActionLink {
  label: string;
  url: string;
  isExternal?: boolean;
}

export interface CompetitionItem {
  year: string;
  category?: string;
  title: string;
  titleSub?: string;
  award: string;
  organizer: string;
  description?: string;
  isGrandPrize?: boolean;
  actionLinks?: CompetitionActionLink[];
  photoPlaceholder?: boolean;
  media?: FeaturedAwardMedia[];
  links?: Array<{
    label: string;
    url: string;
    disabled?: boolean;
    isExternal?: boolean;
  }>;
  details?: ArchiveDetails;
}

export const getAssetUrl = (path: string): string => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const cleanPath = path.startsWith("./") ? path.slice(2) : path.startsWith("/") ? path.slice(1) : path;
  try {
    const base = (import.meta as any)?.env?.BASE_URL || "./";
    return base.endsWith("/") ? `${base}${cleanPath}` : `${base}/${cleanPath}`;
  } catch {
    return `./${cleanPath}`;
  }
};

// ============================================================================
// 인페이지 통합 뷰어 모달 유틸 (GitHub README / PDF / 이미지 / 기사)
// ============================================================================
export type ViewerItem =
  | { kind: "readme"; title: string; url: string; owner: string; repo: string }
  | { kind: "pdf"; title: string; url: string }
  | { kind: "image"; title: string; url: string; alt?: string }
  | { kind: "drive"; title: string; url: string; folderId: string }
  | { kind: "webpage"; title: string; url: string; embedUrl?: string; badge?: string };

interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  thumbnailLink?: string;
  webViewLink?: string;
  modifiedTime?: string;
}

const GOOGLE_DRIVE_API_KEY: string =
  import.meta.env.VITE_GOOGLE_DRIVE_API_KEY || "";

const DRIVE_FOLDER_MIME = "application/vnd.google-apps.folder";

const isDriveEmbeddableFile = (mimeType: string): boolean =>
  mimeType === "application/pdf" ||
  mimeType.startsWith("video/") ||
  mimeType === "application/vnd.google-apps.document" ||
  mimeType === "application/vnd.google-apps.presentation" ||
  mimeType === "application/vnd.google-apps.spreadsheet";

const getDriveThumbUrl = (file: DriveFileItem, size = 480): string => {
  if (file.thumbnailLink) {
    return file.thumbnailLink.replace(/=s\d+$/, `=s${size}`);
  }
  return `https://drive.google.com/thumbnail?id=${file.id}&sz=w${size}`;
};

const getDriveFilePreviewUrl = (file: DriveFileItem): string => {
  if (file.mimeType === "application/vnd.google-apps.document") {
    return `https://docs.google.com/document/d/${file.id}/preview`;
  }
  if (file.mimeType === "application/vnd.google-apps.presentation") {
    return `https://docs.google.com/presentation/d/${file.id}/preview`;
  }
  if (file.mimeType === "application/vnd.google-apps.spreadsheet") {
    return `https://docs.google.com/spreadsheets/d/${file.id}/preview`;
  }
  return `https://drive.google.com/file/d/${file.id}/preview`;
};

const extractGoogleDriveFolderId = (url: string): string | null => {
  const folderMatch = url.match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([a-zA-Z0-9_-]+)/i);
  return folderMatch ? folderMatch[1] : null;
};

const getGoogleDriveFileEmbedUrl = (url: string): string | null => {
  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
  return fileMatch ? `https://drive.google.com/file/d/${fileMatch[1]}/preview` : null;
};

const parseGitHubRepoUrl = (url: string): { owner: string; repo: string } | null => {
  const match = url.trim().match(/^https?:\/\/github\.com\/([^/\s#?]+)\/([^/\s#?]+?)(?:\.git)?\/?$/i);
  if (!match) return null;
  return { owner: match[1], repo: match[2] };
};

const getViewerItemFromLink = (rawUrl: string, title: string): ViewerItem | null => {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith("mailto:") || trimmed.startsWith("#")) return null;

  const gh = parseGitHubRepoUrl(trimmed);
  if (gh) {
    return {
      kind: "readme",
      title,
      url: `https://github.com/${gh.owner}/${gh.repo}`,
      owner: gh.owner,
      repo: gh.repo,
    };
  }

  const driveFolderId = extractGoogleDriveFolderId(trimmed);
  if (driveFolderId) {
    return {
      kind: "drive",
      title,
      url: trimmed,
      folderId: driveFolderId,
    };
  }

  const driveFileEmbedUrl = getGoogleDriveFileEmbedUrl(trimmed);
  if (driveFileEmbedUrl) {
    return {
      kind: "webpage",
      title,
      url: trimmed,
      embedUrl: driveFileEmbedUrl,
      badge: "DRIVE",
    };
  }

  const resolvedUrl = getAssetUrl(trimmed);
  const pathOnly = trimmed.split("?")[0].split("#")[0].toLowerCase();

  if (pathOnly.endsWith(".pdf")) {
    return { kind: "pdf", title, url: resolvedUrl };
  }
  if (/\.(png|jpe?g|webp|gif|svg)$/.test(pathOnly)) {
    return { kind: "image", title, url: resolvedUrl, alt: title };
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return { kind: "webpage", title, url: trimmed };
  }
  return null;
};

const resolveRelativeRepoPath = (src: string, base: string): string => {
  const clean = src.replace(/^\.\//, "").replace(/^\//, "");
  return `${base}${clean}`;
};

const formatInlineLatex = (expr: string): string => {
  return expr
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\\mathrm\{([^}]*)\}/g, "$1")
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
    .replace(/\\(log|ln|exp|sin|cos|tan|min|max)\b/g, "$1")
    .replace(/\\rho/g, "ρ")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\gamma/g, "γ")
    .replace(/\\delta/g, "δ")
    .replace(/\\Delta/g, "Δ")
    .replace(/\\Sigma/g, "Σ")
    .replace(/\\sum/g, "∑")
    .replace(/\\odot/g, "⊙")
    .replace(/\\cdot/g, "·")
    .replace(/\\times/g, "×")
    .replace(/\\le(q)?/g, "≤")
    .replace(/\\ge(q)?/g, "≥")
    .replace(/\\approx/g, "≈")
    .replace(/\\neq/g, "≠")
    .replace(/\\to/g, "→")
    .replace(/\\rightarrow/g, "→")
    .replace(/\\in/g, "∈")
    .replace(/\\left|\\right/g, "")
    .replace(/\_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\_([a-zA-Z0-9])/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/\^([a-zA-Z0-9])/g, "<sup>$1</sup>")
    .replace(/[{}]/g, "");
};

const fixCjkBoldMarkdown = (markdown: string): string => {
  const fenceRegex = /(^|\n)(```[\s\S]*?\n```|~~~[\s\S]*?\n~~~)/g;
  const segments = markdown.split(fenceRegex);

  const transformSegment = (text: string): string => {
    const inlineCodes: string[] = [];
    const masked = text.replace(/`[^`\n]+`/g, (m) => {
      const idx = inlineCodes.length;
      inlineCodes.push(m);
      return `\u0000CODE${idx}\u0000`;
    });

    const replaced = masked.replace(
      /\*\*([^\s*](?:[^*\n]*?[^\s*])?)\*\*/g,
      (_, inner) => `<strong>${inner}</strong>`
    );

    return replaced.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => inlineCodes[Number(idx)]);
  };

  return segments
    .map((seg, i) => (i % 3 === 2 ? seg : transformSegment(seg)))
    .join("");
};

const getProjectFilterGroup = (proj: ProjectItem): "ai" | "web" | "tools" => {
  const cat = (proj.category || "").toLowerCase();
  if (
    cat.includes("연구") ||
    cat.includes("研究") ||
    cat.includes("research") ||
    cat.includes("백엔드") ||
    cat.includes("バックエンド") ||
    cat.includes("backend") ||
    cat.includes("aiot") ||
    cat.includes("창업") ||
    cat.includes("起業") ||
    cat.includes("startup")
  ) {
    return "ai";
  }
  if (
    cat.includes("웹") ||
    cat.includes("web") ||
    cat.includes("알고리즘") ||
    cat.includes("アルゴリズム") ||
    cat.includes("algorithm")
  ) {
    return "web";
  }
  return "tools";
};

const renderGitHubReadmeToSafeHtml = (
  markdown: string,
  owner: string,
  repo: string,
  branch: string
): string => {
  // CRLF 정규화 및 CJK 조사·인라인 코드 인접 **볼드** 선처리
  const normalizedMd = fixCjkBoldMarkdown(markdown.replace(/\r\n/g, "\n"));
  const rawHtml = marked.parse(normalizedMd, { gfm: true, breaks: false, async: false }) as string;
  const rawBase = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/`;
  const blobBase = `https://github.com/${owner}/${repo}/blob/${branch}/`;

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, "text/html");

  // 상대 경로 이미지 → raw.githubusercontent.com 으로 치환
  doc.querySelectorAll("img").forEach((img) => {
    const src = img.getAttribute("src") || "";
    if (src && !/^(https?:|data:|\/\/)/i.test(src)) {
      img.setAttribute("src", resolveRelativeRepoPath(src, rawBase));
    }
    img.setAttribute("loading", "lazy");
  });

  // 상대 경로 링크 → github.com blob 경로, 모든 외부 링크는 새 탭 안전 속성 부여
  doc.querySelectorAll("a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (!href || href.startsWith("#")) return;
    if (!/^(https?:|mailto:|tel:|\/\/)/i.test(href)) {
      a.setAttribute("href", resolveRelativeRepoPath(href, blobBase));
    }
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });

  // GitHub 콜아웃(> [!NOTE] 등) 스타일 변환
  doc.querySelectorAll("blockquote").forEach((bq) => {
    const firstP = bq.querySelector("p");
    if (!firstP) return;
    const match = firstP.innerHTML.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(?:<br\s*\/?>|\n)?/i);
    if (!match) return;
    const type = match[1].toLowerCase();
    bq.classList.add(`gh-alert-${type}`);
    firstP.innerHTML = firstP.innerHTML.replace(match[0], "");
    const titleEl = doc.createElement("p");
    titleEl.className = "gh-alert-title";
    titleEl.textContent = type.toUpperCase();
    bq.insertBefore(titleEl, bq.firstChild);
  });

  // CJK 조사·괄호 인접으로 CommonMark가 놓친 본문 내 잔여 **볼드** 보정 (코드 블록 제외)
  doc.querySelectorAll("p, li, td, th").forEach((el) => {
    if (!el.innerHTML.includes("**")) return;
    const walker2 = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    let cur: Node | null;
    while ((cur = walker2.nextNode())) {
      const parent = cur.parentElement;
      if (!parent || parent.closest("pre, code")) continue;
      if (cur.nodeValue && cur.nodeValue.includes("**")) {
        nodes.push(cur as Text);
      }
    }
    nodes.forEach((tn) => {
      const txt = tn.nodeValue || "";
      if (!/\*\*[^*\n]+\*\*/.test(txt)) return;
      const span = doc.createElement("span");
      const escaped = txt
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      span.innerHTML = escaped.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
      tn.replaceWith(span);
    });
  });

  // 코드 블록 외 텍스트 노드의 인라인 LaTeX ($...$) 가독성 변환
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.closest("pre, code")) continue;
    if (node.nodeValue && node.nodeValue.includes("$")) {
      textNodes.push(node as Text);
    }
  }
  textNodes.forEach((tn) => {
    const val = tn.nodeValue || "";
    if (!/\$[^$\n]{1,120}\$/.test(val)) return;
    const span = doc.createElement("span");
    const escaped = val
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    span.innerHTML = escaped.replace(/\$([^$\n]{1,120})\$/g, (_, expr) => {
      const trimmed = expr.trim();
      if (!trimmed || /^\d/.test(trimmed) && !/[\\_^]/.test(trimmed)) {
        return `$${expr}$`;
      }
      return `<span class="readme-math">${formatInlineLatex(trimmed)}</span>`;
    });
    tn.replaceWith(span);
  });

  // 넓은 표의 가로 스크롤 래퍼 적용
  doc.querySelectorAll("table").forEach((table) => {
    const wrap = doc.createElement("div");
    wrap.className = "table-wrap";
    table.parentNode?.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  return DOMPurify.sanitize(doc.body.innerHTML, {
    ADD_ATTR: ["target", "rel", "align", "width", "height", "loading"],
  });
};

export const portfolioDataByLang = {
  // --------------------------------------------------------------------------
  // 한국어 (Korean)
  // --------------------------------------------------------------------------
  ko: {
    personal: {
      name: "오창현",
      nameSub: "Changhyeon Oh",
      title: "학부 연구생 / AI & 백엔드 개발자",
      department: "컴퓨터공학과",
      affiliation: "대전대학교",
      lab: "AIONE 연구실 (AIONE Lab)",
      location: "대한민국 대전",
      email: "och7905@naver.com",
      profileImage: "./profile.jpg",
      cvUrl: "#",
    },
    ui: {
      navTitle: "NAVIGATION",
      cvButton: "CV",
      lightMode: "라이트 모드",
      darkMode: "다크 모드",
      organizerLabel: "주관:",
      awardLabel: "성과:",
      emptyPub: "현재 등재 준비 중인 논문 및 연구 성과가 업데이트될 예정입니다.",
      copyright: `© ${new Date().getFullYear()} 오창현. All rights reserved.`,
      footerNote: "학술 연구원 미니멀 테마 기반 제작",
      archiveNotice:
        "📌 본 페이지는 취업 준비 전 학부 과정에서 탐구하고 경험한 모든 학습·연구·프로젝트 과정을 기록한 마스터 아카이브입니다.",
    },
    navigation: [
      { id: "about", label: "소개" },
      { id: "education", label: "학력" },
      { id: "experience", label: "경력 및 활동" },
      { id: "projects", label: "프로젝트" },
      { id: "publications", label: "연구 논문" },
      { id: "honors", label: "장학 내역" },
      { id: "competitions", label: "대회 및 해커톤" },
      { id: "skills", label: "기술 스택" },
    ],
    about: {
      sectionTitle: "01. About Me",
      introParagraphs: [
        "모델의 가능성을 실제 서비스의 가치로 연결하는 대전대학교 컴퓨터공학과 학부생 오창현입니다. AI 모델링부터 FastAPI 기반 백엔드 API 구축, 웹 서비스 배포·운영까지 이어지는 End-to-End 구현을 지향합니다.",
        "현재 AIONE 연구실에서 3기 학생 랩장이자 학부연구생으로 멀티모달 생성 모델 및 데이터 전처리 파이프라인을 연구·개발하고 있습니다. 컴퓨터 공학 기초를 바탕으로 검증 가능한 코드와 안정적인 시스템을 만드는 엔지니어로 성장하고자 합니다.",
      ],
      highlights: [
        { keyword: "AIONE 연구실", url: "https://sites.google.com/view/aionelab/education?authuser=0" },
        { keyword: "FastAPI 기반 백엔드 API" },
        { keyword: "멀티모달 생성 모델" },
      ],
      hobbyNote:
        "연구와 코딩 외 시간에는 활력 유지를 위한 웨이트 트레이닝과 리그 오브 레전드(LoL)를 즐깁니다.",
    },
    education: {
      sectionTitle: "02. Education",
      items: [
        {
          period: "2022 – 2028.02",
          degree: "컴퓨터공학과 학사 과정 (B.Eng.)",
          institution: "대전대학교",
          location: "대전",
          url: "https://www.dju.ac.kr",
          description: "2028년 2월 졸업 예정 · 병역 필 · 백엔드 및 AI 엔지니어링 전공",
        },
      ],
    },
    experience: {
      sectionTitle: "03. Experience",
      items: [
        {
          period: "2026.03 – 2026.12",
          category: "커뮤니티 · 연사",
          role: "오픈 세션 기획·연사 및 멤버 (일영 7기)",
          institution: "GDGoC 대전대학교 (일영 7기)",
          badges: ["GDGoC", "오픈 세션 연사", "Agentic AI"],
          location: "대전",
          description:
            "개발자 스터디 및 협업 프로젝트 참여. 'Collect & Create (C&C): Agentic AI' 교내 오픈 세션(2026.12)을 직접 기획·홍보하고, 웹 포트폴리오 제작·배포 및 AI 자동화 실습 강의를 연사로 진행.",
          details: {
            why: "비전공자·입문자도 AI 도구를 활용해 직접 웹 포트폴리오를 만들고 배포해 보는 실습 기회가 부족하다고 판단해 오픈 세션을 기획함.",
            role: "GDGoC 대전대학교 7기 멤버이자 'Collect & Create: Agentic AI' 세션 기획·홍보 및 실습 연사 담당.",
            decision: "이론 소개보다 참가자가 바로 따라 할 수 있는 오픈소스 포트폴리오 템플릿(portfolio-template)을 사전 제작·배포해 진입 장벽을 낮춤.",
            result: "교내 오픈 세션 운영 완료 및 GitHub 오픈소스 웹 포트폴리오 템플릿 공개.",
            learning: "실습 시간 내 개인 환경 차이를 줄이려면 템플릿 구조와 배포 사전 체크리스트를 더 단순화할 필요가 있음.",
          },
        },
        {
          period: "2026.11",
          category: "교육 수료",
          role: "국가공인 AICE Associate 블렌디드 교육과정 수료",
          institution: "대전대학교 앵커사업단",
          location: "대전",
          badges: ["AICE Associate", "데이터 분석·ML", "AI 모델링"],
          description:
            "온라인 VOD 및 오프라인 집중 특강(총 25.5시간)을 통해 Python 기반 데이터 전처리, 시각화, 머신러닝·딥러닝 모델링 역량을 습득하고 특별시험 응시 및 과정 수료.",
        },
        {
          period: "2026.06.29 – 07.03",
          category: "교육 수료",
          role: "제5회 CO-Week Academy 첨단분야 교육과정 수료",
          institution: "한국연구재단(NRF) & COSS 사업단 협의회",
          certNo: "제 2026-2795호",
          location: "대한민국",
          badges: ["Amazon Bedrock RAG", "LLM 보안", "AI-IoT", "결측 데이터 분석"],
          docLink: {
            label: "공식 수료증 원본 (PDF)",
            url: "/docs/2026-06_coss-coweek-academy-cert.pdf",
          },
          description:
            "교육부 및 한국연구재단이 주관하는 첨단분야 혁신융합대학(COSS) 집중 교육과정 이수 (총 15개 강좌 / 총 1,350분, 22.5시간 수강 완료). AI, 빅데이터, 보안, 차세대 네트워크 등 신기술 트랙 전반을 학습하며 최신 인공지능 및 시스템 인프라 직무 역량 강화.",
        },
        {
          period: "2026.03 – 2026.07",
          category: "튜터링",
          role: "전공 Level-Up 튜터링 튜터 (이산수학)",
          institution: "대전대학교 교수학습개발원 (CTL)",
          badges: ["전공 멘토링", "이산수학"],
          location: "대전",
          url: "https://www.dju.ac.kr/einnovation/main.do",
          description:
            "기초 이산수학 공식 8주 동료 튜터링 프로그램 운영, 논리 증명 및 이산 구조에 관한 학부생 멘토링.",
          details: {
            why: "논리 증명·이산 구조에 어려움을 느끼는 학부생들의 전공 기초 이해를 돕고, 스스로의 CS 기초도 재정비하고자 지원함.",
            role: "교수학습개발원 공식 8주 프로그램의 이산수학 동료 튜터 담당.",
            decision: "답만 전달하는 대신 증명 흐름과 핵심 정의를 단계별로 풀어 설명하며 학부생 눈높이에서 질문·복습 중심 멘토링을 운영함.",
            result: "8주 프로그램 완주 및 학습 피어 튜터링 우수 장학금 수혜.",
            learning: "상대에게 설명하는 과정이 내 개념의 빈틈을 가장 빠르게 드러낸다는 점을 확인했으며, 시각화 자료를 보완하면 이해 속도를 더 높일 수 있음.",
          },
        },
        {
          period: "2026.03 – 2026.12",
          category: "서포터즈",
          role: "공식 학생 서포터즈 (2기)",
          docLinks: [
            {
              label: "서포터즈 임명장 (PDF)",
              url: "/docs/2026-03_sw-supporters-appointment.pdf",
            },
            {
              label: "활동 자료 및 제작 콘텐츠 (Google Drive)",
              url: "https://drive.google.com/drive/folders/1lqPZsqlagNdbnluNHwHQs9nutEnVu3Ri?usp=drive_link",
            },
          ],
          institution: "대전대학교 SW중심대학사업단",
          badges: ["SW 홍보", "콘텐츠 기획"],
          location: "대전",
          url: "https://www.dju.ac.kr/sw/main.do",
          description:
            "소프트웨어 사업단 주요 성과 홍보 카드뉴스 및 기술 블로그 제작, 학술 교류 행사 기획 및 운영.",
          details: {
            why: "교내 SW·AI 사업단 프로그램과 성과가 학생들에게 충분히 전달되지 않는 간극을 줄이고자 활동함.",
            role: "SW중심대학사업단 공식 2기 학생 서포터즈로 카드뉴스·기술 블로그 제작 및 학술 교류 행사 지원.",
            decision: "TOPCIT·마이크로디그리·CES·에이블 등 주요 주제를 카드뉴스 시리즈로 구조화해 핵심 정보가 한눈에 들어오도록 정리하고 Google Drive 아카이브로 관리함.",
            result: "임명 기간(2026.03~12) 활동 수행, 연속 학기 서포터즈 장학금 수혜 및 산출물 아카이브 구축.",
            learning: "제작물 보관에 그치지 않고 조회수·참여율 같은 정량 지표를 함께 기록하면 홍보 효과를 객관적으로 개선할 수 있음.",
          },
        },
        {
          period: "2026.03 – 현재",
          category: "스터디",
          role: "스터디원 (1기)",
          institution: "공동 (1기) — CS 전공 역량 및 직무 스터디",
          badges: ["CS 기초 스터디", "데이터 자격증"],
          location: "대전",
          description:
            "컴퓨터공학 전공 핵심 과목(자료구조, 알고리즘, 데이터베이스 등) 복습 및 데이터 분석 자격증 취득을 위한 정기 기술 스터디 진행.",
        },
        {
          period: "2026",
          category: "학회",
          role: "학생회원",
          institution: "한국통신학회 (KICS)",
          badges: ["학회 활동", "AI·통신"],
          location: "대한민국",
          description:
            "AI, 차세대 네트워크 및 지능형 통신 융합 분야의 최신 학술 동향 탐색 및 연구 교류 활동 참여.",
        },
        {
          period: "2025.04 – 현재",
          category: "연구실",
          role: "3기 학생 랩장 & 학부연구생",
          institution: "AIONE 연구실 (AIONE Lab) — 대전대학교 컴퓨터공학과",
          badges: ["AIONE Lab", "학생 랩장", "멀티모달 AI"],
          location: "대전",
          url: "https://sites.google.com/view/aionelab/education?authuser=0",
          description:
            "2025년 4월 3기 학부연구생으로 입실하여 멀티모달 생성 모델 및 데이터 전처리 파이프라인을 연구했으며, 2026년 3월부터 3기 학생 랩장으로서 연구실 운영 및 신입 연구원 멘토링 총괄.",
          details: {
            why: "수업 외 환경에서 실제 멀티모달 AI 연구와 데이터 파이프라인 구축을 경험하고, 연구실의 체계적인 운영·모집 체계를 만들고자 함.",
            role: "2025.04 학부연구생 입실 → 2026.03부터 3기 학생 랩장으로서 연구실 운영, 신입 멘토링, 공식 포털(AIONE_LAB) 구축 담당.",
            decision: "개인 연구(Video-to-Audio)와 동시에 연구실 공식 웹사이트·지원 시스템을 직접 구축해 신입 연구원 온보딩과 지원서 관리 효율을 높임.",
            result: "Vision-UP 연구(2등 수상) 연계 수행 및 AIONE LAB 공식 포털·지원 시스템 배포.",
            learning: "연구와 운영을 병행할수록 문서화·이슈 관리 체계를 초기에 잡는 것이 팀 전체 속도를 크게 좌우함.",
          },
        },
        {
          period: "2023.02 – 2024.08",
          category: "병역",
          role: "병장 만기전역 (병 1291기)",
          institution: "대한민국 해병대 (ROKMC)",
          url: "https://www.rokmc.mil.kr:10005/index.do",
          badges: ["병장 만기전역", "책임감·협업"],
          location: "대한민국",
          description:
            "무선 통신망 운용 임무 수행 및 유격 교육 조교로 활동하며 강한 책임감, 위기 대응 능력, 팀 통솔 리더십을 길렀습니다.",
        },
        {
          period: "2022.03 – 2022.12",
          category: "동아리",
          role: "코딩 동아리 부원 (대전대학교 1학년)",
          institution: "조이스틱 (Joystick)",
          badges: ["프로그래밍 기초", "알고리즘"],
          location: "대전",
          description:
            "C/Python 기반 프로그래밍 기초 학습 및 알고리즘 문제 풀이 스터디에 참여하며 소프트웨어 개발 기초 역량 배양.",
        },
        {
          period: "2022.03 – 2022.06",
          category: "봉사",
          role: "봉사단원 (대전대학교 1학년)",
          institution: "대전대학교 HRC 봉사단",
          url: "https://www.dju.ac.kr/hrc/main.do",
          badges: ["봉사활동", "커뮤니티"],
          location: "대전",
          description:
            "지역 어르신 대상 스마트폰 기초 활용 및 필수 모바일 앱 실습 교육을 진행하며 디지털 격차 해소와 사용자 눈높이 커뮤니케이션 역량 체득.",
        },
      ],
    },
    projects: {
      sectionTitle: "04. Projects",
      items: [
        {
          period: "2026.08 – 2026.12",
          category: "연구",
          title: "Vision-UP (Video-to-Audio 생성 연구)",
          description:
            "Vision-UP 진로탐색학점제 2등 수상·장학금 수혜(팀 AIONE+ 팀장). 영상 속 물리적 단서(질량 추정) 검증을 통한 자동 음향 생성(PAVAS) 개선 연구 및 대규모 오디오-비디오 데이터 전처리 파이프라인 구축.",
          badges: ["Python", "PyTorch", "Computer Vision", "Audio"],
          githubUrl: "https://github.com/och7905/Vision-UP-Physics-Audio-Showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "기존 PAVAS는 VLM(Qwen2.5-VL)의 확률적 추측에 의존해 철구·스티로폼 오분류 같은 시각 착시에 취약하고, [m, v] 2개 변수 병목으로 재질·충돌 음향 정합성이 저하됨.",
            role: "팀 AIONE+(3명: 오창현 팀장·권관우·장준혁, 지도교수 전승현) 팀장으로 연구 방향 및 파이프라인 총괄.",
            decision: "대규모 VLM·MMAudio DiT 백본 재학습은 Out of Scope로 동결하고, 3D 기하 적분(SAM 2+CUT3R)·광학 밀도(MINC/ViT)·충실도(α) 수식 산출과 경량 FiLM/AdaLN 질량 물리 엔진 어댑터만 학습해 파라미터를 경량화함.",
            result: "2026.09~12(15주·총 108시간) 수행, 목표 달성률 100%, Vision-UP 진로탐색학점제 2등 수상 및 장학금(팀 40만 원) 수혜.",
            learning: "데이터 축소 10% 기준 검증이므로 전체 데이터셋 일반화 성능과 은닉 구조 충실도 기본값(0.5) 추정의 정밀화가 남은 한계임.",
          },
        },
        {
          period: "2026.12",
          category: "웹 · 서비스",
          title: "MyTimePyo",
          description:
            "대전대학교 시간표·학점·졸업자가진단·출석·공지·학식 올인원 캠퍼스 웹 앱. 엑셀·에브리타임 스크린샷 OCR 자동 인식, 55개+ 학과 졸업기준·캠퍼스맵 동선 경고, GitHub Actions 스냅샷·Vercel 프록시 이중 구조 적용.",
          badges: ["React", "TypeScript", "Tailwind CSS", "SheetJS", "Tesseract.js"],
          githubUrl: "https://github.com/och7905/MyTimePyo_showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "시간표·학점·졸업 기준·공지·학식 정보가 여러 교내 채널에 흩어져 있어 학생들이 매 학기 수작업으로 확인해야 하는 불편을 해결하고자 함.",
            role: "기획 및 프론트엔드·데이터 파싱(SheetJS/OCR)·스냅샷/프록시 수집 구조 전체 구현.",
            decision: "엑셀뿐 아니라 에브리타임 스크린샷까지 인식하도록 Tesseract.js OCR을 붙이고, 외부 공지·학식 수집 안정성을 위해 GitHub Actions 스냅샷과 Vercel 프록시 이중 구조를 채택함.",
            result: "55개+ 학과 졸업 기준 진단·캠퍼스맵 동선 경고 및 Vitest 3 단위 테스트(16개 파일·68개 테스트) 포함 웹 앱 쇼케이스 공개.",
            learning: "OCR 인식 오차 보정 UI와 학사 기준 변경 시 데이터 갱신 자동화 파이프라인이 장기 운영의 핵심 과제임.",
          },
        },
        {
          period: "2026.12",
          category: "AI · 백엔드",
          title: "gridguard-hvac",
          description:
            "공간 등급제·결정론적 하드 가드레일 기반 캠퍼스 HVAC 에너지 절감 시뮬레이터 및 관제 대시보드. 가정치 기준 -17.1% 절감 시뮬레이션, Shadow Mode·Kill Switch·승인 게이트 내장.",
          badges: ["Python", "FastAPI", "HTML/CSS/JS", "Mock MQTT", "Hard Guardrail"],
          githubUrl: "https://github.com/och7905/gridguard-hvac-showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "캠퍼스 냉난방(HVAC)을 단순 자동화할 경우 강의실·중요 공간의 쾌적성·안전이 훼손될 수 있어, 안전한 제어 정책 검증 환경이 필요했음.",
            role: "공간 등급 정책·하드 가드레일 로직, Mock MQTT 시뮬레이터, FastAPI 백엔드 및 관제 대시보드 구현.",
            decision: "AI 판단을 바로 설비에 적용하지 않고 결정론적 하드 가드레일, Shadow Mode, Kill Switch, 승인 게이트를 이중으로 두어 오동작을 구조적으로 차단함.",
            result: "가정치·Mock MQTT 기반 24시간(96슬롯) 시뮬레이션(106.34→88.14 kWh, -17.1%, TOU 요금 -18.0%, 피크 -3.2%, 온도 이탈 15분→0분) 및 unittest 41/41 통과.",
            learning: "현재 결과는 가정치·Mock MQTT 기반이므로, 실제 건물 센서 데이터와 계절별 부하 프로파일을 연동한 현장 검증이 필수 한계임.",
          },
        },
        {
          period: "2026.12",
          category: "알고리즘 · 웹",
          title: "edge-track-blackjack",
          description:
            "확률 연구·연습용 유한 덱 블랙잭 잔여 슈(A~K) 추적 및 정밀 DP 기반 기댓값(EV) 의사결정 시뮬레이터 오프라인 웹 앱. Hi-Lo 카운팅·인덱스 편차 탐지, 5개 액션 조건부 EV 비교 및 30만 핸드 몬테카를로 백테스트 검증 구현.",
          badges: ["Python", "FastAPI", "NumPy", "HTML/CSS/JS", "DP / Monte Carlo"],
          githubUrl: "https://github.com/och7905/edge-track-blackjack",
          githubLabel: "GitHub 보기",
          details: {
            why: "유한 덱 환경에서 카드 구성 변화에 따른 정확한 기댓값(EV)과 단순 카운팅 전략의 차이를 직접 계산·검증해 보고자 기획함.",
            role: "개인 프로젝트로 확률 계산 엔진(DP·몬테카를로), FastAPI 백엔드, 오프라인 웹 UI 설계·구현.",
            decision: "단순 경험 법칙 대신 잔여 슈(A~K) 상태를 추적하는 정밀 DP로 5개 액션의 조건부 EV를 비교하고, Hi-Lo 인덱스 편차 탐지와 30만 핸드 백테스트를 분리 검증함.",
            result: "오프라인 웹 시뮬레이터 구현(초기 슈 550개 조건부 DP 1회 평균 약 4.8ms) 및 30만 핸드 몬테카를로 백테스트 검증 완료.",
            learning: "상태 공간이 커질수록 연산 비용이 증가하므로, 캐싱·근사 전략 비교와 실행 시간 벤치마크를 함께 정리하면 기술 설득력이 더 높아짐.",
          },
        },
        {
          period: "2026.12",
          category: "AI · 도구",
          title: "github-logo-studio",
          description:
            "GitHub README용 픽셀·모던 로고 및 투명 배경 애니메이션 GIF89a 제작·검증 AI 에이전트 Skill & 레퍼런스 아카이브. 무의존성 인코더·전 프레임 검증기 내장 및 레퍼런스 13종 수록.",
          badges: ["Node.js", "PowerShell", "GIF89a", "SVG", "AI Skill"],
          githubUrl: "https://github.com/och7905/github-logo-studio",
          githubLabel: "GitHub 보기",
          details: {
            why: "GitHub README 배너를 만들 때마다 외부 라이브러리 설치·투명 배경 깨짐·프레임 잔상 문제가 반복되어 재사용 가능한 워크플로우가 필요했음.",
            role: "Skill 워크플로우 설계, 무의존성 GIF89a 인코더·전 프레임 검증기 구현, 레퍼런스 13종 아카이브 구축.",
            decision: "외부 이미지 패키지 의존성을 없앤 직접 인코더를 구성하고, 생성 후 모든 프레임을 자동 검증해 깨짐·오류를 사전에 걸러내도록 설계함.",
            result: "AI 에이전트 Skill 패키지 및 레퍼런스 13종 공개.",
            learning: "출력 결과를 눈으로만 확인하지 않고 프레임 단위 자동 검증을 끼워 넣은 방식이 생성형 워크플로우 품질을 안정화하는 데 효과적이었음.",
          },
        },
        {
          period: "2026.12",
          category: "AI · 도구",
          title: "code-mentor-guard",
          description:
            "AI 생성 코드의 단순 복붙을 막고, 구조·파일 연결관계 분석과 퀴즈·직접 수정 과제로 자기주도 학습을 유도하는 AI 코딩 멘토 스킬 쇼케이스.",
          badges: ["Python", "AI Coding Mentor", "Skill Guardrail"],
          githubUrl: "https://github.com/och7905/code-mentor-guard-showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "AI가 코드를 바로 짜줄수록 학습자가 구조·의존관계를 이해하지 못한 채 복붙에 그치는 문제가 커 이를 막고자 기획함.",
            role: "AI 코딩 멘토 스킬 워크플로우 설계 및 시연 쇼케이스 구성.",
            decision: "완성 코드만 출력하지 않고 구조·파일 연결관계 분석 → 이해 확인 퀴즈 → 사용자 직접 수정·diff 피드백 루프를 거치도록 가드레일을 강제함.",
            result: "code-mentor-guard 스킬 시연 쇼케이스 저장소 공개.",
            learning: "질문 빈도와 난이도를 과도하게 높이면 개발 흐름이 끊길 수 있어, 작업 단계별 개입 강도 조절이 UX 핵심임.",
          },
        },
        {
          period: "2026.12",
          category: "데스크톱 앱",
          title: "algo-pulse",
          description:
            "본인 SNS 계정 세션 기반 개인화 알고리즘 역분석 및 실시간 트렌드 탐지 데스크톱 앱. Zero-Trust 로컬 세션 격리·마스킹, 다중 채널 라우팅 및 .exe 배포 구현.",
          badges: ["Python", "CustomTkinter", "Agent-Reach", "Gemini API", "PyInstaller"],
          githubUrl: "https://github.com/och7905/algo-pulse-showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "SNS 추천 알고리즘이 어떤 주제를 띄우는지와 실시간 트렌드를 본인 계정 기준으로 안전하게 분석하고 싶었음.",
            role: "Python 데스크톱 앱(CustomTkinter), 로컬 세션 격리·마스킹, 채널 라우팅 및 PyInstaller 패키징 담당.",
            decision: "세션 정보 유출을 막기 위해 Zero-Trust 원칙으로 로컬 격리·마스킹을 적용하고, 비개발 환경에서도 실행되도록 .exe 단일 배포를 택함.",
            result: "7개 SNS 격리 로그인·30분 주기 자동 모니터링·Gemini 폴백 체인 3종(404/429 재시도) 지원 .exe 데스크톱 앱 쇼케이스 공개.",
            learning: "외부 플랫폼 UI·정책 변화에 민감한 수집 구조이므로, 수집 실패 감지 및 재시도·폴백 정책을 더 견고하게 다듬을 필요가 있음.",
          },
        },
        {
          period: "2026.12",
          category: "데스크톱 앱",
          title: "docu-pilot",
          description:
            "비전공자를 위한 AI 기반 Word(.docx)·PPT(.pptx) 문서 자동화 데스크톱 앱. 로컬 LLM(Ollama) 및 외부 API 하이브리드 구조와 스마트 표 양식 자동 채우기 구현.",
          badges: ["Python", "CustomTkinter", "Ollama", "Document Automation"],
          githubUrl: "https://github.com/och7905/docu-pilot-showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "반복적인 보고서·발표자료 작성에서 표 양식 입력과 초안 정리가 비전공자에게 큰 부담이 되어 자동화 도구를 제작함.",
            role: "CustomTkinter UI, 로컬/외부 LLM 하이브리드 연동, Word·PPT 표 양식 자동 채우기 구현.",
            decision: "민감 문서와 오프라인 환경을 고려해 Ollama 로컬 LLM을 지원하고, 고품질 생성이 필요할 때 외부 API로 전환하는 하이브리드 구조를 채택함.",
            result: "참고자료 6종(PDF·docx·pptx·txt·md·csv)·4단계 워크플로우 기반 문서 자동화 .exe(초기 로딩 약 3~5초) 쇼케이스 공개.",
            learning: "문서 템플릿 구조가 다양할수록 표 병합·서식 깨짐이 발생하기 쉬워, 양식 검증 규칙과 오류 안내 보강이 중요함.",
          },
        },
        {
          period: "2026.12",
          category: "데스크톱 앱",
          title: "privacy-guard-ai",
          description:
            "온디바이스 AI 및 컴퓨터 비전 기술을 활용하여 민감한 개인정보를 외부 서버 전송 없이 로컬에서 안전하게 탐지·비식별화하는 데스크톱 애플리케이션.",
          badges: ["Python", "Computer Vision", "On-Device AI"],
          githubUrl: "https://github.com/och7905/privacy-guard-ai-showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "공문·문서·SNS 사진·행사 사진의 개인정보와 초상권을 가릴 때 외부 서버에 원본을 업로드하는 것 자체가 보안 리스크였음.",
            role: "로컬 비식별화 파이프라인 설계 및 Windows 데스크톱 앱(PyInstaller) 구현.",
            decision: "외부 전송을 원천 차단하기 위해 온디바이스 AI 기반 로컬 처리 아키텍처를 선택해 문서·위치 단서·초상권을 로컬에서 탐지·마스킹함.",
            result: "서버 전송 없는 Windows 비식별화 앱 쇼케이스 공개 및 스모크 테스트(5종 시나리오·합성 2페이지 PDF·6종 확장 포맷) 동작 검증(정량 라벨링 평가 지표는 미측정).",
            learning: "자동 탐지의 오탐·미탐 가능성을 고려하면 최종 저장 전 사용자가 직접 영역을 보정·검수하는 단계가 필수적임.",
          },
        },
        {
          period: "2026.12",
          category: "AI · 연구",
          title: "AGV/OHT 멀티모달 예지보전 프로토타입",
          description:
            "산업용 무인운반차(AGV/OHT) 시계열 센서·열화상 멀티모달 설비 예지보전 프로토타입(데이터 111,870건, XGBoost Accuracy 94.91% · Macro F1 0.9392, CNN+MLP Danger Recall 98.77%).",
          badges: ["Python", "PyTorch", "Multimodal AI"],
          githubUrl: "https://github.com/och7905/agv-oht-multimodal-predictive-maintenance-showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "시계열 센서나 열화상 이미지 중 단일 모달리티만 볼 경우 설비 이상 징후를 조기에 포착하기 어려운 한계를 탐구하고자 함.",
            role: "시계열·열화상 멀티모달 결합 모델 프로토타입 및 데이터 처리 흐름 구현.",
            decision: "PyTorch·OpenCV 기반으로 두 모달리티 입력을 함께 활용하는 프로토타입 구조를 구성해 단일 입력 대비 확장 가능한 파이프라인으로 설계함.",
            result: "총 111,870건(결측률 0%) 검증 기준 XGBoost Accuracy 94.91% · Macro F1 0.9392(공식 벤치마크 대비 +20.25%p, 치명적 미탐 0건), 멀티모달 CNN+MLP(2,000건 평가) Danger Recall 98.77%(재학습 98.15%) 달성.",
            learning: "실제 공정 데이터 확보·클래스 불균형·오경보 비용(Precision/Recall 트레이드오프)까지 검증해야 현장 적용 가능성을 논할 수 있음.",
          },
        },
        {
          period: "2026.12",
          category: "오픈소스",
          title: "오픈소스 웹 포트폴리오 템플릿",
          description:
            "GDGoC 대전대학교 오픈 세션('Collect & Create: Agentic AI') 참가자 실습을 위해 제작·배포한 누구나 손쉽게 커스터마이징 가능한 웹 포트폴리오 템플릿.",
          badges: ["HTML/CSS/JS", "Open Source"],
          githubUrl: "https://github.com/och7905/portfolio-template",
          githubLabel: "GitHub 보기",
          details: {
            why: "GDGoC 오픈 세션 참가자들이 복잡한 프레임워크 설치 없이도 당일 안에 본인 포트폴리오를 완성·배포할 수 있는 출발점이 필요했음.",
            role: "템플릿 기획·구현 및 오픈소스 배포 담당.",
            decision: "빌드 도구 진입 장벽을 없애기 위해 순수 HTML/CSS/JS 정적 구조로 설계해 내용만 수정하면 GitHub Pages에 바로 배포되도록 함.",
            result: "교내 오픈 세션 실습 템플릿 활용 및 GitHub 오픈소스 공개.",
            learning: "입문자용 도구는 기능의 많고 적음보다 '처음 10분 안에 내 이름으로 띄울 수 있는 단순함'이 훨씬 중요함을 체감함.",
          },
        },
        {
          period: "2026.10.29 – 10.30",
          category: "대회 · 웹",
          title: "소상공인 AI 마케팅 콘텐츠 자동 생성 웹 프로토타입",
          description:
            "2026 DSC 공유대학(대전형) AI 실전 프로젝트 챌린지 우수상 수상작. 소상공인의 온라인 홍보·광고 문구 및 SNS 콘텐츠 제작을 자동화하는 생성형 AI 웹 서비스 구현.",
          badges: ["TypeScript", "Generative AI", "Web"],
          githubUrl: "https://github.com/och7905/Hacathon_AI-Project-showcase",
          githubLabel: "GitHub 보기",
          details: {
            why: "인력과 시간이 부족한 소상공인이 온라인 홍보 문구·SNS 콘텐츠를 꾸준히 제작하기 어렵다는 문제를 해결하고자 함.",
            role: "팀 M.T 머시닝(3명: 손정호·이수진·오창현)으로 생성형 AI 웹 프로토타입 구현 및 발표 수행.",
            decision: "짧은 해커톤 일정 안에 실제 데모 가능한 결과물을 만들기 위해 TypeScript 기반 웹 프로토타입과 프롬프트 엔지니어링 파이프라인에 집중함.",
            result: "2026 DSC 공유대학(대전형) AI 실전 프로젝트 챌린지 우수상 수상(제2026-006호). RSS 2.5초·Gemini 15초 타임아웃 및 4개 모델 폴백 체인, 15초 숏폼 촬영 콘티 생성 흐름 구현.",
            learning: "생성 결과의 톤 일관성과 업종별 사실 검증(할루시네이션 방지) 장치를 추가하면 실사용 완성도가 크게 올라갈 것임.",
          },
        },
        {
          period: "2026.10 – 현재",
          category: "웹 · 서비스",
          title: "다국어 개인 학술·개발 포트폴리오 웹사이트",
          description:
            "한국어·영어·일본어(KO/EN/JA) 지원, 다크/라이트 테마 전환, 인쇄용 표준 CV 출력 및 SEO·구조화된 데이터(JSON-LD)를 적용한 개인 아카이브 웹 애플리케이션.",
          badges: ["React", "TypeScript", "SEO"],
          githubUrl: "https://github.com/och7905/Personal_Website_Deployment",
          githubLabel: "GitHub 보기",
          details: {
            why: "취업 준비 전 학부 과정의 연구·프로젝트·수상 증빙을 한곳에서 관리하고, 외부 링크 이탈 없이 바로 검증할 수 있는 마스터 아카이브가 필요했음.",
            role: "설계·개발·배포·보안 설정(GitHub Actions, Supabase Realtime, Google Drive API 키 제한) 단독 수행.",
            decision: "Vite 단일 진입점 구조로 단순화하고, GitHub README·PDF·이미지·Drive 폴더를 창 안에서 여는 통합 뷰어 모달과 marked+DOMPurify 안전 렌더링, KO/JA/EN 및 A4 인쇄용 CV를 통합함.",
            result: "GitHub Pages 자동 배포 파이프라인 운영 중이며 실시간 방문자 집계 및 Drive API 썸네일 뷰어 연동 완료.",
            learning: "아카이브가 커질수록 단순 나열 대신 STAR+L 요약과 대표작 선별 전략이 함께 필요하다는 점을 확인해 선택형 회고 구조를 추가함.",
          },
        },
        {
          period: "2026.10",
          category: "웹 · 서비스",
          title: "AIONE LAB 공식 포털 & 지원 시스템",
          description:
            "대전대학교 컴퓨터공학과 AI 연구실(AIONE LAB) 공식 웹사이트 구축 및 실시간 글자 수 카운터·로컬 자동 저장·Formspree 연동·PDF 자동 생성 지원서 시스템 개발.",
          badges: ["HTML/CSS/JS", "Formspree", "html2pdf.js"],
          githubUrl: "https://github.com/DJU-AIONE/AIONE_LAB",
          githubLabel: "GitHub 보기",
          details: {
            why: "연구실 소개·모집 안내·지원서 접수가 분산되어 있어 지원자와 운영진 모두 관리 비용이 컸음.",
            role: "AIONE LAB 3기 랩장으로서 공식 웹사이트 및 신입 연구원 지원 포털 구축.",
            decision: "별도 유료 서버 없이 운영 가능하도록 GitHub Pages 정적 웹 기반으로 실시간 글자 수 카운터·로컬 자동 저장·PDF 생성 및 외부 폼/Apps Script 연동 구조를 적용함.",
            result: "연구실 공식 포털 배포 및 지원서 작성·관리 흐름 일원화.",
            learning: "서버리스 폼은 유지비가 들지 않는 대신 스팸 방지와 제출 누락 알림 검증 체계를 함께 점검해야 안정적임.",
          },
        },
        {
          period: "2026.10",
          category: "대회 · 창업",
          title: "패널가드 (Panel Guard)",
          description:
            "샌드위치 패널 내부 화재의 급속 확산 문제를 해결하기 위한 TBM(터널보링머신) 원리 응용 드릴링 진입형 화재 대응 로봇 시스템 기획·설계. ESP32·IMU 센서 기반 자세·궤적 제어 및 온도 감응형 튜브 소화기 삽입 솔루션을 제안하여 초중고대 연합 창업경진대회 대학부 최우수상 수상.",
          badges: ["TBM Drilling", "ESP32", "IMU Control", "ROS2 / micro-ROS", "Fire Safety"],
          inquiryLabel: "상세 자료 문의 (Confidential)",
          inquiryUrl: "mailto:och7905@naver.com?subject=%5B%EB%AC%B8%EC%9D%98%5D%20%ED%8C%A8%EB%84%90%EA%B0%80%EB%93%9C(Panel%20Guard)%20%EC%83%81%EC%84%B8%20%EC%9E%90%EB%A3%8C%20%EC%9A%94%EC%B2%AD",
          inquiryNote:
            "※ 창업 아이템 보안 및 지식재산권 보호를 위해 상세 기획서와 설계 자료는 비공개로 운영되며, 관련 문의는 연락처로 요청해 주시기 바랍니다.",
          details: {
            why: "샌드위치 패널 내부 화재는 외벽이 열을 가둬 초기 진압이 어렵고 급속 확산되는 안전 문제가 있음.",
            role: "기술 창업 비즈니스 모델 기획 및 시스템 설계·발표 평가 주도(세부 설계 자료 비공개).",
            decision: "TBM(터널보링머신) 원리를 응용한 드릴링 진입과 ESP32·IMU 기반 자세·궤적 제어, 온도 감응형 튜브 소화기 삽입을 결합한 시스템 구조를 제안함.",
            result: "2026학년도 초중고대 연합 창업경진대회 대학부 최우수상(대전대학교 총장상) 수상.",
            learning: "기획·설계 단계를 넘어 실물 내열·방수 성능, 천공 안정성, 소방 현장 규정 적합성에 대한 실증 검증이 후속 과제임.",
          },
        },
        {
          period: "2026.07",
          category: "AIoT",
          title: "스마트 학습 집중력 케어 AIoT 시스템",
          description:
            "Arduino UNO R4 WiFi와 oneM2M(Mobius) 표준 IoT 플랫폼을 연동해 학습자의 자세와 주변 환경 데이터를 실시간 수집·분석하는 AIoT 케어 서비스.",
          badges: ["C++", "Arduino", "oneM2M", "Python"],
          details: {
            why: "장시간 학습 시 자세 불균형과 주변 환경 변화를 사용자가 실시간으로 인지하기 어려워, 표준 IoT 플랫폼 기반 케어 서비스를 구상함.",
            role: "Arduino UNO R4 WiFi 센서 연동 및 oneM2M(Mobius) 데이터 수집·분석 흐름 구현.",
            decision: "기기별 독자 프로토콜 대신 oneM2M 표준 기반 오픈소스 Mobius 플랫폼을 사용해 센서 등록·리소스 트리 관리의 확장성을 확보함.",
            result: "실시간 자세·환경 데이터 수집 및 분석 AIoT 프로토타입 구현.",
            learning: "하드웨어 센서 노이즈 보정과 장시간 네트워크 재연결 처리를 강화해야 실사용 신뢰도를 높일 수 있음.",
          },
        },
      ],
    },
    publications: {
      sectionTitle: "05. Publications",
      items: [] as Array<{
        title: string;
        authors: string[];
        venue: string;
        year: string;
        links?: Array<{ label: string; url: string }>;
      }>,
    },
    honors: {
      sectionTitle: "06. Scholarships",
      items: [
        {
          year: "2026.12",
          category: "수상",
          title: "Vision-UP 진로탐색학점제 2등 수상 장학금",
          issuer: "대전대학교",
          description:
            "팀 AIONE+ 팀장으로서 영상 속 물리적 단서(질량 추정) 검증을 통한 자동 음향 생성(PAVAS) 개선 연구를 수행하여 2등 수상 및 장학금 수혜.",
        },
        {
          year: "2026.11",
          category: "해외 연수",
          title: "2027 UNLV 해외 연수 프로그램 선발 (SW·AI 융합 분야)",
          issuer: "대전대학교 SW중심대학사업단",
          description:
            "SW·AI 융합 역량 및 학업·프로젝트 성과를 인정받아 미국 네바다주립대학교(UNLV) 해외 연수 및 CES 2027 참관 장학생으로 선발.",
        },
        {
          year: "2026",
          category: "활동",
          title: "SW중심대학사업단 공식 서포터즈 장학금",
          issuer: "대전대학교 SW중심대학사업단",
          description:
            "소프트웨어 대외 홍보 기획 및 기술 콘텐츠 발간 우수 기여 선정 (연속 학기).",
        },
        {
          year: "2026",
          category: "활동",
          title: "학습 피어 튜터링 우수 장학금",
          issuer: "대전대학교",
          description: "기초 이산수학 수강 학부생 대상 우수 멘토링 성과 인정.",
        },
        {
          year: "2022 – 2026",
          category: "학과",
          title: "컴퓨터공학과 학과 경쟁력 강화 장학금 (다수 수혜)",
          issuer: "대전대학교 컴퓨터공학과",
          description:
            "전공 교과 성적 우수 및 적극적인 학과 학술 활동 참여로 지속 선발.",
        },
        {
          year: "2022 – 2026",
          category: "국가 · 성적",
          title: "국가장학금 및 교내 우수 성적 장학금",
          issuer: "한국장학재단 (KOSAF) / 대전대학교",
          description:
            "학기별 국가장학금 및 교내 기숙/우수 인재 장학금 (HRC, D-디딤돌 등) 수혜.",
        },
      ],
    },
    competitions: {
      sectionTitle: "07. Competitions",
      featured: null,
      items: [
        {
          year: "2026.12",
          category: "연구",
          title: "Vision-UP 진로탐색학점제",
          award: "2등",
          organizer: "대전대학교",
          description:
            "팀 AIONE+ 팀장으로서 영상 속 물리적 단서(질량 추정) 검증을 통한 자동 음향 생성(PAVAS) 개선 연구를 수행하여 2등 수상 및 장학금 수혜.",
          links: [
            {
              label: "GitHub 보기",
              url: "https://github.com/och7905/Vision-UP-Physics-Audio-Showcase",
              isExternal: true,
            },
            {
              label: "장학금 지급 내역 (PNG)",
              url: "/images/2026-12_vision-up-award-table.png",
              isExternal: true,
            },
          ],
          details: {
            why: "기존 PAVAS(VLM 추측 기반)의 시각 착시와 [m, v] 2개 변수 병목으로 재질·충돌 음향 정합성이 떨어지는 문제를 개선하고자 참여함.",
            role: "팀 AIONE+(3명: 오창현 팀장·권관우·장준혁) 팀장.",
            decision: "VLM·DiT 백본을 동결하고, 체적·유효 밀도·충실도 수식 산출 파이프라인 + 경량 어댑터(FiLM/AdaLN)만 학습해 파라미터 규모를 경량화함.",
            result: "15주(총 108시간) 수행, 목표 달성률 100%, 2등 수상 및 장학금(팀 40만 원) 수혜.",
            learning: "데이터 축소 10% 기준 실험이므로 전체 데이터셋 일반화 및 은닉 구조 추정(기본값 0.5) 정밀화가 추가 과제임.",
          },
        },
        {
          year: "2026.11",
          category: "AI 챌린지",
          title: "2026 DSC 공유대학(대전형) AI 실전 프로젝트 챌린지",
          award: "우수상",
          organizer: "DSC 공유대학(대전형) · 우송대학교 앵커사업단",
          description:
            "팀 M.T 머시닝 소속. 소상공인 온라인 홍보·광고 콘텐츠 제작 부담을 줄이는 생성형 AI 마케팅 콘텐츠 자동 생성 웹 프로토타입을 기획·개발하고 발표를 완수하여 우수상 수상.",
          links: [
            {
              label: "GitHub 보기",
              url: "https://github.com/och7905/Hacathon_AI-Project-showcase",
              isExternal: true,
            },
            {
              label: "공식 상장 사본 (PDF)",
              url: "/docs/2026-11_dsc-ai-challenge-excellence-cert.pdf",
              isExternal: true,
            },
            {
              label: "학과 수상 게시글",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555728&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "한국대학신문",
              url: "https://news.unn.net/news/articleView.html?idxno=601679",
              isExternal: true,
            },
          ],
          details: {
            why: "소상공인이 비용·시간 부족으로 온라인 홍보·SNS 광고 문구를 꾸준히 만들기 어려운 문제를 풀고자 함.",
            role: "팀 M.T 머시닝(3명: 손정호·이수진·오창현)으로 생성형 AI 웹 프로토타입 구현 및 발표.",
            decision: "1박 2일 일정 내 동작하는 서비스를 시연하기 위해 TypeScript 웹 UI와 생성형 AI 프롬프트 흐름을 핵심 기능 중심으로 압축 설계함.",
            result: "우수상 수상(우송대학교 ANCHOR사업단장상, 제2026-006호).",
            learning: "실서비스 단계에서는 업종별 사실 검증과 브랜드 톤 일관성 유지 로직을 보완할 필요가 있음.",
          },
        },
        {
          year: "2026.11",
          category: "창업",
          title: "2026학년도 초중고대 연합 창업경진대회 (대학부)",
          award: "최우수상 (대전대학교 총장상)",
          organizer: "대전대학교 앵커사업단 · SW중심대학사업단",
          description:
            "샌드위치 패널 내부 화재 대응 드릴링 로봇 시스템 '패널가드(Panel Guard)'의 기술 창업 비즈니스 모델 기획 및 시스템 설계·발표 평가를 주도하여 대학부 최우수상(총장상) 수상.",
          links: [
            {
              label: "학과 수상 게시글",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555721&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "뉴시스",
              url: "https://www.newsis.com/view/NISX20261127_0003886116",
              isExternal: true,
            },
          ],
          details: {
            why: "샌드위치 패널 내부 화재는 외벽이 열을 가둬 초기 진압이 어렵다는 현장 문제를 기술 창업 아이디어로 구체화함.",
            role: "기술 창업 비즈니스 모델 기획, 시스템 설계 및 발표 평가 주도(상세 자료 비공개).",
            decision: "TBM 원리 기반 드릴링 진입, ESP32·IMU 자세·궤적 제어, 온도 감응형 튜브 소화기 삽입을 결합한 대응 로봇 구조를 제안함.",
            result: "대학부 최우수상(대전대학교 총장상) 수상.",
            learning: "향후 실물 시제품 내열·안전성 검증과 소방 현장 도입 절차 검토가 핵심 과제임.",
          },
        },
        {
          year: "2026.10",
          category: "해커톤",
          title: "2026년 지역사회 문제해결 혁신적 소셜벤처 해커톤",
          award: "대상 · 1위 (대전권대학 산학협의체 회장상)",
          organizer: "대전권 대학연합 산학협력협의체 및 지자체 소셜벤처 지원기관",
          description:
            "팀 M.T 머시닝 소속. 대전 지역 소상공인 및 지역사회 과제를 해결하는 데이터·AI 기반 로컬 트렌드 분석 소셜벤처 솔루션의 시스템 아키텍처와 핵심 로직을 구현하여 전체 1위(대상) 수상.",
          media: [
            {
              src: "/images/2026-10_social-venture-hackathon-panel.jpg",
              caption: "대상 판넬 시상식",
              alt: "2026 소셜벤처 해커톤 대상 판넬 단독 시상식 사진",
            },
            {
              src: "/images/2026-10_social-venture-hackathon-group.jpg",
              caption: "2026 혁신적 소셜벤처 해커톤 현장",
              alt: "2026 혁신적 소셜벤처 해커톤 전체 참가자 단체 사진",
            },
          ],
          links: [
            {
              label: "학과 수상 게시글",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555184&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "한국대학신문",
              url: "https://news.unn.net/news/articleView.html?idxno=599809",
              isExternal: true,
            },
            {
              label: "네이버 뉴스 (뉴스1)",
              url: "https://n.news.naver.com/article/421/0009266197?sid=102",
              isExternal: true,
            },
            {
              label: "공식 상장 사본 (PDF)",
              url: "/docs/2026-10_social-venture-hackathon-grandprize-cert.pdf",
              isExternal: true,
            },
          ],
          details: {
            why: "대전 지역 소상공인과 지역사회가 직면한 문제를 감이 아닌 데이터·AI 기반 분석으로 접근하고자 참여함.",
            role: "팀 M.T 머시닝(4명: 손정호·유정훈·오창현·이수진)에서 시스템 아키텍처 및 핵심 로직 구현 담당.",
            decision: "로컬 트렌드 데이터를 수집·분석해 실행 가능한 인사이트로 이어지는 흐름을 중심으로 아키텍처를 단순화해 해커톤 내 완성도를 확보함.",
            result: "전체 1위 대상 수상(대전권대학 산학협의체 회장상, 대산협 제2026-012호).",
            learning: "단기 프로토타입 이후 실제 지역 상권 데이터 연계 및 사용자 검증 지표까지 확보하면 사업화 설득력이 높아질 것임.",
          },
        },
        {
          year: "2025 – 2026",
          category: "IoT · AI",
          title: "COSS 지능 IoT 해커톤 (1·2회) · CO-SHOW · KETI Mobius 챌린지",
          award: "참가",
          organizer: "IoT 혁신융합대학사업단 (COSS) · 한국전자기술연구원 (KETI) / IoT 포럼",
          description:
            "MCU·엣지 센서 노드와 oneM2M(Mobius) 표준 IoT 플랫폼을 연동한 AI·IoT 융합 서비스 개발 및 해커톤·챌린지 참가.",
        },
      ],
    },
    skills: {
      sectionTitle: "08. Technical Skills",
      groups: [
        {
          category: "언어 (Languages)",
          items: ["Python", "TypeScript", "JavaScript", "SQL (Basic)", "C / C++ (Basic · Arduino)"],
        },
        {
          category: "웹 · 프론트엔드 (Frontend / Web)",
          items: ["React", "Tailwind CSS", "HTML / CSS"],
        },
        {
          category: "백엔드 & 인프라 (Backend & Infra)",
          items: ["FastAPI", "Docker", "Linux / Ubuntu", "GitHub Actions", "Google Apps Script"],
        },
        {
          category: "AI & 데이터 (AI & Data)",
          items: ["PyTorch (Basic)", "OpenCV", "Pandas", "NumPy"],
        },
        {
          category: "도구 (Tools)",
          items: ["Git / GitHub", "VS Code"],
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 日本語 (Japanese)
  // --------------------------------------------------------------------------
  ja: {
    personal: {
      name: "オ・チャンヒョン",
      nameSub: "Changhyeon Oh (오창현)",
      title: "学部研究員 / AI & バックエンド開発者",
      department: "コンピュータ工学科",
      affiliation: "大田（テジョン）大学校",
      lab: "AIONE 研究室 (AIONE Lab)",
      location: "大韓民国 大田",
      email: "och7905@naver.com",
      profileImage: "./profile.jpg",
      cvUrl: "#",
    },
    ui: {
      navTitle: "NAVIGATION",
      cvButton: "CV",
      lightMode: "ライトモード",
      darkMode: "ダークモード",
      organizerLabel: "主催:",
      awardLabel: "成果:",
      emptyPub: "現在準備中の論文および研究成果が更新される予定です。",
      copyright: `© ${new Date().getFullYear()} Changhyeon Oh. All rights reserved.`,
      footerNote: "アカデミック・ミニマルデザイン",
      archiveNotice:
        "📌 本ページは、就職活動前の学部課程で探究・経験したすべての学習・研究・プロジェクトの過程を記録したマスターアーカイブです。",
    },
    navigation: [
      { id: "about", label: "紹介" },
      { id: "education", label: "学歴" },
      { id: "experience", label: "経歴" },
      { id: "projects", label: "プロジェクト" },
      { id: "publications", label: "論文" },
      { id: "honors", label: "奨学金" },
      { id: "competitions", label: "コンペティション" },
      { id: "skills", label: "スキル" },
    ],
    about: {
      sectionTitle: "01. About Me",
      introParagraphs: [
        "モデルの可能性を実際のサービス価値へとつなぐ、大田大学校コンピュータ工学科の学部生 オ・チャンヒョンです。AIモデリングからFastAPIベースのバックエンドAPI構築、Webサービス配信・運用までの一貫開発を志向しています。",
        "現在、AIONE研究室にて第3期学生リーダーおよび学部研究員として、マルチモーダル生成モデルやデータ前処理パイプラインの研究・開発に取り組んでいます。CS基礎を土台に、検証可能なコードと安定したシステムを築くエンジニアを目指しています。",
      ],
      highlights: [
        { keyword: "AIONE研究室", url: "https://sites.google.com/view/aionelab/education?authuser=0" },
        { keyword: "FastAPIベースのバックエンドAPI" },
        { keyword: "マルチモーダル生成モデル" },
      ],
      hobbyNote:
        "研究やコーディング以外の時間には、体力を維持するためのウェイトトレーニングや League of Legends を楽しんでいます。",
    },
    education: {
      sectionTitle: "02. Education",
      items: [
        {
          period: "2022 – 2028.02",
          degree: "コンピュータ工学科 学士課程 (B.Eng.)",
          institution: "大田大学校",
          location: "大田、韓国",
          url: "https://www.dju.ac.kr",
          description: "2028年2月卒業予定・兵役済・バックエンドおよびAIエンジニアリング専攻",
        },
      ],
    },
    experience: {
      sectionTitle: "03. Experience",
      items: [
        {
          period: "2026.03 – 2026.12",
          category: "コミュニティ・登壇",
          role: "オープンセッション企画・登壇者 & メンバー (日迎 7期)",
          institution: "GDGoC 大田大学校（日迎 7期）",
          badges: ["GDGoC", "オープンセッション登壇", "Agentic AI"],
          location: "大田、韓国",
          description:
            "開発者勉強会および協業プロジェクトに参加。'Collect & Create (C&C): Agentic AI' 学内オープンセッション（2026.12）を自ら企画・広報し、Webポートフォリオ制作・デプロイおよびAI自動化ハンズオン講義の講師として登壇。",
          details: {
            why: "初学者・非エンジニアでもAIツールを使ってWebポートフォリオを制作・公開できる実践機会が不足していたため企画。",
            role: "GDGoC大田大学校7期メンバーとして、オープンセッションの企画・広報およびハンズオン講師を担当。",
            decision: "理論解説にとどめず、参加者がそのまま使えるオープンソースのポートフォリオテンプレート(portfolio-template)を事前制作して参入障壁を下げた。",
            result: "学内オープンセッションを運営し、GitHubでテンプレートをオープンソース公開。",
            learning: "環境差による進行遅延を減らすには、テンプレート構成と事前デプロイ確認手順をさらに簡素化する必要がある。",
          },
        },
        {
          period: "2026.11",
          category: "教育修了",
          role: "国家公認 AICE Associate ブレンディッド教育課程 修了",
          institution: "大田大学校アンカー事業団",
          location: "大田、韓国",
          badges: ["AICE Associate", "データ分析・ML", "AIモデリング"],
          description:
            "オンラインVODおよびオフライン集中特講（計25.5時間）を通じてPythonベースのデータ前処理、可視化、機械学習・深層学習モデリングの実践力を習得し、特別試験受験および課程を修了。",
        },
        {
          period: "2026.06.29 – 07.03",
          category: "教育修了",
          role: "第5回 CO-Week Academy 先端分野教育課程 修了",
          institution: "韓国研究財団(NRF) & COSS 事業団協議会",
          certNo: "第 2026-2795号",
          location: "大韓民国",
          badges: ["Amazon Bedrock RAG", "LLM セキュリティ", "AI-IoT", "欠損データ分析"],
          docLink: {
            label: "公式修了証（PDF）",
            url: "/docs/2026-06_coss-coweek-academy-cert.pdf",
          },
          description:
            "教育部および韓国研究財団が主催する先端分野革新融合大学(COSS)集中教育課程を修了（計15講座 / 計1,350分、22.5時間受講完了）。AI、ビッグデータ、セキュリティ、次世代ネットワーク等の新技術トラック全般を学習し、最新のAIおよびシステムインフラ実務能力を強化。",
        },
        {
          period: "2026.03 – 2026.07",
          category: "チュータリング",
          role: "専攻 Level-Up チュータリング チューター（離散数学）",
          institution: "大田大学校 教授学習開発院（CTL）",
          badges: ["専攻メンター", "離散数学"],
          location: "大田、韓国",
          url: "https://www.dju.ac.kr/einnovation/main.do",
          description:
            "基礎離散数学の公式8週間ピアチュータリングプログラムを運営、論理証明および離散構造に関する学部生のメンタリング指導。",
          details: {
            why: "論理証明や離散構造につまずきやすい学部生を支援すると同時に、自身のCS基礎を固め直すため応募。",
            role: "教授学習開発院の公式8週間プログラムで離散数学ピアチューターを担当。",
            decision: "解答を先に示すのではなく、定義と証明の流れを段階的に噛み砕いて質問・復習中心で運営した。",
            result: "8週間プログラムを完走し、ピアチュータリング優秀奨学金を受給。",
            learning: "他者に説明することで自分の理解の抜けが最も早く見えると実感。図解資料を増やせばさらに効率的になる。",
          },
        },
        {
          period: "2026.03 – 2026.12",
          category: "サポーターズ",
          role: "SW中心大学事業団 公式学生サポーターズ (2期)",
          docLinks: [
            {
              label: "サポーターズ任命状（PDF）",
              url: "/docs/2026-03_sw-supporters-appointment.pdf",
            },
            {
              label: "活動資料・制作コンテンツ（Google Drive）",
              url: "https://drive.google.com/drive/folders/1lqPZsqlagNdbnluNHwHQs9nutEnVu3Ri?usp=drive_link",
            },
          ],
          institution: "大田大学校 SW中心大学事業団",
          badges: ["SW広報", "コンテンツ企画"],
          location: "大田、韓国",
          url: "https://www.dju.ac.kr/sw/main.do",
          description:
            "学部SW成果の広報カードニュースおよび技術ブログ制作、学術交流イベントの企画・運営。",
          details: {
            why: "学内SW・AI事業団のプログラムや成果が学生に十分に届かないギャップを縮めるため活動。",
            role: "公式第2期サポーターズとしてカードニュース・技術ブログ制作および学術交流イベントを支援。",
            decision: "TOPCIT・マイクロディグリー・CES・AI/SW教育などのテーマをカードニュースで構造化し、Google Driveに整理して共有。",
            result: "任期(2026.03~12)を遂行し、連続学期でサポーターズ奨学金を受給。",
            learning: "制作物の保管だけでなく、閲覧数や参加率などの定量指標も併せて記録すると広報効果をより客観的に改善できる。",
          },
        },
        {
          period: "2026.03 – 現在",
          category: "スタディ",
          role: "スタディメンバー (1期)",
          institution: "共同 (1期) — CS専攻コア & 職務スタディ",
          badges: ["CS基礎スタディ", "データ資格"],
          location: "大田、韓国",
          description:
            "コンピュータ工学専攻コア科目（データ構造、アルゴリズム、データベース等）の復習およびデータ分析資格取得のための定期技術勉強会を実施。",
        },
        {
          period: "2026",
          category: "学会",
          role: "学生会員",
          institution: "韓国通信学会 (KICS)",
          badges: ["学会活動", "AI・通信"],
          location: "大韓民国",
          description:
            "AI、次世代ネットワークおよび知能型通信融合分野における最新学術動向の調査および研究交流活動に参加。",
        },
        {
          period: "2025.04 – 現在",
          category: "研究室",
          role: "第3期 学生リーダー & 学部研究員",
          institution: "AIONE 研究室 (AIONE Lab) — 大田大学校 コンピュータ工学科",
          badges: ["AIONE Lab", "学生リーダー", "マルチモーダルAI"],
          location: "大田、韓国",
          url: "https://sites.google.com/view/aionelab/education?authuser=0",
          description:
            "2025年4月に第3期学部研究員として入室し、マルチモーダル生成モデルおよびデータ前処理パイプラインを研究。2026年3月からは第3期学生リーダーとして研究室の運営および新入研究員のメンタリングを統括。",
          details: {
            why: "授業外でマルチモーダルAI研究とデータパイプライン構築を経験し、研究室の運営・募集基盤を整えるため活動。",
            role: "2025.04に学部研究員として入室し、2026.03から第3期学生リーダーとして運営・メンタリング・公式ポータル構築を担当。",
            decision: "研究(Video-to-Audio)と並行して公式Webサイトと応募システムを構築し、新入研究員のオンボーディング効率を改善。",
            result: "Vision-UP研究（2位受賞）を牽引し、AIONE LAB公式ポータルおよび応募システムを公開。",
            learning: "研究と運営を両立するほど、初期段階での文書化とタスク整理がチーム全体の速度を左右する。",
          },
        },
        {
          period: "2023.02 – 2024.08",
          category: "兵役",
          role: "兵長 満期除隊（兵 第1291期）",
          institution: "大韓民国海兵隊 (ROKMC)",
          url: "https://www.rokmc.mil.kr:10005/index.do",
          badges: ["兵長 満期除隊", "責任感・協業"],
          location: "大韓民国",
          description:
            "無線通信網の運用任務を遂行し、遊撃訓練助教として活動しながら、強い責任感、危機対応能力、チーム統率リーダーシップを培いました。",
        },
        {
          period: "2022.03 – 2022.12",
          category: "サークル",
          role: "プログラミングサークル部員（大田大学校 1年次）",
          institution: "ジョイスティック (Joystick)",
          badges: ["プログラミング基礎", "アルゴリズム"],
          location: "大田、韓国",
          description:
            "C/Pythonベースのプログラミング基礎学習およびアルゴリズム問題演習勉強会に参加し、ソフトウェア開発の基礎力を養成。",
        },
        {
          period: "2022.03 – 2022.06",
          category: "ボランティア",
          role: "ボランティア団員（大田大学校 1年次）",
          institution: "大田大学校 HRCボランティア団",
          url: "https://www.dju.ac.kr/hrc/main.do",
          badges: ["ボランティア", "コミュニティ"],
          location: "大田、韓国",
          description:
            "地域高齢者向けのスマートフォン基礎活用および必須モバイルアプリ実践教育を実施。デジタル情報格差の緩和と利用者目線のコミュニケーション能力を習得。",
        },
      ],
    },
    projects: {
      sectionTitle: "04. Projects",
      items: [
        {
          period: "2026.08 – 2026.12",
          category: "研究",
          title: "Vision-UP (Video-to-Audio 生成研究)",
          description:
            "Vision-UP 進路探索単位制 2位受賞・奨学金受給（チーム AIONE+ リーダー）。映像内の物理的手がかり（質量推定）検証を通じた自動音響生成（PAVAS）改善研究および大規模オーディオ・ビデオデータ前処理パイプラインの構築。",
          badges: ["Python", "PyTorch", "Computer Vision", "Audio"],
          githubUrl: "https://github.com/och7905/Vision-UP-Physics-Audio-Showcase",
          githubLabel: "GitHub",
          details: {
            why: "既存PAVASはVLM(Qwen2.5-VL)の推測依存で視覚錯視に弱く、[m, v]の2変数ボトルネックにより材質・衝突音の整合性が低下していた。",
            role: "チームAIONE+（3名：オ・チャンヒョン（リーダー）、クォン・グァヌ、チャン・ジュンヒョク、指導教員：チョン・スンヒョン）のリーダーとして研究とパイプラインを統括。",
            decision: "大規模バックボーン再学習をOut of Scopeとして凍結し、3D幾何積分(SAM 2+CUT3R)・光学密度(MINC/ViT)・充填度(α)の数式算出と軽量FiLM/AdaLNアダプターのみを学習した。",
            result: "15週間（計108時間）遂行・目標達成率100%、2位受賞および奨学金（チーム40万ウォン）を受給。",
            learning: "データ縮小10%での検証のため、全体データでの汎化性能と隠蔽構造の充填度初期値(0.5)の精緻化が課題。",
          },
        },
        {
          period: "2026.12",
          category: "Web・サービス",
          title: "MyTimePyo",
          description:
            "大田大学校の時間割・単位・卒業自己診断・出席・お知らせ・学食を統合したオールインワン・キャンパスWebアプリ。Excel/EverytimeスクショOCR自動認識、55学科以上の卒業要件・キャンパスマップ動線警告、GitHub ActionsスナップショットとVercelプロキシの二重構成を採用。",
          badges: ["React", "TypeScript", "Tailwind CSS", "SheetJS", "Tesseract.js"],
          githubUrl: "https://github.com/och7905/MyTimePyo_showcase",
          githubLabel: "GitHub",
          details: {
            why: "時間割・単位・卒業要件・お知らせ・学食情報が複数サービスに分散しており、毎学期の手作業確認が負担だった。",
            role: "企画からフロントエンド、SheetJS/OCRパース、スナップショット/プロキシ収集構成まで一貫実装。",
            decision: "Excelだけでなくスクショにも対応するTesseract.js OCRを導入し、データ取得の安定性のためGitHub ActionsスナップショットとVercelプロキシを併用。",
            result: "55学科以上の卒業診断・キャンパス動線警告に加え、Vitest 3単体テスト（16ファイル・68テスト）を備えた統合キャンパスWebアプリを公開。",
            learning: "OCR誤認識の補正UIと、履修要件変更時のデータ更新自動化が長期運用の鍵。",
          },
        },
        {
          period: "2026.12",
          category: "AI・バックエンド",
          title: "gridguard-hvac",
          description:
            "空間等級制・決定論的ハードガードレールに基づくキャンパスHVAC省エネルギーシミュレーターおよび管制ダッシュボード。仮定値ベースで-17.1%削減シミュレーション、Shadow Mode・Kill Switch・承認ゲートを内蔵。",
          badges: ["Python", "FastAPI", "HTML/CSS/JS", "Mock MQTT", "Hard Guardrail"],
          githubUrl: "https://github.com/och7905/gridguard-hvac-showcase",
          githubLabel: "GitHub",
          details: {
            why: "キャンパス空調(HVAC)を無制限に自動制御すると快適性・安全性を損なう恐れがあり、安全な検証基盤が必要だった。",
            role: "空間等級ポリシー・ハードガードレール、Mock MQTTシミュレーター、FastAPIおよび管制UIを実装。",
            decision: "AI判定を直接反映せず、決定論的ハードガードレール・Shadow Mode・Kill Switch・承認ゲートで誤動作を構造的に遮断した。",
            result: "仮定値・Mock MQTTベースの24時間（96スロット）シミュレーション（106.34→88.14 kWh, -17.1%, TOU料金 -18.0%, ピーク -3.2%, 温度逸脱 15分→0分）およびunittest 41/41通過。",
            learning: "現状は仮定値・Mock MQTTベースであり、実建物センサーと季節別負荷データによる検証が必須の残課題。",
          },
        },
        {
          period: "2026.12",
          category: "アルゴリズム・Web",
          title: "edge-track-blackjack",
          description:
            "確率研究・練習用の有限デッキ・ブラックジャック残余シュー(A~K)追跡および精密DPベースの期待値(EV)意思決定シミュレーター（オフラインWebアプリ）。Hi-Loカウンティング・インデックス偏差検出、5アクションの条件付きEV比較、30万ハンドのモンテカルロバックテスト検証を実装。",
          badges: ["Python", "FastAPI", "NumPy", "HTML/CSS/JS", "DP / Monte Carlo"],
          githubUrl: "https://github.com/och7905/edge-track-blackjack",
          githubLabel: "GitHub",
          details: {
            why: "有限デッキ環境でカード構成の変化に伴う正確な期待値(EV)と単純なカウンティング戦略の差を定量検証するため開発。",
            role: "個人開発としてDP/モンテカルロ計算エンジン、FastAPIバックエンド、オフラインWeb UIを設計・実装。",
            decision: "経験則ではなく残余シュー(A~K)を追跡する精密DPで5アクションの条件付きEVを比較し、30万ハンドのバックテストで裏付けた。",
            result: "オフラインWebシミュレーター（初期シュー550組の条件付きDP 1回平均約4.8ms）および30万ハンドのモンテカルロバックテスト検証を完了。",
            learning: "状態空間拡大に伴う計算コストを抑えるキャッシュ・近似比較と処理時間ベンチマークの追加が今後の課題。",
          },
        },
        {
          period: "2026.12",
          category: "AI・ツール",
          title: "github-logo-studio",
          description:
            "GitHub README用のピクセル・モダンロゴおよび透過背景アニメーションGIF89aの制作・検証AIエージェントSkill & リファレンスアーカイブ。ゼロ依存エンコーダー・全フレーム検証器を内蔵し、リファレンス13種を収録。",
          badges: ["Node.js", "PowerShell", "GIF89a", "SVG", "AI Skill"],
          githubUrl: "https://github.com/och7905/github-logo-studio",
          githubLabel: "GitHub",
          details: {
            why: "READMEバナー制作のたびに依存パッケージ導入や透過崩れ・残像が発生し、再利用可能なワークフローが必要だった。",
            role: "Skill設計、ゼロ依存GIF89aエンコーダーおよび全フレーム検証器実装、リファレンス13種整備。",
            decision: "外部画像ライブラリに頼らないエンコーダーを採用し、生成後に全フレームを自動検証して崩れを事前検出する構成にした。",
            result: "AIエージェントSkillおよびリファレンス13種をGitHubで公開。",
            learning: "目視だけでなくフレーム単位の自動検証を組み込むことで、生成系ワークフローの品質が安定した。",
          },
        },
        {
          period: "2026.12",
          category: "AI・ツール",
          title: "code-mentor-guard",
          description:
            "AI生成コードの単純なコピペを防ぎ、構造・依存関係の分析とクイズ・直接修正課題によって自己主導学習を促すAIコーディングメンタースキルのショーケース。",
          badges: ["Python", "AI Coding Mentor", "Skill Guardrail"],
          githubUrl: "https://github.com/och7905/code-mentor-guard-showcase",
          githubLabel: "GitHub",
          details: {
            why: "AIがコードを即座に出力することで、構造や依存関係を理解しないままコピーして終わる学習課題に対処するため企画。",
            role: "AIコーディングメンターSkillの制御フロー設計およびショーケース構築。",
            decision: "コード出力前に構造・依存関係分析→理解確認クイズ→手動修正・diffフィードバックのループを強制するガードレールを設計。",
            result: "code-mentor-guardスキルの実演ショーケースを公開。",
            learning: "介入が強すぎると開発テンポを損ねるため、作業段階に応じた難易度・頻度調整がUXの要。",
          },
        },
        {
          period: "2026.12",
          category: "デスクトップアプリ",
          title: "algo-pulse",
          description:
            "本人SNSアカウントのセッションに基づくパーソナライズアルゴリズム逆解析およびリアルタイムトレンド検出デスクトップアプリ。Zero-Trustローカルセッション隔離・マスキング、マルチチャネルルーティングおよび.exe配布を実装。",
          badges: ["Python", "CustomTkinter", "Agent-Reach", "Gemini API", "PyInstaller"],
          githubUrl: "https://github.com/och7905/algo-pulse-showcase",
          githubLabel: "GitHub",
          details: {
            why: "SNSのおすすめ傾向とリアルタイムトレンドを、自分のアカウント基準で安全に分析したかった。",
            role: "CustomTkinterデスクトップUI、ローカルセッション隔離・マスキング、通知ルーティング、.exeパッケージングを担当。",
            decision: "認証情報流出を防ぐためZero-Trustローカル隔離・マスキングを適用し、配布容易性を考えPyInstallerで単一実行ファイル化。",
            result: "7 SNS隔離ログイン・30分周期モニタリング・Geminiフォールバック3種(404/429再試行)対応の.exeアプリを公開。",
            learning: "外部プラットフォームのUI・仕様変更に影響されやすいため、取得失敗検知やフォールバック設計の強化が必要。",
          },
        },
        {
          period: "2026.12",
          category: "デスクトップアプリ",
          title: "docu-pilot",
          description:
            "非エンジニア向けのAIベースWord(.docx)・PPT(.pptx)文書自動化デスクトップアプリ。ローカルLLM(Ollama)と外部APIのハイブリッド構成およびスマート表テンプレート自動入力を実装。",
          badges: ["Python", "CustomTkinter", "Ollama", "Document Automation"],
          githubUrl: "https://github.com/och7905/docu-pilot-showcase",
          githubLabel: "GitHub",
          details: {
            why: "報告書や資料作成時の表入力・下書き整理が非エンジニアにとって大きな負担になっていたため開発。",
            role: "CustomTkinter UI、ローカル/外部LLMハイブリッド連携、Word・PPT表テンプレート自動入力を実装。",
            decision: "機密文書やオフライン環境にも配慮し、OllamaローカルLLMと外部APIを切り替えられる構成を採用。",
            result: "参考資料6種(PDF・docx・pptx・txt・md・csv)・4段階ワークフローの文書自動化.exe（初回起動約3〜5秒）ショーケースを公開。",
            learning: "複雑な結合セルや書式崩れが起きやすいため、テンプレート検証ルールとエラー案内の充実が課題。",
          },
        },
        {
          period: "2026.12",
          category: "デスクトップアプリ",
          title: "privacy-guard-ai",
          description:
            "オンデバイスAIおよびコンピュータビジョン技術を活用し、機密個人情報を外部サーバーへ送信せずローカル環境で安全に検出・非識別化するデスクトップアプリケーション。",
          badges: ["Python", "Computer Vision", "On-Device AI"],
          githubUrl: "https://github.com/och7905/privacy-guard-ai-showcase",
          githubLabel: "GitHub",
          details: {
            why: "公文書やSNS・イベント写真の個人情報・肖像権を処理する際、原本を外部サーバーへ送ること自体がリスクだった。",
            role: "ローカル非識別化パイプライン設計およびWindowsデスクトップアプリ(PyInstaller)実装。",
            decision: "外部送信を遮断するためオンデバイスAI処理を採用し、文書・位置の手がかり・顔をローカルで検出・マスキング。",
            result: "サーバー送信不要のWindows非識別化アプリを公開し、スモークテスト（5シナリオ・合成2ページPDF・6拡張形式）を確認（ラベル付き定量精度指標は未測定）。",
            learning: "誤検出・見逃しの可能性を踏まえ、保存前にユーザーが手動で範囲補正できる検収工程が重要。",
          },
        },
        {
          period: "2026.12",
          category: "AI・研究",
          title: "AGV/OHT マルチモーダル予知保全プロトタイプ",
          description:
            "産業用無人搬送車(AGV/OHT)の時系列センサー・熱画像マルチモーダル予知保全プロトタイプ（データ111,870件、XGBoost Accuracy 94.91%・Macro F1 0.9392、CNN+MLP Danger Recall 98.77%）。",
          badges: ["Python", "PyTorch", "Multimodal AI"],
          githubUrl: "https://github.com/och7905/agv-oht-multimodal-predictive-maintenance-showcase",
          githubLabel: "GitHub",
          details: {
            why: "時系列センサーや熱画像単体では設備異常の早期兆候を見落としやすい課題を探究するため着手。",
            role: "時系列・熱画像のマルチモーダル結合プロトタイプおよびデータ処理フローを実装。",
            decision: "PyTorch・OpenCVベースで両モダリティを統合し、単一入力から拡張しやすいパイプラインとして設計。",
            result: "計111,870件（欠損率0%）でXGBoost Accuracy 94.91%・Macro F1 0.9392（公式比+20.25%p、致命的見逃し0件）、CNN+MLP（2,000件評価）Danger Recall 98.77%（再学習98.15%）を達成。",
            learning: "現場データ確保やクラス不均衡、誤報コスト(Precision/Recallバランス)の検証が実運用に向けた課題。",
          },
        },
        {
          period: "2026.12",
          category: "OSS",
          title: "オープンソース Webポートフォリオテンプレート",
          description:
            "GDGoC大田大学校オープンセッション('Collect & Create: Agentic AI')参加者のハンズオン演習向けに制作・公開した、誰でも容易にカスタマイズ可能なWebポートフォリオテンプレート。",
          badges: ["HTML/CSS/JS", "Open Source"],
          githubUrl: "https://github.com/och7905/portfolio-template",
          githubLabel: "GitHub",
          details: {
            why: "オープンセッション参加者が複雑な環境構築なしで当日中に自分のポートフォリオを公開できる出発点が必要だった。",
            role: "テンプレート設計・実装およびオープンソース公開。",
            decision: "ビルドツールの障壁をなくすため素のHTML/CSS/JS静的構成にし、内容差し替えのみでGitHub Pagesへ公開可能にした。",
            result: "学内オープンセッション教材として活用し、GitHubで公開。",
            learning: "初学者向けツールでは機能の多さよりも、最初の10分で公開できるシンプルさが重要だと実感。",
          },
        },
        {
          period: "2026.10.29 – 10.30",
          category: "大会・Web",
          title: "小規模事業者向け AI マーケティングコンテンツ自動生成 Webプロトタイプ",
          description:
            "2026 DSC共有大学（大田型）AI実践プロジェクトチャレンジ優秀賞受賞作。小規模事業者のオンライン広報・広告文およびSNSコンテンツ制作を自動化する生成AI Webサービスを実装。",
          badges: ["TypeScript", "Generative AI", "Web"],
          githubUrl: "https://github.com/och7905/Hacathon_AI-Project-showcase",
          githubLabel: "GitHub",
          details: {
            why: "人手や時間に余裕がない小規模事業者がオンライン広報やSNS文面を継続作成しづらい課題を解決するため開発。",
            role: "チームM.T 머시닝（3名：ソン・ジョンホ、イ・スジン、オ・チャンヒョン）で生成AI Webプロトタイプ実装と発表を担当。",
            decision: "短期間のハッカソン内で動くデモを作るため、TypeScript Web UIとプロンプト設計に注力した。",
            result: "2026 DSC共有大学AI実践プロジェクトチャレンジ優秀賞受賞（第2026-006号）。RSS 2.5秒・Gemini 15秒タイムアウト、4モデルフォールバック、15秒ショート動画絵コンテ生成を実装。",
            learning: "生成文のトーン一貫性や業種別の事実確認（ハルシネーション抑止）を追加すると実用性がさらに高まる。",
          },
        },
        {
          period: "2026.10 – 現在",
          category: "Web・サービス",
          title: "多言語対応 個人学術・開発ポートフォリオ Webサイト",
          description:
            "韓国語・英語・日本語(KO/EN/JA)対応、ダーク/ライトテーマ切替、印刷用標準CV出力およびSEO・構造化データ(JSON-LD)を実装した個人アーカイブWebアプリケーション。",
          badges: ["React", "TypeScript", "SEO"],
          githubUrl: "https://github.com/och7905/Personal_Website_Deployment",
          githubLabel: "GitHub",
          details: {
            why: "学部時代の研究・開発・受賞証憑を一元管理し、ページ遷移なしで確認できるマスターアーカイブが必要だった。",
            role: "設計・開発・GitHub Actions自動配布・Supabase Realtime/Google Drive APIキー制限を単独実装。",
            decision: "Vite単一エントリー構成へ簡素化し、README・PDF・画像・Driveフォルダをモーダル内で開く統合ビューアとSTAR+L振り返り構造を実装。",
            result: "GitHub Pagesで自動運用中、リアルタイム訪問者計測およびDrive画像サムネイルビューアを統合。",
            learning: "項目が増えるほど単なる羅列ではなくSTAR+L要約と代表作の厳選が重要と再認識した。",
          },
        },
        {
          period: "2026.10",
          category: "Web・サービス",
          title: "AIONE LAB 公式ポータル & 応募システム",
          description:
            "大田大学校コンピュータ工学科 AI研究室(AIONE LAB)公式Webサイト構築、およびリアルタイム文字数カウンター・ローカル自動保存・Formspree連携・PDF自動生成応募フォームシステムを開発。",
          badges: ["HTML/CSS/JS", "Formspree", "html2pdf.js"],
          githubUrl: "https://github.com/DJU-AIONE/AIONE_LAB",
          githubLabel: "GitHub",
          details: {
            why: "研究室の紹介・募集案内・応募受付が分散しており、応募者と運営側の双方に管理負荷があった。",
            role: "AIONE LAB第3期学生リーダーとして公式Webサイトおよび新入研究員応募ポータルを構築。",
            decision: "有料サーバー不要で運用できるようGitHub Pages静的構成に文字数カウント・自動保存・PDF出力・外部フォーム/Apps Script連携を組み合わせた。",
            result: "研究室公式ポータルを公開し、応募・管理導線を一元化。",
            learning: "サーバーレス運用ではスパム対策と送信漏れ通知の検証が安定運用のポイントになる。",
          },
        },
        {
          period: "2026.10",
          category: "大会・創業",
          title: "パネルガード (Panel Guard)",
          description:
            "サンドイッチパネル内部の急速な火災延焼に対応するため、TBM（トンネルボーリングマシン）原理を応用した穿孔進入型消火ロボットシステムを企画・設計。ESP32・IMUセンサーによる姿勢・軌跡制御および感熱チューブ消火器挿入ソリューションを提案し、小中高大連合創業コンテスト大学部最優秀賞を受賞。",
          badges: ["TBM Drilling", "ESP32", "IMU Control", "ROS2 / micro-ROS", "Fire Safety"],
          inquiryLabel: "詳細はお問い合わせください（非公開）",
          inquiryUrl: "mailto:och7905@naver.com?subject=Panel%20Guard%20Inquiry",
          inquiryNote:
            "※ 知的財産および事業化保護のため、詳細な企画書・設計資料は非公開としております。お問い合わせは連絡先までご連絡ください。",
          details: {
            why: "サンドイッチパネル内部火災は外壁に熱がこもり初期消火が難しく、急速に延焼する安全課題がある。",
            role: "技術創業ビジネスモデル企画・システム設計・発表評価を主導（詳細設計資料は非公開）。",
            decision: "TBM原理の穿孔進入、ESP32・IMU姿勢/軌跡制御、感熱チューブ消火器挿入を組み合わせた構成を提案。",
            result: "2026年度小・中・高・大学連合創業コンテスト大学部最優秀賞（大田大学校総長賞）受賞。",
            learning: "今後は実機の耐熱・防水性、穿孔安定性、消防現場基準への適合検証が課題。",
          },
        },
        {
          period: "2026.07",
          category: "AIoT",
          title: "スマート学習集中力ケア AIoT システム",
          description:
            "Arduino UNO R4 WiFiとoneM2M(Mobius)標準IoTプラットフォームを連携し、学習者の姿勢と周辺環境データをリアルタイム収集・分析するAIoTケアサービス。",
          badges: ["C++", "Arduino", "oneM2M", "Python"],
          details: {
            why: "長時間の学習中に姿勢の崩れや環境変化へ気づきにくい課題を標準IoT基盤で解決しようと構想。",
            role: "Arduino UNO R4 WiFiセンサー連携およびoneM2M(Mobius)収集・分析フローを実装。",
            decision: "独自プロトコルを避け、oneM2M標準のMobiusプラットフォームを使って拡張性のあるリソース管理構成にした。",
            result: "姿勢・環境データのリアルタイム収集・分析AIoTプロトタイプを実装。",
            learning: "センサーノイズ補正と長時間接続時の再接続処理の強化が実用化に向けた課題。",
          },
        },
      ],
    },
    publications: {
      sectionTitle: "05. Publications",
      items: [] as Array<{
        title: string;
        authors: string[];
        venue: string;
        year: string;
        links?: Array<{ label: string; url: string }>;
      }>,
    },
    honors: {
      sectionTitle: "06. Scholarships",
      items: [
        {
          year: "2026.12",
          category: "受賞",
          title: "Vision-UP 進路探索単位制 2位受賞 奨学金",
          issuer: "大田大学校",
          description:
            "チーム AIONE+ リーダーとして映像内の物理的手がかり（質量推定）検証を通じた自動音響生成（PAVAS）改善研究を遂行し、2位受賞および奨学金を受給。",
        },
        {
          year: "2026.11",
          category: "海外研修",
          title: "2027 UNLV 海外研修プログラム選抜（SW・AI融合分野）",
          issuer: "大田大学校 SW中心大学事業団",
          description:
            "SW・AI融合の専門性および学業・プロジェクト成果が認められ、米国ネバダ大学ラスベガス校(UNLV)海外研修およびCES 2027視察プログラムの奨学生に選抜。",
        },
        {
          year: "2026",
          category: "活動",
          title: "SW事業団公式サポーターズ奨学金",
          issuer: "大田大学校 SW中心大学事業団",
          description:
            "ソフトウェア対外広報の企画および技術コンテンツ発信における優秀な貢献（連続学期）。",
        },
        {
          year: "2026",
          category: "活動",
          title: "ピアチュータリング優秀奨学金",
          issuer: "大田大学校",
          description: "基礎離散数学の学部生メンタリングにおける優れた指導成果を表彰。",
        },
        {
          year: "2022 – 2026",
          category: "学科",
          title: "コンピュータ工学科 競争力強化奨学金（多数受給）",
          issuer: "大田大学校 コンピュータ工学科",
          description: "専攻科目の優秀な成績および積極的な学術活動により継続選抜。",
        },
        {
          year: "2022 – 2026",
          category: "国家・成績",
          title: "国家奨学金および学内成績優秀奨学金",
          issuer: "韓国奨学財団 (KOSAF) / 大田大学校",
          description:
            "学期別国家奨学金および学内選抜奨学金（HRC、D-飛び石など）を受給。",
        },
      ],
    },
    competitions: {
      sectionTitle: "07. Competitions",
      featured: null,
      items: [
        {
          year: "2026.12",
          category: "研究",
          title: "Vision-UP 進路探索単位制",
          award: "2位",
          organizer: "大田大学校",
          description:
            "チーム AIONE+ リーダーとして映像内の物理的手がかり（質量推定）検証を通じた自動音響生成（PAVAS）改善研究を遂行し、2位受賞および奨学金を受給。",
          links: [
            {
              label: "GitHub",
              url: "https://github.com/och7905/Vision-UP-Physics-Audio-Showcase",
              isExternal: true,
            },
            {
              label: "奨学金支給内訳（PNG）",
              url: "/images/2026-12_vision-up-award-table.png",
              isExternal: true,
            },
          ],
          details: {
            why: "既存PAVASの視覚錯視と2変数ボトルネックによる材質・衝突音の整合性低下を改善するため参加。",
            role: "チームAIONE+（3名：オ・チャンヒョン（リーダー）、クォン・グァヌ、チャン・ジュンヒョク）リーダー。",
            decision: "バックボーンを凍結し、体積・有効密度・充填度の数式算出と軽量FiLM/AdaLNアダプターのみを学習して軽量化。",
            result: "15週間（108時間）・目標達成率100%、2位受賞および奨学金（チーム40万ウォン）を受給。",
            learning: "データ縮小10%での検証のため、全体データでの汎化と隠蔽構造充填度(0.5)の精緻化が課題。",
          },
        },
        {
          year: "2026.11",
          category: "AIチャレンジ",
          title: "2026 DSC共有大学（大田型）AI実践プロジェクトチャレンジ",
          award: "優秀賞",
          organizer: "DSC共有大学（大田型）・又松大学校アンカー事業団",
          description:
            "チームM.T 머시닝所属。小規模事業者のオンライン広報・広告コンテンツ制作の負担を軽減する生成AIマーケティングコンテンツ自動生成Webプロトタイプを開発・発表し、優秀賞を受賞。",
          links: [
            {
              label: "GitHub",
              url: "https://github.com/och7905/Hacathon_AI-Project-showcase",
              isExternal: true,
            },
            {
              label: "公式賞状（PDF）",
              url: "/docs/2026-11_dsc-ai-challenge-excellence-cert.pdf",
              isExternal: true,
            },
            {
              label: "学科受賞記事",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555728&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "韓国大学新聞",
              url: "https://news.unn.net/news/articleView.html?idxno=601679",
              isExternal: true,
            },
          ],
          details: {
            why: "小規模事業者が広報文やSNS投稿を継続制作しづらい課題を解決するため参加。",
            role: "チームM.T 머시닝（3名：ソン・ジョンホ、イ・スジン、オ・チャンヒョン）でWebプロトタイプ実装・発表を担当。",
            decision: "短期日程で動くサービスを示すため、TypeScript Web UIとプロンプト設計のコア機能に絞って構築。",
            result: "優秀賞受賞（又松大学校ANCHOR事業団長賞、第2026-006号）。",
            learning: "実運用には業種別の事実確認とブランドトーン維持の仕組みが課題。",
          },
        },
        {
          year: "2026.11",
          category: "創業",
          title: "2026年度 小・中・高・大学連合 創業アイデアコンテスト（大学部）",
          award: "最優秀賞（大田大学校総長賞）",
          organizer: "大田大学校アンカー事業団・SW中心大学事業団",
          description:
            "サンドイッチパネル内部火災対応の穿孔進入型ロボットシステム『パネルガード (Panel Guard)』の技術創業ビジネスモデル企画およびシステム設計・発表評価を主導し、大学部最優秀賞（総長賞）を受賞。",
          links: [
            {
              label: "学科受賞記事",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555721&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "Newsis",
              url: "https://www.newsis.com/view/NISX20261127_0003886116",
              isExternal: true,
            },
          ],
          details: {
            why: "サンドイッチパネル内部火災の初期消火が難しい現場課題を技術創業アイデアとして具体化。",
            role: "ビジネスモデル企画・システム設計・発表評価を主導（詳細資料非公開）。",
            decision: "TBM穿孔進入・ESP32/IMU姿勢制御・感熱チューブ消火器挿入を組み合わせたロボット構造を提案。",
            result: "大学部最優秀賞（大田大学校総長賞）を受賞。",
            learning: "実機の耐熱・安全性検証と消防現場基準への適合検討が次の課題。",
          },
        },
        {
          year: "2026.10",
          category: "ハッカソン",
          title: "2026年 地域社会課題解決 革新的ソーシャルベンチャーハッカソン",
          award: "大賞 · 1位（大田圏大学産学協議体会長賞）",
          organizer: "大田圏大学連合産学協力協議体および自治体ソーシャルベンチャー支援機関",
          description:
            "チームM.T 머시닝所属。大田地域の小規模事業者および地域社会の課題を解決するデータ・AIベースのローカルトレンド分析ソーシャルベンチャーソリューションのシステムアーキテクチャとコアロジックを実装し、全体1位（大賞）を受賞。",
          media: [
            {
              src: "/images/2026-10_social-venture-hackathon-panel.jpg",
              caption: "大賞パネル授賞式",
              alt: "大賞パネル単独授賞式の様子",
            },
            {
              src: "/images/2026-10_social-venture-hackathon-group.jpg",
              caption: "2026 革新的ソーシャルベンチャーハッカソン現場",
              alt: "ハッカソン参加者全員による集合写真",
            },
          ],
          links: [
            {
              label: "学科受賞記事",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555184&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "韓国大学新聞",
              url: "https://news.unn.net/news/articleView.html?idxno=599809",
              isExternal: true,
            },
            {
              label: "Naver News (News1)",
              url: "https://n.news.naver.com/article/421/0009266197?sid=102",
              isExternal: true,
            },
            {
              label: "公式賞状（PDF）",
              url: "/docs/2026-10_social-venture-hackathon-grandprize-cert.pdf",
              isExternal: true,
            },
          ],
          details: {
            why: "大田地域の小規模事業者・地域課題を勘ではなくデータ・AI分析で解くため参加。",
            role: "チームM.T 머시닝（4名：ソン・ジョンホ、ユ・ジョンフン、オ・チャンヒョン、イ・スジン）でシステム設計とコアロジック実装を担当。",
            decision: "ローカルトレンド収集から分析・提案までの導線を単純化し、ハッカソン内で動作完成度を確保。",
            result: "全体1位大賞を受賞（大田圏大学産学協議体会長賞、大産協第2026-012号）。",
            learning: "実商圏データの連携とユーザー検証指標の取得が事業化の次課題。",
          },
        },
        {
          year: "2025 – 2026",
          category: "IoT・AI",
          title: "COSS 知能IoTハッカソン（1・2回）・CO-SHOW・KETI Mobius チャレンジ",
          award: "参加",
          organizer: "IoT革新融合大学事業団 (COSS) ・ 韓国電子技術研究院 (KETI) / IoTフォーラム",
          description:
            "MCU・エッジセンサーノードとoneM2M(Mobius)標準IoTプラットフォームを連携したAI・IoT融合サービス開発およびハッカソン・チャレンジに参加。",
        },
      ],
    },
    skills: {
      sectionTitle: "08. Technical Skills",
      groups: [
        {
          category: "言語 (Languages)",
          items: ["Python", "TypeScript", "JavaScript", "SQL (Basic)", "C / C++ (Basic · Arduino)"],
        },
        {
          category: "Web・フロントエンド (Frontend / Web)",
          items: ["React", "Tailwind CSS", "HTML / CSS"],
        },
        {
          category: "バックエンド & インフラ (Backend & Infra)",
          items: ["FastAPI", "Docker", "Linux / Ubuntu", "GitHub Actions", "Google Apps Script"],
        },
        {
          category: "AI & データ (AI & Data)",
          items: ["PyTorch (Basic)", "OpenCV", "Pandas", "NumPy"],
        },
        {
          category: "ツール (Tools)",
          items: ["Git / GitHub", "VS Code"],
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // English
  // --------------------------------------------------------------------------
  en: {
    personal: {
      name: "Changhyeon Oh",
      nameSub: "오창현",
      title: "Undergraduate Researcher / AI & Backend Developer",
      department: "Department of Computer Engineering",
      affiliation: "Daejeon University",
      lab: "AIONE Laboratory",
      location: "Daejeon, Republic of Korea",
      email: "och7905@naver.com",
      profileImage: "./profile.jpg",
      cvUrl: "#",
    },
    ui: {
      navTitle: "NAVIGATION",
      cvButton: "CV",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
      organizerLabel: "Organizer:",
      awardLabel: "Result:",
      emptyPub: "Publications and research outputs will be updated here.",
      copyright: `© ${new Date().getFullYear()} Changhyeon Oh. All rights reserved.`,
      footerNote: "Designed with an academic & minimalist aesthetic.",
      archiveNotice:
        "📌 This page serves as a comprehensive master archive documenting all learning, research, and project experiences explored throughout my undergraduate journey prior to job applications.",
    },
    navigation: [
      { id: "about", label: "About" },
      { id: "education", label: "Education" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "publications", label: "Publications" },
      { id: "honors", label: "Scholarships" },
      { id: "competitions", label: "Competitions" },
      { id: "skills", label: "Skills" },
    ],
    about: {
      sectionTitle: "01. About Me",
      introParagraphs: [
        "I am Changhyeon Oh, a Computer Engineering undergraduate at Daejeon University connecting AI models to usable services. I focus on end-to-end engineering from AI modeling to FastAPI backend APIs and web deployment.",
        "Currently serving as the 3rd-cohort Student Lab Leader and undergraduate researcher at AIONE Lab, I work on multimodal generative models and data preprocessing pipelines. Grounded in CS fundamentals, I aim to build verifiable code and reliable systems.",
      ],
      highlights: [
        { keyword: "AIONE Lab", url: "https://sites.google.com/view/aionelab/education?authuser=0" },
        { keyword: "FastAPI backend APIs" },
        { keyword: "multimodal generative models" },
      ],
      hobbyNote:
        "Outside of research and coding, I enjoy resistance weight training to stay energized and playing League of Legends.",
    },
    education: {
      sectionTitle: "02. Education",
      items: [
        {
          period: "2022 – 2028.02",
          degree: "B.Eng. in Computer Engineering",
          institution: "Daejeon University",
          location: "Daejeon, Korea",
          url: "https://www.dju.ac.kr",
          description: "Expected Graduation: Feb 2028 · Military Service Completed · Focus on Backend & AI Engineering",
        },
      ],
    },
    experience: {
      sectionTitle: "03. Experience",
      items: [
        {
          period: "2026.03 – 2026.12",
          category: "Community · Speaker",
          role: "Open Session Organizer, Speaker & Member (7th Cohort)",
          institution: "GDGoC Daejeon University (Il-Young 7th Cohort)",
          badges: ["GDGoC", "Open Session Speaker", "Agentic AI"],
          location: "Daejeon, Korea",
          description:
            "Participating in developer study sessions and collaborative projects. Planned and promoted the campus open session 'Collect & Create (C&C): Agentic AI' (Dec 2026), and delivered hands-on lectures as a speaker on web portfolio deployment and AI automation.",
          details: {
            why: "Beginners and non-CS students lacked accessible hands-on opportunities to build and deploy a web portfolio using AI tools.",
            role: "GDGoC 7th-cohort member, organizer, promoter, and hands-on speaker for 'Collect & Create: Agentic AI'.",
            decision: "Built and open-sourced a ready-to-edit template (portfolio-template) beforehand so attendees could deploy immediately without framework overhead.",
            result: "Delivered the campus open session and published the open-source web portfolio template on GitHub.",
            learning: "Simplifying setup prerequisites and deployment checklists further helps minimize environment-related delays during live workshops.",
          },
        },
        {
          period: "2026.11",
          category: "Training",
          role: "Completed National Certified AICE Associate Blended Program",
          institution: "Daejeon University Anchor Project Group",
          location: "Daejeon, Korea",
          badges: ["AICE Associate", "Data Analysis & ML", "AI Modeling"],
          description:
            "Acquired practical skills in Python-based data preprocessing, visualization, and machine learning/deep learning modeling through online VOD and offline intensive lectures (25.5 hours total), completing the program and special certification exam.",
        },
        {
          period: "2026.06.29 – 07.03",
          category: "Training",
          role: "Completed the 5th CO-Week Academy Advanced Program",
          institution: "National Research Foundation (NRF) & COSS Council",
          certNo: "Cert. No. 2026-2795",
          location: "Republic of Korea",
          badges: ["Amazon Bedrock RAG", "LLM Security", "AI-IoT", "Missing Data Analysis"],
          docLink: {
            label: "Official Certificate (PDF)",
            url: "/docs/2026-06_coss-coweek-academy-cert.pdf",
          },
          description:
            "Completed the advanced intensive training program organized by the Ministry of Education and NRF (15 courses / 1,350 minutes, 22.5 hours total). Strengthened practical AI and infrastructure engineering capabilities across emerging tech tracks including AI, Big Data, Security, and Next-Gen Networks.",
        },
        {
          period: "2026.03 – 2026.07",
          category: "Tutoring",
          role: "Major Level-Up Peer Tutor (Discrete Mathematics)",
          institution: "Center for Teaching and Learning (CTL), Daejeon University",
          badges: ["Peer Tutoring", "Discrete Math"],
          location: "Daejeon, Korea",
          url: "https://www.dju.ac.kr/einnovation/main.do",
          description:
            "Led an official 8-week peer tutoring program for foundational Discrete Mathematics, mentoring undergraduate peers on logic proofs and discrete structures.",
          details: {
            why: "Wanted to help peers struggling with logic proofs and discrete structures while reinforcing my own CS foundations.",
            role: "Peer tutor for CTL's official 8-week Discrete Mathematics program.",
            decision: "Guided students step-by-step through definitions and proof flow via Q&A and review rather than just handing over answers.",
            result: "Completed the 8-week program and received the Peer Tutoring Excellence Scholarship.",
            learning: "Teaching concepts exposes gaps in understanding fastest; adding visual diagrams would improve pacing further.",
          },
        },
        {
          period: "2026.03 – 2026.12",
          category: "Outreach",
          role: "Official Student Supporter (2nd Cohort)",
          docLinks: [
            {
              label: "Certificate of Appointment (PDF)",
              url: "/docs/2026-03_sw-supporters-appointment.pdf",
            },
            {
              label: "Activity Materials & Content Archive (Google Drive)",
              url: "https://drive.google.com/drive/folders/1lqPZsqlagNdbnluNHwHQs9nutEnVu3Ri?usp=drive_link",
            },
          ],
          institution: "SW University Project Group, Daejeon University",
          badges: ["SW PR", "Content Planning"],
          location: "Daejeon, Korea",
          url: "https://www.dju.ac.kr/sw/main.do",
          description:
            "Promoted departmental SW milestones by creating technical card news, blog write-ups, and organizing academic outreach initiatives.",
          details: {
            why: "Departmental SW/AI programs and outcomes were often under-communicated to students.",
            role: "2nd-cohort official student supporter creating card news, tech blog posts, and supporting academic outreach.",
            decision: "Structured key topics (TOPCIT, micro-degrees, CES, AI/SW programs) into readable card-news series archived in Google Drive.",
            result: "Completed the 2026.03–12 term and earned the supporter scholarship across consecutive semesters.",
            learning: "Tracking engagement metrics alongside archived outputs will allow more objective iteration on outreach impact.",
          },
        },
        {
          period: "2026.03 – Present",
          category: "Study",
          role: "Study Member (1st Cohort)",
          institution: "Gong-Dong (1st Cohort) — CS Core & Career Study",
          badges: ["CS Fundamentals", "Data Certs"],
          location: "Daejeon, Korea",
          description:
            "Participating in regular technical study sessions reviewing core CS fundamentals (data structures, algorithms, databases) and preparing for data analytics certifications.",
        },
        {
          period: "2026",
          category: "Society",
          role: "Student Member",
          institution: "The Korean Institute of Communications and Information Sciences (KICS)",
          badges: ["Academic Society", "AI & Telecom"],
          location: "Republic of Korea",
          description:
            "Exploring emerging academic trends and participating in research exchange across AI, next-generation networks, and intelligent communications convergence.",
        },
        {
          period: "2025.04 – Present",
          category: "Research Lab",
          role: "3rd Cohort Student Lab Leader & Undergraduate Researcher",
          institution: "AIONE Lab — Dept. of Computer Engineering, Daejeon University",
          badges: ["AIONE Lab", "Student Lab Leader", "Multimodal AI"],
          location: "Daejeon, Korea",
          url: "https://sites.google.com/view/aionelab/education?authuser=0",
          description:
            "Joined as a 3rd-cohort undergraduate researcher in April 2025, researching multimodal generative models and building data preprocessing pipelines; leading lab operations and mentoring new researchers as Student Lab Leader since March 2026.",
          details: {
            why: "Wanted hands-on multimodal AI research experience outside coursework and a more structured lab operation and recruitment flow.",
            role: "Undergraduate researcher since Apr 2025; 3rd-cohort Student Lab Leader since Mar 2026 handling operations, mentoring, and the lab portal.",
            decision: "Built the official lab portal and recruitment application workflow alongside Video-to-Audio research to streamline onboarding.",
            result: "Delivered the Vision-UP research (2nd Place) and launched the official AIONE LAB portal & application system.",
            learning: "Balancing research with leadership makes early documentation and issue tracking critical to team velocity.",
          },
        },
        {
          period: "2023.02 – 2024.08",
          category: "Military",
          role: "Sergeant (Honorably Discharged, 1291st Class)",
          institution: "Republic of Korea Marine Corps (ROKMC)",
          url: "https://www.rokmc.mil.kr:10005/index.do",
          badges: ["Honorable Discharge", "Accountability & Teamwork"],
          location: "Republic of Korea",
          description:
            "Operated tactical wireless communication networks and served as a Ranger assistant instructor, cultivating strong accountability, crisis management, and team leadership.",
        },
        {
          period: "2022.03 – 2022.12",
          category: "Club",
          role: "Coding Club Member (Freshman Year, Daejeon Univ.)",
          institution: "Joystick",
          badges: ["Programming Basics", "Algorithms"],
          location: "Daejeon, Korea",
          description:
            "Built foundational software development skills by studying C/Python programming fundamentals and participating in algorithm problem-solving sessions.",
        },
        {
          period: "2022.03 – 2022.06",
          category: "Volunteer",
          role: "Volunteer Member (Freshman Year, Daejeon Univ.)",
          institution: "HRC Volunteer Corps, Daejeon University",
          url: "https://www.dju.ac.kr/hrc/main.do",
          badges: ["Volunteering", "Community"],
          location: "Daejeon, Korea",
          description:
            "Conducted hands-on training for local senior citizens on essential smartphone utilization and daily mobile apps, bridging the digital divide and honing user-centric communication skills.",
        },
      ],
    },
    projects: {
      sectionTitle: "04. Projects",
      items: [
        {
          period: "2026.08 – 2026.12",
          category: "Research",
          title: "Vision-UP (Video-to-Audio Generation Research)",
          description:
            "2nd Place & Scholarship recipient in the Vision-UP Career Exploration Credit Program (Team AIONE+ Lead). Researched improving physics-grounded automatic audio generation (PAVAS) via video-based physical cue (mass estimation) verification and built a large-scale audio-video preprocessing pipeline.",
          badges: ["Python", "PyTorch", "Computer Vision", "Audio"],
          githubUrl: "https://github.com/och7905/Vision-UP-Physics-Audio-Showcase",
          githubLabel: "GitHub",
          details: {
            why: "Baseline PAVAS relied on VLM (Qwen2.5-VL) guesswork, suffering visual illusions and a [m, v] 2-scalar bottleneck affecting material/impact audio consistency.",
            role: "Team AIONE+ Lead (3 members: Changhyeon Oh, Gwanwoo Kwon, Junhyeok Jang; Advisor: Prof. Seunghyun Jeon).",
            decision: "Froze large VLM and MMAudio DiT backbones (out of scope) and trained only a lightweight FiLM/AdaLN mass-physics adapter fed by 3D geometry (SAM 2+CUT3R), optical density (MINC/ViT), and solidity (α).",
            result: "Completed 15 weeks (108 hours, 100% goal completion); won 2nd Place and a team scholarship (400,000 KRW).",
            learning: "Validated on a 10% reduced dataset; full-dataset generalization and occluded-solidity defaults (0.5) remain open limits.",
          },
        },
        {
          period: "2026.12",
          category: "Web App",
          title: "MyTimePyo",
          description:
            "All-in-one Daejeon University campus web app for timetables, grades, graduation self-audit, attendance, notices, and dining menus. Features Excel/Everytime screenshot OCR, 55+ department graduation rules, campus route warnings, and a dual GitHub Actions snapshot + Vercel proxy architecture.",
          badges: ["React", "TypeScript", "Tailwind CSS", "SheetJS", "Tesseract.js"],
          githubUrl: "https://github.com/och7905/MyTimePyo_showcase",
          githubLabel: "GitHub",
          details: {
            why: "Timetables, grades, graduation requirements, notices, and dining menus were scattered across separate campus channels.",
            role: "Designed and implemented the frontend, SheetJS/OCR parsing, and snapshot/proxy data-collection architecture.",
            decision: "Added Tesseract.js OCR for Everytime screenshots and paired GitHub Actions snapshots with a Vercel proxy for resilient campus data updates.",
            result: "Built an all-in-one campus web app covering 55+ department graduation audits, route warnings, and Vitest 3 unit tests (16 files, 68 tests).",
            learning: "OCR error-correction UX and automated curriculum-rule updates are key to long-term maintainability.",
          },
        },
        {
          period: "2026.12",
          category: "AI · Backend",
          title: "gridguard-hvac",
          description:
            "Campus HVAC energy-saving simulator and control dashboard built on spatial tiers and deterministic hard guardrails. Simulates -17.1% energy savings under assumed parameters with Shadow Mode, Kill Switch, and approval gates.",
          badges: ["Python", "FastAPI", "HTML/CSS/JS", "Mock MQTT", "Hard Guardrail"],
          githubUrl: "https://github.com/och7905/gridguard-hvac-showcase",
          githubLabel: "GitHub",
          details: {
            why: "Unconstrained HVAC automation risks harming comfort and safety in classrooms and critical campus zones.",
            role: "Implemented spatial-tier policies, deterministic hard guardrails, Mock MQTT simulator, FastAPI backend, and dashboard.",
            decision: "Isolated AI recommendations behind deterministic guardrails, Shadow Mode, Kill Switch, and human approval gates.",
            result: "24-hour (96-slot) simulation under assumed Mock MQTT params (106.34→88.14 kWh, -17.1%, TOU cost -18.0%, peak -3.2%, temp violation 15→0 min) with unittest 41/41 passed.",
            learning: "Results rely on assumed parameters and Mock MQTT; real building sensor telemetry and seasonal validation remain essential.",
          },
        },
        {
          period: "2026.12",
          category: "Algorithm · Web",
          title: "edge-track-blackjack",
          description:
            "Offline web simulator tracking remaining cards (A–K) in finite-deck blackjack with exact DP-based expected value (EV) decision analysis for probability study and practice. Includes Hi-Lo counting, index deviation detection, 5-action conditional EV comparison, and 300k-hand Monte Carlo backtesting.",
          badges: ["Python", "FastAPI", "NumPy", "HTML/CSS/JS", "DP / Monte Carlo"],
          githubUrl: "https://github.com/och7905/edge-track-blackjack",
          githubLabel: "GitHub",
          details: {
            why: "Wanted to quantitatively verify exact expected value (EV) under changing finite-deck composition versus simplified counting heuristics.",
            role: "Solo project: DP/Monte Carlo engine, FastAPI backend, and offline web UI.",
            decision: "Used exact DP over remaining A–K shoe states to compare conditional EV across 5 actions, backed by 300k-hand Monte Carlo backtesting.",
            result: "Delivered offline web simulator (~4.8ms avg per conditional DP run across 550 initial shoe configs) verified with 300k-hand Monte Carlo backtests.",
            learning: "As state space grows, adding memoization/approximation comparisons and runtime benchmarks would strengthen technical rigor.",
          },
        },
        {
          period: "2026.12",
          category: "AI · Tooling",
          title: "github-logo-studio",
          description:
            "AI agent Skill & reference archive for generating and validating pixel/modern logos and transparent animated GIF89a banners for GitHub READMEs. Includes a zero-dependency encoder, full-frame validator, and 13 curated references.",
          badges: ["Node.js", "PowerShell", "GIF89a", "SVG", "AI Skill"],
          githubUrl: "https://github.com/och7905/github-logo-studio",
          githubLabel: "GitHub",
          details: {
            why: "Creating GitHub README banners repeatedly caused dependency bloat, broken transparency, and frame artifacts.",
            role: "Designed the Skill workflow, built the zero-dependency GIF89a encoder and full-frame validator, and curated 13 references.",
            decision: "Eliminated external image dependencies with a custom encoder and added automated full-frame validation before output.",
            result: "Published the AI agent Skill package and 13 reference templates on GitHub.",
            learning: "Automated frame-level checks proved far more reliable than visual spot-checking for generative workflows.",
          },
        },
        {
          period: "2026.12",
          category: "AI · Tooling",
          title: "code-mentor-guard",
          description:
            "AI coding mentor skill showcase that prevents blind copy-pasting of generated code and guides self-directed learning through structure/dependency analysis, quizzes, and direct user edits.",
          badges: ["Python", "AI Coding Mentor", "Skill Guardrail"],
          githubUrl: "https://github.com/och7905/code-mentor-guard-showcase",
          githubLabel: "GitHub",
          details: {
            why: "Direct AI code generation often encourages blind copy-pasting without understanding architecture or dependencies.",
            role: "Designed the mentoring guardrail workflow and built the demonstration showcase.",
            decision: "Enforced a loop of structure/dependency analysis → comprehension quiz → user edit with diff feedback.",
            result: "Published the code-mentor-guard showcase repository.",
            learning: "Over-intervening hurts flow; calibrating quiz frequency and difficulty by task stage is key.",
          },
        },
        {
          period: "2026.12",
          category: "Desktop App",
          title: "algo-pulse",
          description:
            "Desktop app for personal SNS session-based algorithm reverse-engineering and real-time trend detection. Features Zero-Trust local session isolation and masking, multi-channel routing, and standalone .exe packaging.",
          badges: ["Python", "CustomTkinter", "Agent-Reach", "Gemini API", "PyInstaller"],
          githubUrl: "https://github.com/och7905/algo-pulse-showcase",
          githubLabel: "GitHub",
          details: {
            why: "Wanted to analyze personalized SNS recommendations and real-time trends safely using my own session.",
            role: "Built the CustomTkinter app, local session isolation/masking, multi-channel routing, and PyInstaller packaging.",
            decision: "Applied Zero-Trust local session isolation/masking to prevent credential leaks and packaged as a standalone .exe.",
            result: "Released .exe desktop showcase supporting 7 isolated SNS logins, 30-min polling, and a 3-model Gemini fallback chain (404/429 retry).",
            learning: "Because external platform layouts change frequently, failure detection and fallback logic need ongoing hardening.",
          },
        },
        {
          period: "2026.12",
          category: "Desktop App",
          title: "docu-pilot",
          description:
            "AI-powered Word (.docx) & PPT (.pptx) document automation desktop app for non-developers. Features a hybrid local LLM (Ollama) + external API architecture and smart table template auto-filling.",
          badges: ["Python", "CustomTkinter", "Ollama", "Document Automation"],
          githubUrl: "https://github.com/och7905/docu-pilot-showcase",
          githubLabel: "GitHub",
          details: {
            why: "Repetitive table entry and report drafting created friction for non-technical users working with Word and PPT templates.",
            role: "Implemented CustomTkinter UI, hybrid Ollama/API integration, and automated table template filling.",
            decision: "Supported local Ollama LLMs for privacy/offline use alongside optional external APIs for complex generation.",
            result: "Published 4-step document automation .exe showcase supporting 6 reference formats (PDF/docx/pptx/txt/md/csv; ~3–5s cold start).",
            learning: "Merged cells and varied templates break easily, making template validation and clearer error prompts essential.",
          },
        },
        {
          period: "2026.12",
          category: "Desktop App",
          title: "privacy-guard-ai",
          description:
            "On-device AI and computer vision desktop application that detects and de-identifies sensitive personal information locally without external server transmission.",
          badges: ["Python", "Computer Vision", "On-Device AI"],
          githubUrl: "https://github.com/och7905/privacy-guard-ai-showcase",
          githubLabel: "GitHub",
          details: {
            why: "Uploading official documents or event photos to external servers just to redact PII poses its own privacy risk.",
            role: "Designed the local de-identification pipeline and packaged the Windows desktop app (PyInstaller).",
            decision: "Processed documents, location cues, and faces strictly on-device with zero external server uploads.",
            result: "Released local-only Windows redaction showcase passing smoke tests (5 scenarios, synthetic 2-page PDF, 6 file formats; no labeled accuracy dataset).",
            learning: "Given false positives/negatives in detection, a manual review/correction step before export is essential.",
          },
        },
        {
          period: "2026.12",
          category: "AI · Research",
          title: "AGV/OHT Multimodal Predictive Maintenance Prototype",
          description:
            "Multimodal AGV/OHT predictive maintenance prototype combining sensor telemetry and thermal images (111,870 records; XGBoost Accuracy 94.91%, Macro F1 0.9392; CNN+MLP Danger Recall 98.77%).",
          badges: ["Python", "PyTorch", "Multimodal AI"],
          githubUrl: "https://github.com/och7905/agv-oht-multimodal-predictive-maintenance-showcase",
          githubLabel: "GitHub",
          details: {
            why: "Single-modality sensor or thermal inputs alone often miss early signs of industrial equipment anomalies.",
            role: "Built the multimodal fusion model prototype and preprocessing pipeline.",
            decision: "Combined time-series and thermal imaging in PyTorch/OpenCV for an extensible multimodal baseline.",
            result: "On 111,870 records (0% missing), achieved XGBoost Accuracy 94.91% / Macro F1 0.9392 (+20.25%p vs official benchmark, 0 critical misses) and CNN+MLP Danger Recall 98.77% (98.15% retrained, n=2,000).",
            learning: "Real factory datasets, class imbalance, and false-alarm cost tuning are required before deployment.",
          },
        },
        {
          period: "2026.12",
          category: "Open Source",
          title: "Open-Source Web Portfolio Template",
          description:
            "Customizable web portfolio template created and open-sourced for hands-on participant practice at the GDGoC Daejeon University open session ('Collect & Create: Agentic AI').",
          badges: ["HTML/CSS/JS", "Open Source"],
          githubUrl: "https://github.com/och7905/portfolio-template",
          githubLabel: "GitHub",
          details: {
            why: "Open session attendees needed a frictionless starting point to publish their own portfolio within a single workshop.",
            role: "Designed, built, and open-sourced the template.",
            decision: "Used pure static HTML/CSS/JS with zero build tooling so editing text directly deploys to GitHub Pages.",
            result: "Used as live workshop material and open-sourced on GitHub.",
            learning: "For beginners, being able to publish in 10 minutes matters far more than extra features.",
          },
        },
        {
          period: "2026.10.29 – 10.30",
          category: "Competition · Web",
          title: "AI Marketing Content Auto-Generation Web Prototype for SMBs",
          description:
            "Excellence Award winner at the 2026 DSC Shared University AI Practical Project Challenge. Built a generative AI web service automating online promotional copy and SNS content for small businesses.",
          badges: ["TypeScript", "Generative AI", "Web"],
          githubUrl: "https://github.com/och7905/Hacathon_AI-Project-showcase",
          githubLabel: "GitHub",
          details: {
            why: "Small business owners often lack the time and staff to consistently produce promotional copy and SNS content.",
            role: "Team M.T Machining (3 members: Jeongho Son, Sujin Lee, Changhyeon Oh) — built and pitched the web prototype.",
            decision: "Focused on a working TypeScript web demo and streamlined prompt pipeline within the short hackathon window.",
            result: "Won Excellence Award (Cert. No. 2026-006). Implemented 2.5s RSS / 15s Gemini timeouts, a 4-model fallback chain, and 15s short-form storyboard generation.",
            learning: "Adding brand-tone consistency and domain fact-checking would greatly improve production readiness.",
          },
        },
        {
          period: "2026.10 – Present",
          category: "Web App",
          title: "Multilingual Academic & Developer Portfolio Website",
          description:
            "Personal archive web application featuring KO/EN/JA localization, dark/light theme switching, print-ready A4 standard CV generation, and SEO with structured JSON-LD metadata.",
          badges: ["React", "TypeScript", "SEO"],
          githubUrl: "https://github.com/och7905/Personal_Website_Deployment",
          githubLabel: "GitHub",
          details: {
            why: "Needed a single master archive for undergraduate research, projects, and verifiable certificates viewable without leaving the site.",
            role: "Solo design, development, GitHub Actions CI/CD, Supabase Realtime counter, and restricted Google Drive API integration.",
            decision: "Simplified to a single Vite entry point and added an in-page modal viewer (README/PDF/Image/Drive) with DOMPurify sanitization and STAR+L notes.",
            result: "Live on GitHub Pages with real-time visitor tracking and interactive Google Drive thumbnail browsing.",
            learning: "As an archive grows, STAR+L summaries and selective curation are vital to avoid reading like a plain list.",
          },
        },
        {
          period: "2026.10",
          category: "Web App",
          title: "AIONE LAB Official Portal & Application System",
          description:
            "Built the official website for Daejeon University's AIONE LAB and engineered a recruitment application system with real-time character counting, local auto-save, Formspree integration, and PDF export.",
          badges: ["HTML/CSS/JS", "Formspree", "html2pdf.js"],
          githubUrl: "https://github.com/DJU-AIONE/AIONE_LAB",
          githubLabel: "GitHub",
          details: {
            why: "Lab information, recruitment notices, and application submissions were scattered, creating overhead for applicants and leads.",
            role: "Built the official site and recruitment portal as 3rd-cohort Student Lab Leader.",
            decision: "Used static GitHub Pages with client-side character counting, auto-save, PDF generation, and external form/Apps Script integration to avoid hosting costs.",
            result: "Launched the official AIONE LAB portal and unified the applicant workflow.",
            learning: "Serverless forms need careful spam protection and submission-delivery checks for reliability.",
          },
        },
        {
          period: "2026.10",
          category: "Competition",
          title: "Panel Guard (패널가드)",
          description:
            "Conceptualized and designed a TBM-inspired drilling entry robot system for interior sandwich-panel fire suppression, featuring ESP32/IMU-based attitude/trajectory control and thermal tube extinguisher insertion. Won Grand Excellence Award (University Division) at the Joint Elementary-to-University Startup Competition.",
          badges: ["TBM Drilling", "ESP32", "IMU Control", "ROS2 / micro-ROS", "Fire Safety"],
          inquiryLabel: "Inquire for Details (Confidential)",
          inquiryUrl: "mailto:och7905@naver.com?subject=Panel%20Guard%20Inquiry",
          inquiryNote:
            "※ Detailed business/technical documentation is kept confidential for IP and commercialization protection; please reach out via contact for inquiries.",
          details: {
            why: "Interior sandwich-panel fires trap heat behind exterior walls, making early suppression difficult and rapid spread dangerous.",
            role: "Led business model planning, system architecture design, and pitch evaluation (detailed specs confidential).",
            decision: "Proposed TBM-inspired drilling entry paired with ESP32/IMU attitude control and thermal tube extinguisher insertion.",
            result: "Won the University Division Excellence Award (Daejeon Univ. President's Award) at the 2026 Joint Startup Competition.",
            learning: "Next steps require physical heat/waterproofing tests, drilling stability validation, and fire-code compliance checks.",
          },
        },
        {
          period: "2026.07",
          category: "AIoT",
          title: "Smart Study-Focus AIoT System",
          description:
            "AIoT care service integrating Arduino UNO R4 WiFi with the oneM2M (Mobius) standard IoT platform to monitor learner posture and ambient environment in real time.",
          badges: ["C++", "Arduino", "oneM2M", "Python"],
          details: {
            why: "Learners rarely notice subtle posture drift and ambient environmental changes during long study sessions.",
            role: "Integrated Arduino UNO R4 WiFi sensors with the oneM2M (Mobius) data collection and analysis flow.",
            decision: "Adopted the standard oneM2M Mobius platform over custom protocols for extensible sensor registration and resource trees.",
            result: "Built a real-time posture and environment monitoring AIoT prototype.",
            learning: "Sensor noise filtering and long-running reconnect handling are needed for everyday reliability.",
          },
        },
      ],
    },
    publications: {
      sectionTitle: "05. Publications",
      items: [] as Array<{
        title: string;
        authors: string[];
        venue: string;
        year: string;
        links?: Array<{ label: string; url: string }>;
      }>,
    },
    honors: {
      sectionTitle: "06. Scholarships",
      items: [
        {
          year: "2026.12",
          category: "Award",
          title: "Vision-UP Career Exploration Credit Program 2nd Place Scholarship",
          issuer: "Daejeon University",
          description:
            "Led Team AIONE+ in researching physics-grounded automatic audio generation (PAVAS) via video-based physical cue (mass estimation) verification, earning 2nd place and a scholarship.",
        },
        {
          year: "2026.11",
          category: "Global",
          title: "Selected for 2027 UNLV Overseas Training Program (SW & AI Convergence)",
          issuer: "SW University Project Group, Daejeon University",
          description:
            "Selected as a scholarship recipient for the University of Nevada, Las Vegas (UNLV) overseas training and CES 2027 observation program in recognition of SW/AI convergence capabilities and project achievements.",
        },
        {
          year: "2026",
          category: "Activity",
          title: "SW Project Group Official Supporter Scholarship",
          issuer: "SW University Project Group, Daejeon University",
          description:
            "Awarded for exceptional contributions to software outreach planning and tech content publication (consecutive semesters).",
        },
        {
          year: "2026",
          category: "Activity",
          title: "Academic Peer Tutoring Excellence Scholarship",
          issuer: "Daejeon University",
          description:
            "Granted for successfully mentoring undergraduate students in foundational Discrete Mathematics.",
        },
        {
          year: "2022 – 2026",
          category: "Dept.",
          title: "Departmental Academic Competitiveness Scholarship (Multiple)",
          issuer: "Department of Computer Engineering, Daejeon University",
          description:
            "Continuously selected for strong major coursework performance and active academic engagement.",
        },
        {
          year: "2022 – 2026",
          category: "National · Merit",
          title: "National Academic Grant & Institutional Honors Scholarship",
          issuer: "Korea Student Aid Foundation (KOSAF) / Daejeon University",
          description:
            "Awarded national semester scholarships alongside selective residential and institutional merit awards (HRC, D-Stepping Stone).",
        },
      ],
    },
    competitions: {
      sectionTitle: "07. Competitions",
      featured: null,
      items: [
        {
          year: "2026.12",
          category: "Research",
          title: "Vision-UP Career Exploration Credit Program",
          award: "2nd Place",
          organizer: "Daejeon University",
          description:
            "Led Team AIONE+ in conducting research on improving physics-grounded automatic audio generation (PAVAS) through video-based physical cue (mass estimation) verification, earning 2nd place and a scholarship.",
          links: [
            {
              label: "GitHub Repository",
              url: "https://github.com/och7905/Vision-UP-Physics-Audio-Showcase",
              isExternal: true,
            },
            {
              label: "Scholarship Table (PNG)",
              url: "/images/2026-12_vision-up-award-table.png",
              isExternal: true,
            },
          ],
          details: {
            why: "Baseline PAVAS suffered visual illusions and a 2-variable bottleneck reducing material/impact audio consistency.",
            role: "Team AIONE+ Lead (3 members: Changhyeon Oh, Gwanwoo Kwon, Junhyeok Jang).",
            decision: "Froze large backbones and trained a lightweight FiLM/AdaLN adapter over formula-derived volume, density, and solidity.",
            result: "Completed 15 weeks (108 hours, 100% goal completion); won 2nd Place and a team scholarship (400,000 KRW).",
            learning: "Validated on a 10% reduced dataset; full-dataset generalization and occluded-solidity defaults (0.5) remain open limits.",
          },
        },
        {
          year: "2026.11",
          category: "AI Challenge",
          title: "2026 DSC Shared University (Daejeon) AI Practical Project Challenge",
          award: "Excellence Award",
          organizer: "DSC Shared University (Daejeon) & Woosong Univ. Anchor Project Group",
          description:
            "Team M.T Machining. Developed and pitched a generative AI marketing content auto-generation web prototype to ease online promotion burdens for small businesses, winning the Excellence Award.",
          links: [
            {
              label: "GitHub Repository",
              url: "https://github.com/och7905/Hacathon_AI-Project-showcase",
              isExternal: true,
            },
            {
              label: "Official Certificate (PDF)",
              url: "/docs/2026-11_dsc-ai-challenge-excellence-cert.pdf",
              isExternal: true,
            },
            {
              label: "Department Post",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555728&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "UNN News",
              url: "https://news.unn.net/news/articleView.html?idxno=601679",
              isExternal: true,
            },
          ],
          details: {
            why: "Small businesses struggle to consistently create online promo copy and SNS posts with limited resources.",
            role: "Team M.T Machining (3 members: Jeongho Son, Sujin Lee, Changhyeon Oh) — web prototype and pitch.",
            decision: "Scoped strictly to a working TypeScript web demo and focused prompt flow within the short hackathon timeline.",
            result: "Won Excellence Award (Cert. No. 2026-006). Implemented 2.5s RSS / 15s Gemini timeouts, a 4-model fallback chain, and 15s short-form storyboard generation.",
            learning: "Domain fact-checking and consistent brand tone are needed for real-world deployment.",
          },
        },
        {
          year: "2026.11",
          category: "Startup",
          title: "2026 Joint Elementary, Secondary, and University Startup Competition (University Division)",
          award: "Excellence Award (President's Award)",
          organizer: "Daejeon University Anchor Project Group & SW University Project Group",
          description:
            "Led business model planning, system architecture design, and pitch evaluation for 'Panel Guard', a TBM-inspired drilling fire-suppression robot system, winning the University Division Excellence Award (President's Award).",
          links: [
            {
              label: "Department Post",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555721&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "Newsis",
              url: "https://www.newsis.com/view/NISX20261127_0003886116",
              isExternal: true,
            },
          ],
          details: {
            why: "Translated the difficulty of suppressing trapped interior sandwich-panel fires into a concrete tech-startup design.",
            role: "Led business model planning, system architecture, and pitch evaluation (detailed specs confidential).",
            decision: "Combined TBM-inspired drilling entry, ESP32/IMU attitude control, and thermal tube extinguisher insertion.",
            result: "Won the University Division Excellence Award (Daejeon Univ. President's Award).",
            learning: "Physical heat/safety testing and fire-code alignment are critical follow-up steps.",
          },
        },
        {
          year: "2026.10",
          category: "Hackathon",
          title: "2026 Regional Social Venture Innovation Hackathon",
          award: "Grand Prize · 1st Place (Daejeon Univ.-Industry Council President's Award)",
          organizer: "Daejeon Regional University-Industry Cooperation Council & Local Social Venture Support Agencies",
          description:
            "Team M.T Machining. Engineered the system architecture and core logic for a data- and AI-driven local trend analysis social venture solution addressing Daejeon small business and community challenges, winning 1st Place (Grand Prize).",
          media: [
            {
              src: "/images/2026-10_social-venture-hackathon-panel.jpg",
              caption: "Grand Prize Award Ceremony",
              alt: "Award ceremony holding the Grand Prize panel",
            },
            {
              src: "/images/2026-10_social-venture-hackathon-group.jpg",
              caption: "2026 Social Venture Hackathon Venue",
              alt: "Group photo of hackathon participants and organizers",
            },
          ],
          links: [
            {
              label: "Department Post",
              url: "https://www.dju.ac.kr/comeng2/na/ntt/selectNttInfo.do?nttSn=555184&bbsId=2679&mi=7049",
              isExternal: true,
            },
            {
              label: "UNN News",
              url: "https://news.unn.net/news/articleView.html?idxno=599809",
              isExternal: true,
            },
            {
              label: "Naver News (News1)",
              url: "https://n.news.naver.com/article/421/0009266197?sid=102",
              isExternal: true,
            },
            {
              label: "Official Certificate (PDF)",
              url: "/docs/2026-10_social-venture-hackathon-grandprize-cert.pdf",
              isExternal: true,
            },
          ],
          details: {
            why: "Approached local Daejeon small-business and community challenges with data/AI analysis instead of intuition.",
            role: "Team M.T Machining (4 members: Jeongho Son, Junghoon Yoo, Changhyeon Oh, Sujin Lee) — system architecture and core logic.",
            decision: "Streamlined the flow from local trend collection to actionable analysis to finish a solid demo on schedule.",
            result: "Won 1st Place Grand Prize (Daejeon Univ.-Industry Council President's Award, Cert. No. 2026-012).",
            learning: "Linking live local market datasets and user validation metrics would strengthen commercialization readiness.",
          },
        },
        {
          year: "2025 – 2026",
          category: "IoT · AI",
          title: "COSS Intelligent IoT Hackathon (1st & 2nd) · CO-SHOW · KETI Mobius Challenge",
          award: "Participant",
          organizer: "IoT Innovation & Convergence University Group (COSS) · KETI / IoT Forum",
          description:
            "Developed AI/IoT convergence prototypes integrating MCU/edge sensor nodes with the oneM2M (Mobius) standard IoT platform across hackathons and open-platform challenges.",
        },
      ],
    },
    skills: {
      sectionTitle: "08. Technical Skills",
      groups: [
        {
          category: "Languages",
          items: ["Python", "TypeScript", "JavaScript", "SQL (Basic)", "C / C++ (Basic · Arduino)"],
        },
        {
          category: "Frontend / Web",
          items: ["React", "Tailwind CSS", "HTML / CSS"],
        },
        {
          category: "Backend & Infra",
          items: ["FastAPI", "Docker", "Linux / Ubuntu", "GitHub Actions", "Google Apps Script"],
        },
        {
          category: "AI & Data",
          items: ["PyTorch (Basic)", "OpenCV", "Pandas", "NumPy"],
        },
        {
          category: "Tools",
          items: ["Git / GitHub", "VS Code"],
        },
      ],
    },
  },
};

// 소셜 및 연락처 링크 목록
export const socials = [
  {
    name: "Email",
    url: "mailto:och7905@naver.com",
    icon: Mail,
    label: "Email",
  },
  {
    name: "GitHub",
    url: "https://github.com/och7905",
    icon: GithubIcon,
    label: "GitHub",
  },
  {
    name: "ORCID",
    url: "https://orcid.org/0009-0001-7652-309X",
    icon: OrcidIcon,
    label: "0009-0001-7652-309X",
  },
  {
    name: "Study Blog",
    url: "https://blog.naver.com/och7905",
    icon: BlogIcon,
    label: "Naver Blog",
  },
  {
    name: "Activities Instagram",
    url: "https://www.instagram.com/pile_up_snow",
    icon: InstagramIcon,
    label: "@pile_up_snow",
  },
];

export const commonSocials = socials;

// 기존 단일 portfolioData 참조 호환용 객체
export const portfolioData = {
  ...portfolioDataByLang,
  socials,
};

// ============================================================================
// 3. 인쇄 / PDF 다운로드 전용 표준 학술 & Tech CV 컴포넌트 (Print-Only)
// ============================================================================
export function PrintableCV({
  data,
  socials,
  language,
}: {
  data: (typeof portfolioDataByLang)["ko"];
  socials: typeof commonSocials;
  language: Language;
}) {
  const sectionHeadings = {
    ko: {
      summary: "연구 관심사 및 요약 (Summary & Research Interests)",
      education: "학력 (Education)",
      experience: "연구 및 개발 활동 경력 (Research & Experience)",
      projects: "주요 프로젝트 (Projects)",
      publications: "논문 및 학술 연구 성과 (Publications)",
      honors: "장학 수혜 내역 (Scholarships)",
      competitions: "경진대회 및 해커톤 (Competitions & Hackathons)",
      skills: "기술 역량 및 도구 (Technical Skills)",
    },
    ja: {
      summary: "研究関心・要約 (Summary & Research Interests)",
      education: "学歴 (Education)",
      experience: "研究・開発活動経歴 (Research & Experience)",
      projects: "主要プロジェクト (Projects)",
      publications: "論文・研究成果 (Publications)",
      honors: "奨学金受給内訳 (Scholarships)",
      competitions: "コンペティション・ハッカソン (Competitions)",
      skills: "技術スタック・ツール (Technical Skills)",
    },
    en: {
      summary: "Summary & Research Interests",
      education: "Education",
      experience: "Research & Development Experience",
      projects: "Projects",
      publications: "Publications",
      honors: "Scholarships",
      competitions: "Competitions & Hackathons",
      skills: "Technical Skills",
    },
  }[language];

  const detailLabels = {
    ko: {
      why: "배경",
      role: "역할",
      decision: "해결",
      result: "결과",
      learning: "회고",
    },
    ja: {
      why: "背景",
      role: "役割",
      decision: "解決",
      result: "結果",
      learning: "学び",
    },
    en: {
      why: "Context",
      role: "Role",
      decision: "Action",
      result: "Result",
      learning: "Lesson",
    },
  }[language];

  const renderPrintDetails = (details?: ArchiveDetails) => {
    if (!details) return null;
    const rows = (
      [
        ["why", details.why],
        ["role", details.role],
        ["decision", details.decision],
        ["result", details.result],
        ["learning", details.learning],
      ] as const
    ).filter(([, value]) => Boolean(value && value.trim()));
    if (rows.length === 0) return null;

    return (
      <div className="mt-1 pl-2 border-l border-zinc-400 space-y-0.5 text-[9.5px] text-zinc-800 leading-snug">
        {rows.map(([field, value]) => (
          <p key={field}>
            <span className="font-bold text-black">{detailLabels[field]}: </span>
            <span>{value}</span>
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="hidden print:block w-full max-w-[210mm] mx-auto bg-white text-black p-0 antialiased font-sans text-xs leading-normal">
      {/* -------------------------------------------------------------
          CV HEADER
          ------------------------------------------------------------- */}
      <header className="border-b-2 border-black pb-3 mb-4">
        <div className="flex justify-between items-baseline">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-black">
              {data.personal.name}
              {data.personal.nameSub && (
                <span className="text-sm font-semibold text-zinc-700 ml-2">
                  ({data.personal.nameSub})
                </span>
              )}
            </h1>
            <p className="text-xs font-semibold text-zinc-900 mt-1">
              {data.personal.title} · {data.personal.affiliation} {data.personal.lab && `· ${data.personal.lab}`}
            </p>
            <p className="text-[11px] text-zinc-700">
              {data.personal.department} · {data.personal.location}
            </p>
          </div>
          <div className="text-right text-[10px] space-y-0.5 text-zinc-800">
            <p className="font-bold text-black">Curriculum Vitae</p>
            <p className="text-zinc-600">Updated: {new Date().getFullYear()}</p>
          </div>
        </div>

        {/* Contacts & Social Links (인쇄 시 URL 텍스트 가독성 확보) */}
        <div className="mt-2.5 pt-2 border-t border-zinc-300 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-zinc-800 font-medium">
          <div>
            <span className="font-bold text-black">Email: </span>
            <span className="text-black">{data.personal.email}</span>
          </div>
          {socials.map((s) => {
            if (s.name === "Email") return null;
            const displayUrl = s.url.replace(/^https?:\/\/(www\.)?/, "");
            return (
              <div key={s.name}>
                <span className="font-bold text-black">{s.label || s.name}: </span>
                <span className="text-zinc-800">{displayUrl}</span>
              </div>
            );
          })}
        </div>
      </header>

      {/* -------------------------------------------------------------
          01. SUMMARY & RESEARCH INTERESTS
          ------------------------------------------------------------- */}
      <section className="mb-4 break-inside-avoid">
        <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
          {sectionHeadings.summary}
        </h2>
        <div className="space-y-1.5 text-zinc-900 text-[11px] leading-relaxed text-left">
          {data.about.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------
          02. EDUCATION
          ------------------------------------------------------------- */}
      <section className="mb-4">
        <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
          {sectionHeadings.education}
        </h2>
        <div className="space-y-2">
          {data.education.items.map((edu: EducationItem, idx: number) => (
            <div key={idx} className="break-inside-avoid grid grid-cols-[105px_1fr] gap-2 items-baseline">
              <span className="text-[10.5px] font-semibold text-zinc-700 tabular-nums">
                {edu.period}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[11px] font-bold text-black">{edu.degree}</span>
                  <span className="text-[11px] font-semibold text-zinc-800">· {edu.institution}</span>
                  {edu.lab && <span className="text-[10px] font-semibold text-zinc-700">({edu.lab})</span>}
                  <span className="text-[10px] text-zinc-600">[{edu.location}]</span>
                </div>
                {edu.description && (
                  <p className="text-[10px] text-zinc-700 mt-0.5 leading-snug">{edu.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------
          03. RESEARCH & LEADERSHIP EXPERIENCE
          ------------------------------------------------------------- */}
      <section className="mb-4">
        <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
          {sectionHeadings.experience}
        </h2>
        <div className="space-y-2.5">
          {data.experience.items.map((exp: ExperienceItem, idx: number) => (
            <div key={idx} className="break-inside-avoid grid grid-cols-[105px_1fr] gap-2 items-baseline">
              <span className="text-[10.5px] font-semibold text-zinc-700 tabular-nums">
                {exp.period}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[11px] font-bold text-black">{exp.role}</span>
                  <span className="text-[11px] font-semibold text-zinc-800">@ {exp.institution}</span>
                  {exp.lab && <span className="text-[10px] font-semibold text-zinc-700">({exp.lab})</span>}
                  {exp.certNo && <span className="text-[10px] font-semibold text-zinc-700">({exp.certNo})</span>}
                  {exp.badges?.map((b: string, bIdx: number) => (
                    <span key={bIdx} className="text-[10px] font-semibold text-zinc-700">[{b}]</span>
                  ))}
                </div>
                <p className="text-[10px] text-zinc-700 mt-0.5 leading-snug">{exp.description}</p>
                {renderPrintDetails(exp.details)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------
          04. PROJECTS
          ------------------------------------------------------------- */}
      <section className="mb-4">
        <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
          {sectionHeadings.projects}
        </h2>
        <div className="space-y-2">
          {data.projects.items.map((proj: ProjectItem, idx: number) => (
            <div key={idx} className="break-inside-avoid grid grid-cols-[105px_1fr] gap-2 items-baseline">
              <span className="text-[10.5px] font-semibold text-zinc-700 tabular-nums">
                {proj.period}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[11px] font-bold text-black">{proj.title}</span>
                  {proj.subtitle && (
                    <span className="text-[10px] font-semibold text-zinc-700">({proj.subtitle})</span>
                  )}
                  {proj.badges?.map((b: string, bIdx: number) => (
                    <span key={bIdx} className="text-[10px] font-semibold text-zinc-700">[{b}]</span>
                  ))}
                </div>
                <p className="text-[10px] text-zinc-700 mt-0.5 leading-snug">{proj.description}</p>
                {proj.githubUrl && (
                  <p className="text-[9.5px] text-zinc-600 mt-0.5">
                    {proj.githubUrl.replace(/^https?:\/\//, "")}
                  </p>
                )}
                {proj.inquiryLabel && (
                  <p className="text-[9.5px] font-semibold text-zinc-700 mt-0.5">
                    {proj.inquiryLabel} · och7905@naver.com
                  </p>
                )}
                {proj.inquiryNote && (
                  <p className="text-[9px] text-zinc-600 mt-0.5 leading-snug">{proj.inquiryNote}</p>
                )}
                {renderPrintDetails(proj.details)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------
          05. PUBLICATIONS (if any)
          ------------------------------------------------------------- */}
      {data.publications.items.length > 0 && (
        <section className="mb-4 break-inside-avoid">
          <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
            {sectionHeadings.publications}
          </h2>
          <div className="space-y-2">
            {data.publications.items.map((pub, idx) => (
              <div key={idx} className="text-[11px]">
                <p className="font-bold text-black">{pub.title}</p>
                <p className="text-[10px] text-zinc-800">{pub.authors.join(", ")}</p>
                <p className="text-[10px] italic text-zinc-700">{pub.venue}, {pub.year}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* -------------------------------------------------------------
          05. SCHOLARSHIPS
          ------------------------------------------------------------- */}
      <section className="mb-4">
        <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
          {sectionHeadings.honors}
        </h2>
        <div className="space-y-2">
          {data.honors.items.map((honor, idx) => (
            <div key={idx} className="break-inside-avoid grid grid-cols-[105px_1fr] gap-2 items-baseline">
              <span className="text-[10.5px] font-semibold text-zinc-700 tabular-nums">
                {honor.year}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[11px] font-bold text-black">{honor.title}</span>
                  <span className="text-[10px] font-semibold text-zinc-700">({honor.issuer})</span>
                </div>
                {honor.description && (
                  <p className="text-[10px] text-zinc-700 mt-0.5 leading-snug">{honor.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------
          06. COMPETITIONS & HACKATHONS
          ------------------------------------------------------------- */}
      <section className="mb-4">
        <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
          {sectionHeadings.competitions}
        </h2>
        <div className="space-y-2">
          {data.competitions.featured && (
            <div className="break-inside-avoid grid grid-cols-[105px_1fr] gap-2 items-baseline pb-2 mb-1 border-b border-zinc-200">
              <span className="text-[10.5px] font-bold text-black tabular-nums">
                {data.competitions.featured.year}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[11px] font-extrabold text-black">{data.competitions.featured.title}</span>
                  <span className="text-[10px] font-bold text-black">[{data.competitions.featured.badge}]</span>
                </div>
                <p className="text-[10px] font-semibold text-zinc-700">{data.competitions.featured.issuer}</p>
                <p className="text-[10px] text-zinc-800 mt-0.5 leading-snug">{data.competitions.featured.roleSummary}</p>
              </div>
            </div>
          )}
          {data.competitions.items.map((comp: CompetitionItem, idx: number) => (
            <div key={idx} className="break-inside-avoid grid grid-cols-[105px_1fr] gap-2 items-baseline">
              <span className="text-[10.5px] font-semibold text-zinc-700 tabular-nums">
                {comp.year}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <span className="text-[11px] font-bold text-black">{comp.title}</span>
                  <span className="text-[10px] font-bold text-zinc-800">[{comp.award}]</span>
                </div>
                <p className="text-[10px] font-semibold text-zinc-700">{comp.organizer}</p>
                {comp.description && (
                  <p className="text-[10px] text-zinc-700 mt-0.5 leading-snug">{comp.description}</p>
                )}
                {renderPrintDetails(comp.details)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------
          07. TECHNICAL SKILLS
          ------------------------------------------------------------- */}
      <section className="mb-3 break-inside-avoid">
        <h2 className="text-[11px] font-bold text-black border-b border-black pb-0.5 mb-2">
          {sectionHeadings.skills}
        </h2>
        <div className="space-y-1 text-[10.5px]">
          {data.skills.groups.map((group, idx) => (
            <div key={idx} className="grid grid-cols-[135px_1fr] gap-2">
              <span className="font-bold text-zinc-900">{group.category}:</span>
              <span className="text-zinc-800">{group.items.join(" · ")}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// Google Drive 인페이지 폴더·이미지 썸네일 브라우저 컴포넌트
// ============================================================================
export function DriveFolderBrowser({
  rootFolderId,
  rootTitle,
  language,
}: {
  rootFolderId: string;
  rootTitle: string;
  language: Language;
}) {
  const [stack, setStack] = useState<Array<{ id: string; name: string }>>([
    { id: rootFolderId, name: rootTitle },
  ]);
  const [items, setItems] = useState<DriveFileItem[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [preview, setPreview] = useState<
    { kind: "image"; index: number } | { kind: "embed"; file: DriveFileItem } | null
  >(null);
  const cacheRef = useRef<Map<string, DriveFileItem[]>>(new Map());

  const currentFolder = stack[stack.length - 1];
  const folders = items.filter((f) => f.mimeType === DRIVE_FOLDER_MIME);
  const imageFiles = items.filter((f) => f.mimeType.startsWith("image/"));
  const otherFiles = items.filter(
    (f) => f.mimeType !== DRIVE_FOLDER_MIME && !f.mimeType.startsWith("image/")
  );

  // 루트 폴더가 바뀌면 초기화
  useEffect(() => {
    setStack([{ id: rootFolderId, name: rootTitle }]);
    setPreview(null);
  }, [rootFolderId, rootTitle]);

  // 현재 폴더 목록 조회 (Google Drive API v3)
  useEffect(() => {
    if (!GOOGLE_DRIVE_API_KEY) return;
    setPreview(null);

    const cached = cacheRef.current.get(currentFolder.id);
    if (cached) {
      setItems(cached);
      setStatus("success");
      return;
    }

    let cancelled = false;
    setStatus("loading");
    setErrorMsg("");

    const loadFolder = async () => {
      try {
        const q = encodeURIComponent(`'${currentFolder.id}' in parents and trashed = false`);
        const fields = encodeURIComponent(
          "files(id,name,mimeType,thumbnailLink,webViewLink,modifiedTime)"
        );
        const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&orderBy=folder,name&pageSize=100&key=${encodeURIComponent(
          GOOGLE_DRIVE_API_KEY
        )}`;
        const res = await fetch(url);
        if (!res.ok) {
          let detail = "";
          try {
            const errJson = await res.json();
            detail = errJson?.error?.message || "";
          } catch {}
          throw new Error(detail || `HTTP ${res.status}`);
        }
        const json = await res.json();
        const files: DriveFileItem[] = Array.isArray(json?.files) ? json.files : [];
        if (cancelled) return;
        cacheRef.current.set(currentFolder.id, files);
        setItems(files);
        setStatus("success");
      } catch (err: any) {
        if (cancelled) return;
        setStatus("error");
        setErrorMsg(
          err?.message ||
            (language === "ko"
              ? "폴더 내용을 불러오지 못했습니다."
              : language === "ja"
              ? "フォルダの内容を読み込めませんでした。"
              : "Failed to load folder contents.")
        );
      }
    };

    loadFolder();
    return () => {
      cancelled = true;
    };
  }, [currentFolder.id, language]);

  // 이미지 미리보기 중 좌/우 화살표 키 탐색
  useEffect(() => {
    if (!preview || preview.kind !== "image" || imageFiles.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setPreview({
          kind: "image",
          index: (preview.index - 1 + imageFiles.length) % imageFiles.length,
        });
      } else if (e.key === "ArrowRight") {
        setPreview({
          kind: "image",
          index: (preview.index + 1) % imageFiles.length,
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [preview, imageFiles.length]);

  // API 키가 설정되지 않은 경우 기존 임베드 목록으로 안전하게 폴백
  if (!GOOGLE_DRIVE_API_KEY) {
    return (
      <div className="flex-1 flex flex-col min-h-0">
        <div className="px-4 py-2 text-xs bg-zinc-50 dark:bg-zinc-900/70 border-b border-zinc-200 dark:border-zinc-800 shrink-0 text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>
            {language === "ko"
              ? "Google Drive 임베드 목록은 항목 클릭 시 새 탭으로 열립니다."
              : language === "ja"
              ? "Google Driveの埋め込み一覧は項目クリックで新しいタブに開きます。"
              : "Clicking an item in Google Drive's embedded list opens it in a new tab."}
          </span>
        </div>
        <div className="flex-1 w-full bg-white min-h-0">
          <iframe
            src={`https://drive.google.com/embeddedfolderview?id=${rootFolderId}#list`}
            title={rootTitle}
            sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </div>
    );
  }

  const labelBack =
    language === "ko" ? "목록으로" : language === "ja" ? "一覧に戻る" : "Back to list";
  const labelEmpty =
    language === "ko"
      ? "이 폴더에 표시할 항목이 없습니다."
      : language === "ja"
      ? "このフォルダに表示できる項目がありません。"
      : "This folder is empty.";
  const labelFolders =
    language === "ko" ? "폴더" : language === "ja" ? "フォルダ" : "Folders";
  const labelImages =
    language === "ko" ? "이미지" : language === "ja" ? "画像" : "Images";
  const labelFiles =
    language === "ko" ? "문서 · 파일" : language === "ja" ? "ドキュメント・ファイル" : "Files";
  const labelOpenDrive =
    language === "ko" ? "Drive에서 열기" : language === "ja" ? "Driveで開く" : "Open in Drive";

  // 단일 이미지 미리보기 화면
  if (preview && preview.kind === "image" && imageFiles[preview.index]) {
    const file = imageFiles[preview.index];
    return (
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 shrink-0">
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-zinc-700 hover:text-rose-600 dark:text-zinc-300 dark:hover:text-rose-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{labelBack}</span>
          </button>
          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 truncate min-w-0">
            {file.name}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
              {preview.index + 1} / {imageFiles.length}
            </span>
            {file.webViewLink && (
              <a
                href={file.webViewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors"
              >
                <span className="hidden sm:inline">{labelOpenDrive}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        <div className="relative flex-1 flex items-center justify-center overflow-auto overscroll-contain p-4 bg-zinc-100 dark:bg-zinc-950 min-h-0">
          {imageFiles.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setPreview({
                  kind: "image",
                  index: (preview.index - 1 + imageFiles.length) % imageFiles.length,
                })
              }
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 hover:bg-black/75 text-white transition-colors z-10 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <img
            src={getDriveThumbUrl(file, 1600)}
            alt={file.name}
            className="max-w-full max-h-full object-contain rounded-lg shadow-xl"
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.fallbackTried) {
                img.dataset.fallbackTried = "true";
                img.src = `https://drive.google.com/thumbnail?id=${file.id}&sz=w1600`;
              }
            }}
          />

          {imageFiles.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setPreview({
                  kind: "image",
                  index: (preview.index + 1) % imageFiles.length,
                })
              }
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 hover:bg-black/75 text-white transition-colors z-10 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // 문서·PDF·동영상 인페이지 미리보기 화면
  if (preview && preview.kind === "embed") {
    const file = preview.file;
    return (
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 shrink-0">
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-zinc-700 hover:text-rose-600 dark:text-zinc-300 dark:hover:text-rose-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{labelBack}</span>
          </button>
          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 truncate min-w-0">
            {file.name}
          </span>
          {file.webViewLink && (
            <a
              href={file.webViewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors shrink-0"
            >
              <span className="hidden sm:inline">{labelOpenDrive}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
        <div className="flex-1 w-full bg-white min-h-0">
          <iframe
            src={getDriveFilePreviewUrl(file)}
            title={file.name}
            allow="autoplay"
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </div>
    );
  }

  // 폴더 탐색 및 썸네일 그리드 화면
  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* 상단 브레드크럼 탐색 바 */}
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 shrink-0 overflow-x-auto">
        {stack.length > 1 && (
          <button
            type="button"
            onClick={() => setStack((prev) => prev.slice(0, -1))}
            aria-label="Go up one folder"
            className="p-1 rounded-md text-zinc-600 hover:text-rose-600 dark:text-zinc-300 dark:hover:text-rose-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        )}
        <nav className="flex items-center gap-1 text-xs min-w-0">
          {stack.map((crumb, idx) => {
            const isLast = idx === stack.length - 1;
            return (
              <React.Fragment key={crumb.id}>
                {idx > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                )}
                <button
                  type="button"
                  onClick={() => setStack((prev) => prev.slice(0, idx + 1))}
                  disabled={isLast}
                  className={`px-1.5 py-0.5 rounded truncate max-w-[200px] transition-colors ${
                    isLast
                      ? "font-bold text-zinc-900 dark:text-zinc-100 cursor-default"
                      : "text-zinc-600 hover:text-rose-600 dark:text-zinc-400 dark:hover:text-rose-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
                  }`}
                  title={crumb.name}
                >
                  {idx === 0
                    ? language === "ko"
                      ? "전체 폴더"
                      : language === "ja"
                      ? "ルート"
                      : "Root"
                    : crumb.name}
                </button>
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* 폴더/썸네일 그리드 본문 */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-5 min-h-0">
        {status === "loading" && (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <Loader2 className="w-6 h-6 animate-spin text-rose-500" />
            <span>
              {language === "ko"
                ? "폴더 내용을 불러오는 중..."
                : language === "ja"
                ? "フォルダを読み込み中..."
                : "Loading folder..."}
            </span>
          </div>
        )}

        {status === "error" && (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
            <AlertCircle className="w-8 h-8 text-rose-500" />
            <p className="text-sm text-zinc-700 dark:text-zinc-300 max-w-md">{errorMsg}</p>
          </div>
        )}

        {status === "success" && items.length === 0 && (
          <div className="py-16 text-center text-sm text-zinc-500 dark:text-zinc-400">
            {labelEmpty}
          </div>
        )}

        {status === "success" && folders.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
              {labelFolders} ({folders.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  type="button"
                  onClick={() => setStack((prev) => [...prev, { id: folder.id, name: folder.name }])}
                  className="group flex items-center gap-2.5 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 hover:bg-rose-50/60 dark:bg-zinc-900/70 dark:hover:bg-rose-500/10 hover:border-rose-300/80 dark:hover:border-rose-500/30 text-left transition-colors"
                >
                  <Folder className="w-5 h-5 text-rose-500 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 line-clamp-2 leading-snug">
                    {folder.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {status === "success" && imageFiles.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
              {labelImages} ({imageFiles.length})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {imageFiles.map((file, idx) => (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setPreview({ kind: "image", index: idx })}
                  className="group relative flex flex-col rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 hover:border-rose-400 dark:hover:border-rose-500/60 transition-colors text-left focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                    <img
                      src={getDriveThumbUrl(file, 480)}
                      alt={file.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-105"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (!img.dataset.fallbackTried) {
                          img.dataset.fallbackTried = "true";
                          img.src = `https://drive.google.com/thumbnail?id=${file.id}&sz=w480`;
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="px-2.5 py-1.5 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
                    <p
                      className="text-[11px] font-medium text-zinc-800 dark:text-zinc-200 truncate"
                      title={file.name}
                    >
                      {file.name}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {status === "success" && otherFiles.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
              {labelFiles} ({otherFiles.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {otherFiles.map((file) =>
                isDriveEmbeddableFile(file.mimeType) ? (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => setPreview({ kind: "embed", file })}
                    className="group flex items-center gap-2.5 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/70 dark:hover:bg-zinc-800 text-left transition-colors"
                  >
                    <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                    <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate">
                      {file.name}
                    </span>
                  </button>
                ) : (
                  <a
                    key={file.id}
                    href={file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/70 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-zinc-500 shrink-0" />
                      <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate">
                        {file.name}
                      </span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  </a>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 4. 방문자 통계 컴포넌트: VisitorCounter (Supabase DB 기반 Today & Total 집계)
// ============================================================================
const SUPABASE_URL: string =
  import.meta.env.VITE_SUPABASE_URL || "";

const SUPABASE_ANON_KEY: string =
  import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

export function VisitorCounter() {
  const [counts, setCounts] = useState<{ today: number | null; total: number | null }>({
    today: null,
    total: null,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const client = supabase;
    if (!client) {
      console.warn("[VisitorCounter] Supabase 환경변수가 설정되지 않아 기본 카운트를 표시합니다.");
      setCounts({ today: 1, total: 1 });
      return;
    }

    const todayKey = new Date().toISOString().slice(0, 10);
    let alreadyVisitedToday = false;
    try {
      const lastVisitDate = localStorage.getItem("portfolio_last_visit_date");
      alreadyVisitedToday = lastVisitDate === todayKey;
    } catch {
      alreadyVisitedToday = false;
    }

    const syncVisitors = async () => {
      try {
        // 1. 현재 total 및 todayKey 데이터 조회
        const { data, error } = await client
          .from("site_visitors")
          .select("id, count")
          .in("id", ["total", todayKey]);

        if (error) {
          console.error("[VisitorCounter] Supabase select error:", error.message);
          setCounts({ today: 1, total: 1 });
          return;
        }

        const totalRow = data?.find((r) => r.id === "total");
        const todayRow = data?.find((r) => r.id === todayKey);

        const currentTotal = totalRow?.count ? Number(totalRow.count) : 0;
        const currentToday = todayRow?.count ? Number(todayRow.count) : 0;

        if (!alreadyVisitedToday) {
          // 오늘 첫 방문: 카운트 +1 증가 후 upsert 및 당일 방문 일자 기록
          const nextTotal = currentTotal + 1;
          const nextToday = currentToday + 1;

          const { error: upsertErr } = await client.from("site_visitors").upsert([
            { id: "total", count: nextTotal },
            { id: todayKey, count: nextToday },
          ]);

          if (upsertErr) {
            console.error("[VisitorCounter] Supabase upsert error:", upsertErr.message);
          }

          try {
            localStorage.setItem("portfolio_last_visit_date", todayKey);
            sessionStorage.setItem("visited_session", "true");
          } catch {}

          setCounts({ total: nextTotal, today: nextToday });
        } else {
          // 오늘 이미 방문한 사용자: 단순 조회 수치 유지 (중복 증가 방지)
          setCounts({
            total: Math.max(1, currentTotal),
            today: Math.max(1, currentToday),
          });
        }
      } catch (err: any) {
        console.error("[VisitorCounter] Unexpected Supabase error:", err?.message || err);
        setCounts((prev) => ({
          total: prev.total ?? 1,
          today: prev.today ?? 1,
        }));
      }
    };

    syncVisitors();

    // 2. 기기 간 실시간 동기화 (Supabase Realtime Channel)
    let channel: any = null;
    try {
      channel = client
        .channel("site_visitors_realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "site_visitors" },
          (payload) => {
            const row = payload.new as { id?: string; count?: number | string };
            if (row && typeof row.id === "string") {
              const val = Number(row.count);
              if (!isNaN(val)) {
                if (row.id === "total") {
                  setCounts((prev) => ({ ...prev, total: val }));
                } else if (row.id === todayKey) {
                  setCounts((prev) => ({ ...prev, today: val }));
                }
              }
            }
          }
        )
        .subscribe();
    } catch (e) {
      console.warn("[VisitorCounter] Realtime subscription init notice:", e);
    }

    return () => {
      if (channel) {
        try {
          client.removeChannel(channel);
        } catch {}
      }
    };
  }, []);

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 hover:bg-zinc-200/60 dark:bg-zinc-900/70 dark:hover:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-800 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 shadow-xs transition-colors select-none cursor-default"
      title="사이트 방문자 수 (Today / Total Views)"
    >
      <div className="flex items-center gap-1.5">
        <Users className="w-3 h-3 text-zinc-500 dark:text-zinc-400 shrink-0" />
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
        </span>
        <span className="font-semibold text-zinc-800 dark:text-zinc-200 tracking-tight">Visitors</span>
      </div>

      <span className="text-zinc-300 dark:text-zinc-700">·</span>

      <span className="inline-flex items-baseline gap-1">
        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">Today</span>
        <span className="text-black dark:text-zinc-100 font-semibold tabular-nums">
          {counts.today !== null ? counts.today.toLocaleString() : "-"}
        </span>
      </span>

      <span className="text-zinc-300 dark:text-zinc-700">·</span>

      <span className="inline-flex items-baseline gap-1">
        <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">Total</span>
        <span className="text-black dark:text-zinc-100 font-semibold tabular-nums">
          {counts.total !== null ? counts.total.toLocaleString() : "-"}
        </span>
      </span>
    </div>
  );
}

// ============================================================================
// 5. 메인 컴포넌트: AcademicPortfolio
// ============================================================================
export default function AcademicPortfolio() {
  const [language, setLanguage] = useState<Language>("ko");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<"all" | "ai" | "web" | "tools">("all");
  const [viewerItem, setViewerItem] = useState<ViewerItem | null>(null);
  const [readmeState, setReadmeState] = useState<{
    status: "idle" | "loading" | "success" | "error";
    html: string;
    branch?: string;
    error?: string;
  }>({ status: "idle", html: "" });
  const readmeCacheRef = useRef<Map<string, { html: string; branch: string }>>(new Map());
  const viewerBackdropRef = useRef<HTMLDivElement | null>(null);

  const openLinkInViewer = (
    e: React.MouseEvent<HTMLAnchorElement>,
    rawUrl: string,
    title: string
  ) => {
    const item = getViewerItemFromLink(rawUrl, title);
    if (!item) return;
    e.preventDefault();
    setViewerItem(item);
  };
  const [expandedSections, setExpandedSections] = useState<{
    experience: boolean;
    projects: boolean;
    competitions: boolean;
  }>({
    experience: false,
    projects: false,
    competitions: false,
  });
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});

  const toggleDetails = (key: string) => {
    setExpandedDetails((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const detailLabelsByLang = {
    ko: {
      open: "상세 회고 보기",
      close: "상세 회고 접기",
      why: "배경",
      role: "역할",
      decision: "해결",
      result: "결과",
      learning: "회고",
    },
    ja: {
      open: "詳細・振り返りを見る",
      close: "詳細・振り返りを閉じる",
      why: "背景",
      role: "役割",
      decision: "解決",
      result: "結果",
      learning: "学び",
    },
    en: {
      open: "View Details & Notes",
      close: "Hide Details",
      why: "Context",
      role: "Role",
      decision: "Action",
      result: "Result",
      learning: "Lesson",
    },
  } as const;

  const renderArchiveDetails = (key: string, details?: ArchiveDetails) => {
    if (!details) return null;
    const labels = detailLabelsByLang[language];
    const rows = (
      [
        ["why", details.why],
        ["role", details.role],
        ["decision", details.decision],
        ["result", details.result],
        ["learning", details.learning],
      ] as const
    ).filter(([, value]) => Boolean(value && value.trim()));
    if (rows.length === 0) return null;

    const isOpen = Boolean(expandedDetails[key]);
    const panelId = `details-${key}`;

    return (
      <div className="pt-2">
        <button
          type="button"
          onClick={() => toggleDetails(key)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold text-zinc-700 hover:text-rose-600 bg-zinc-100/80 hover:bg-rose-50 border border-zinc-200 hover:border-rose-200 dark:text-zinc-300 dark:hover:text-rose-400 dark:bg-zinc-900/80 dark:hover:bg-rose-500/10 dark:border-zinc-700/80 dark:hover:border-rose-500/30 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
        >
          <span>{isOpen ? labels.close : labels.open}</span>
          {isOpen ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        {isOpen && (
          <dl
            id={panelId}
            className="mt-2.5 pl-3.5 pr-3 py-3 border-l-2 border-rose-500/70 bg-zinc-50 dark:bg-zinc-900/70 rounded-r-xl space-y-2 text-xs sm:text-sm"
          >
            {rows.map(([field, value]) => (
              <div
                key={field}
                className="grid grid-cols-1 sm:grid-cols-[56px_1fr] gap-0.5 sm:gap-3 items-baseline"
              >
                <dt className="font-bold text-rose-600 dark:text-rose-400 text-xs">
                  {labels[field]}
                </dt>
                <dd className="text-zinc-800 dark:text-zinc-300 leading-relaxed font-normal">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    );
  };

  const toggleSection = (key: "experience" | "projects" | "competitions") => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderAccordionToggle = (
    key: "experience" | "projects" | "competitions",
    totalCount: number
  ) => {
    if (totalCount <= 4) return null;
    const isExpanded = expandedSections[key];
    const remaining = totalCount - 4;
    const label = isExpanded
      ? language === "ko"
        ? "접기"
        : language === "ja"
        ? "折りたたむ"
        : "Show Less"
      : language === "ko"
      ? `더보기 (+${remaining}개 항목)`
      : language === "ja"
      ? `もっと見る (+${remaining}件)`
      : `Show More (+${remaining} items)`;

    return (
      <div className="pt-3 flex justify-center sm:justify-start">
        <button
          type="button"
          onClick={() => toggleSection(key)}
          aria-expanded={isExpanded}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border border-zinc-200 dark:border-zinc-700/80 bg-zinc-50 hover:bg-rose-50 text-zinc-700 hover:text-rose-600 hover:border-rose-200 dark:bg-zinc-900/70 dark:hover:bg-rose-500/10 dark:text-zinc-300 dark:hover:text-rose-400 dark:hover:border-rose-500/30 transition-all duration-200 shadow-xs"
        >
          <span>{label}</span>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    );
  };

  // 현재 선택된 언어의 데이터
  const data = portfolioDataByLang[language];

  // ESC 키로 인페이지 뷰어 모달 닫기, 배경 스크롤 잠금 및 모바일 visualViewport 동기화
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setViewerItem(null);
      }
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const vv = window.visualViewport;
    const syncViewport = () => {
      const el = viewerBackdropRef.current;
      if (!el || !vv) return;
      if (vv.scale > 1.01) return;
      el.style.top = `${Math.max(0, Math.round(vv.offsetTop))}px`;
      el.style.height = `${Math.round(vv.height)}px`;
      el.style.bottom = "auto";
    };
    const clearViewportStyle = () => {
      const el = viewerBackdropRef.current;
      if (!el) return;
      el.style.top = "";
      el.style.height = "";
      el.style.bottom = "";
    };
    if (viewerItem) {
      window.addEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      syncViewport();
      vv?.addEventListener("resize", syncViewport);
      vv?.addEventListener("scroll", syncViewport);
      window.addEventListener("resize", syncViewport);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      vv?.removeEventListener("resize", syncViewport);
      vv?.removeEventListener("scroll", syncViewport);
      window.removeEventListener("resize", syncViewport);
      clearViewportStyle();
    };
  }, [viewerItem]);

  // GitHub README 실시간 로드 및 메모리 캐싱
  useEffect(() => {
    if (!viewerItem || viewerItem.kind !== "readme") {
      setReadmeState({ status: "idle", html: "" });
      return;
    }

    const cacheKey = `${viewerItem.owner}/${viewerItem.repo}`;
    const cached = readmeCacheRef.current.get(cacheKey);
    if (cached) {
      setReadmeState({ status: "success", html: cached.html, branch: cached.branch });
      return;
    }

    let cancelled = false;
    setReadmeState({ status: "loading", html: "" });

    const fetchReadme = async () => {
      const branchesToTry: string[] = ["main", "master"];
      const fileNames = ["README.md", "readme.md"];

      const tryFetch = async (branch: string): Promise<{ text: string; branch: string } | null> => {
        for (const name of fileNames) {
          try {
            const res = await fetch(
              `https://raw.githubusercontent.com/${viewerItem.owner}/${viewerItem.repo}/${branch}/${name}`
            );
            if (res.ok) {
              return { text: await res.text(), branch };
            }
          } catch {
            // 다음 후보 시도
          }
        }
        return null;
      };

      let found: { text: string; branch: string } | null = null;
      for (const branch of branchesToTry) {
        found = await tryFetch(branch);
        if (found) break;
      }

      if (!found) {
        try {
          const metaRes = await fetch(
            `https://api.github.com/repos/${viewerItem.owner}/${viewerItem.repo}`
          );
          if (metaRes.ok) {
            const meta = await metaRes.json();
            if (meta?.default_branch && !branchesToTry.includes(meta.default_branch)) {
              found = await tryFetch(meta.default_branch);
            }
          }
        } catch {
          // 폴백 실패 시 오류 안내
        }
      }

      if (cancelled) return;

      if (!found) {
        setReadmeState({
          status: "error",
          html: "",
          error:
            language === "ko"
              ? "저장소의 README.md를 불러오지 못했습니다. 비공개 저장소이거나 네트워크가 제한되었을 수 있습니다."
              : language === "ja"
              ? "リポジトリの README.md を読み込めませんでした。非公開リポジトリまたはネットワーク制限の可能性があります。"
              : "Could not load README.md from this repository. It may be private or unreachable.",
        });
        return;
      }

      const safeHtml = renderGitHubReadmeToSafeHtml(
        found.text,
        viewerItem.owner,
        viewerItem.repo,
        found.branch
      );
      readmeCacheRef.current.set(cacheKey, { html: safeHtml, branch: found.branch });
      setReadmeState({ status: "success", html: safeHtml, branch: found.branch });
    };

    fetchReadme();
    return () => {
      cancelled = true;
    };
  }, [viewerItem, language]);

  // 1) 테마 및 언어 로컬스토리지 초기화
  useEffect(() => {
    // 언어 복원
    const savedLang = localStorage.getItem("academic-portfolio-lang") as Language | null;
    if (savedLang && (savedLang === "ko" || savedLang === "ja" || savedLang === "en")) {
      setLanguage(savedLang);
    } else {
      // 브라우저 기본 언어 감지
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith("ja")) {
        setLanguage("ja");
      } else if (browserLang.startsWith("ko")) {
        setLanguage("ko");
      } else {
        setLanguage("en");
      }
    }

    // 다크모드 기본 우선 복원 ('light'로 명시된 경우만 라이트 모드 전환, 첫 방문/null/dark는 다크 모드 유지)
    const savedTheme = localStorage.getItem("academic-portfolio-theme");
    if (savedTheme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
      localStorage.setItem("academic-portfolio-theme", "dark");
    }
  }, []);

  // 2) isDarkMode 상태가 바뀔 때마다 document.documentElement(HTML 태그)에 'dark' 클래스 연동
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("academic-portfolio-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("academic-portfolio-theme", "light");
    }
  }, [isDarkMode]);

  // 토글 함수
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  // 3) 언어 변경 처리
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("academic-portfolio-lang", lang);
    if (typeof window !== "undefined" && window.scrollY < 120) {
      setActiveSection("about");
    }
  };

  // 4) 절대 좌표 기반의 정밀 스크롤 스파이 (Scroll Spy)
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // 1. 최상단 영역 (소개 강제)
      if (scrollY < 120) {
        setActiveSection("about");
        return;
      }

      // 2. 최하단 영역 (기술 스택 강제 - 바닥에 닿았을 때 확실한 감지)
      if (scrollY + windowHeight >= docHeight - 80) {
        setActiveSection("skills");
        return;
      }

      // 3. 중간 섹션들 좌표 계산 (상단 오프셋 고려한 트리거 라인)
      const sectionIds = ["about", "education", "experience", "projects", "publications", "honors", "competitions", "skills"];
      const triggerOffset = scrollY + 220; // 상단 헤더 및 시선 위치 고려

      let currentSection = "about";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          if (el.offsetTop <= triggerOffset) {
            currentSection = id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    // 초기 마운트 및 언어 변경 시 즉시 1회 실행하여 올바른 활성 섹션 보정
    handleScrollSpy();

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("resize", handleScrollSpy, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
      window.removeEventListener("resize", handleScrollSpy);
    };
  }, [language]);

  // 5) 모바일 드로어 열림 시 body 스크롤 방지 및 ESC 키 닫기 이벤트 바인딩
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileNavOpen(false);
      }
    };
    if (isMobileNavOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMobileNavOpen]);

  // 6) 메뉴 클릭 시 즉각적인 하이라이트 반영 및 부드러운 스크롤
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // 7) CV 다운로드 및 인쇄 처리 (표준 브라우저 PDF 대화상자 호출)
  const handleDownloadCV = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  // 8) 본문 속 하이라이트 키워드 (링크가 있으면 하이퍼링크, 없으면 단순 강조) 렌더링 함수
  const renderParagraphWithHighlights = (
    paragraph: string,
    highlights: Array<{ keyword: string; url?: string }>
  ) => {
    if (!highlights || highlights.length === 0) return paragraph;
    const escapedKeywords = highlights
      .map((h) => h.keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .filter(Boolean)
      .join("|");
    if (!escapedKeywords) return paragraph;
    const regex = new RegExp(`(${escapedKeywords})`, "g");
    const parts = paragraph.split(regex);
    return parts.map((part, pIdx) => {
      const matched = highlights.find((h) => h.keyword === part);
      if (matched) {
        if (!matched.url) {
          return (
            <strong
              key={pIdx}
              className="font-bold text-zinc-950 dark:text-zinc-100"
            >
              {part}
            </strong>
          );
        }
        const isExternal = matched.url.startsWith("http");
        const targetUrl = matched.url;
        return (
          <a
            key={pIdx}
            href={targetUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            onClick={
              !isExternal && targetUrl.startsWith("#")
                ? (e) => scrollToSection(e, targetUrl.slice(1))
                : undefined
            }
            className="inline-flex items-baseline gap-1 font-bold text-rose-700 dark:text-rose-300 bg-rose-500/10 dark:bg-rose-500/15 px-1.5 py-0.5 rounded-md border border-rose-500/20 hover:border-rose-500/50 hover:bg-rose-500/20 dark:hover:bg-rose-500/25 transition-colors duration-200 cursor-pointer tracking-tight"
          >
            <span>{part}</span>
            {isExternal && (
              <ExternalLink className="w-3 h-3 ml-0.5 opacity-60 hover:opacity-100 transition-opacity inline shrink-0 self-center" />
            )}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <>
      {/* =================================================================
          1. 웹 브라우저 인터랙티브 화면 (인쇄 시 print:hidden 으로 숨김)
          ================================================================= */}
      <div
        className={`${isDarkMode ? "dark bg-zinc-950 text-white" : "bg-white text-black"} min-h-screen font-sans transition-colors duration-300 print:hidden selection:bg-rose-100 selection:text-rose-900 dark:selection:bg-rose-950/60 dark:selection:text-rose-200 antialiased`}
      >
        {/* 모바일 상단 고정 헤더 바 (lg 미만 화면에서 본문/배지 겹침 방지) */}
        <div className="fixed top-0 inset-x-0 z-50 lg:hidden h-14 px-4 flex items-center justify-between bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80">
          <span className="text-sm font-black tracking-tight text-black dark:text-white truncate">
            {data.personal.name}
          </span>
          <button
            type="button"
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 hover:border-rose-400 dark:hover:border-rose-500 transition-colors cursor-pointer flex items-center justify-center focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
            aria-label={isMobileNavOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileNavOpen ? <X className="w-5 h-5 text-rose-500" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* 모바일 네비게이션 드로어 오버레이 & 패널 */}
        <div
          className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
            isMobileNavOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* 반투명 딤 배경 */}
          <div
            className="absolute inset-0 bg-black/60 transition-opacity"
            onClick={() => setIsMobileNavOpen(false)}
            aria-hidden="true"
          ></div>

          {/* 우측 슬라이드 드로어 패널 */}
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            className={`absolute top-0 right-0 h-full w-[280px] max-w-[80vw] bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 p-6 pt-16 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out ${
              isMobileNavOpen ? "translate-x-0" : "translate-x-full"
            }`}
            aria-label="Mobile Navigation"
          >
            <div className="space-y-6">
              {/* 드로어 상단: 헤더 레이블 */}
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  {data.ui.navTitle}
                </span>
                <span className="text-[11px] text-rose-600 dark:text-rose-400 font-bold">
                  INDEX
                </span>
              </div>

              {/* 목차 리스트 */}
              <nav>
                <ul className="space-y-1.5">
                  {data.navigation
                    .filter((item) => item.id !== "publications" || data.publications.items.length > 0)
                    .map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          aria-current={isActive ? "true" : undefined}
                          onClick={(e) => {
                            scrollToSection(e, item.id);
                            setIsMobileNavOpen(false);
                          }}
                          className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                            isActive
                              ? "text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 translate-x-1"
                              : "text-zinc-800 dark:text-zinc-300 hover:text-rose-700 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/60"
                          }`}
                        >
                          <span>{item.label}</span>
                          <span
                            className={`h-2 w-2 rounded-full transition-opacity ${
                              isActive
                                ? "bg-rose-700 dark:bg-rose-400 scale-125"
                                : "opacity-0 group-hover:opacity-100 bg-zinc-400 dark:bg-zinc-600"
                            }`}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* 드로어 하단: 테마 모드 & CV 바로가기 편의 제공 */}
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold bg-zinc-100 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                <div className="flex items-center gap-2">
                  {isDarkMode ? (
                    <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <Moon className="w-4 h-4 text-zinc-600 shrink-0" />
                  )}
                  <span>{isDarkMode ? data.ui.lightMode : data.ui.darkMode}</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleDownloadCV();
                  setIsMobileNavOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border-2 border-rose-600 dark:border-rose-500 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white dark:hover:bg-rose-500 dark:hover:text-white transition-colors shadow-sm"
                aria-label="Download CV"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{data.ui.cvButton} PDF</span>
              </button>
            </div>
          </aside>
        </div>
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10 md:pt-20 md:pb-16 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 xl:gap-20">
          
          {/* =================================================================
              LEFT: STICKY SIDEBAR (데스크톱 280px 고정, 좌측 정렬)
              ================================================================= */}
          <aside className="w-full lg:w-[280px] shrink-0 text-left">
            <div className="lg:sticky lg:top-12 lg:h-[calc(100vh-6rem)] flex flex-col justify-between items-start text-left">
              
              <div className="space-y-6 w-full text-left flex flex-col items-start">

                {/* 상단 컨트롤 바: 언어 선택 콤팩트 캡슐 버튼 (KO / JA / EN) */}
                <div role="group" aria-label="Language selection" className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 shadow-xs">
                  <button
                    type="button"
                    onClick={() => handleLanguageChange("ko")}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none ${
                      language === "ko"
                        ? "bg-white dark:bg-zinc-900 text-rose-600 dark:text-rose-400 shadow-xs"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-white/60 dark:hover:bg-zinc-700/60"
                    }`}
                    aria-label="한국어로 변경 (Korean)"
                    aria-pressed={language === "ko"}
                  >
                    KO
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange("ja")}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none ${
                      language === "ja"
                        ? "bg-white dark:bg-zinc-900 text-rose-600 dark:text-rose-400 shadow-xs"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-white/60 dark:hover:bg-zinc-700/60"
                    }`}
                    aria-label="日本語に変更 (Japanese)"
                    aria-pressed={language === "ja"}
                  >
                    JA
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange("en")}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none ${
                      language === "en"
                        ? "bg-white dark:bg-zinc-900 text-rose-600 dark:text-rose-400 shadow-xs"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-white/60 dark:hover:bg-zinc-700/60"
                    }`}
                    aria-label="Switch to English"
                    aria-pressed={language === "en"}
                  >
                    EN
                  </button>
                </div>

                {/* 프로필 이미지 (모서리 둥근 사각형, 좌측 정렬) */}
                <div className="relative group w-36 h-36 rounded-2xl overflow-hidden ring-1 ring-zinc-200 dark:ring-zinc-800 shadow-md bg-zinc-100 dark:bg-zinc-800 shrink-0">
                  <img
                    src={getAssetUrl(data.personal.profileImage)}
                    alt={data.personal.name}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover grayscale-[5%] group-hover:grayscale-0 transition-opacity duration-300 "
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.fallbackTried) {
                        target.dataset.fallbackTried = "true";
                        target.src = "./profile.jpg";
                      }
                    }}
                  />
                </div>

                {/* 이름 및 직책/소속 정보 (좌측 정렬, 명확한 위계, 고대비 색상 적용) */}
                <div className="space-y-2 text-left w-full flex flex-col items-start">
                  <div className="flex flex-col items-start text-left">
                    <h1 className="text-3xl font-black tracking-tight text-black dark:text-white leading-tight">
                      {data.personal.name}
                    </h1>
                    <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {data.personal.nameSub}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
                    {data.personal.title}
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 font-medium">
                    {data.personal.department}
                    <br />
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {data.personal.affiliation}
                    </span>
                    {data.personal.lab && (
                      <span className="text-rose-600 dark:text-rose-400 ml-1 font-bold">
                        · {data.personal.lab}
                      </span>
                    )}
                  </p>
                </div>

                {/* 소셜 링크 & CV 버튼 행 (flex-wrap gap-2 items-center 완벽 좌측 정렬) */}
                <div className="flex flex-wrap items-center justify-start gap-2 pt-1 w-full text-left">
                  {commonSocials.map((social) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target={social.url.startsWith("http") ? "_blank" : undefined}
                        rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                        aria-label={social.name}
                        title={social.label || social.name}
                        className="p-2 rounded-xl text-zinc-600 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800/80 dark:hover:bg-zinc-700/80 transition-colors border border-zinc-200 dark:border-zinc-800 shadow-xs focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                      >
                        <IconComponent className="w-4 h-4" />
                      </a>
                    );
                  })}

                  {/* CV 버튼 (PDF 인쇄 / 다운로드 대화상자 즉시 호출) */}
                  <button
                    type="button"
                    onClick={handleDownloadCV}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border border-rose-600 dark:border-rose-500 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white dark:hover:bg-rose-500 dark:hover:text-white active:opacity-85 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 shadow-xs cursor-pointer focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                    title={language === "ko" ? "CV PDF 다운로드 / 인쇄" : language === "ja" ? "CV PDFダウンロード / 印刷" : "Download / Print CV (PDF)"}
                    aria-label="Download CV"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{data.ui.cvButton}</span>
                  </button>
                </div>

                {/* 데스크톱 세로 네비게이션 메뉴 */}
                <nav className="hidden lg:block pt-4 border-t border-zinc-200 dark:border-zinc-800 w-full text-left">
                  <p className="text-[10px] font-bold text-zinc-900 dark:text-zinc-400 mb-3">
                    {data.ui.navTitle}
                  </p>
                  <ul className="space-y-1 w-full">
                    {data.navigation
                      .filter((item) => item.id !== "publications" || data.publications.items.length > 0)
                      .map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            aria-current={isActive ? "true" : undefined}
                            onClick={(e) => scrollToSection(e, item.id)}
                            className={`group flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                              isActive
                                ? "text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 translate-x-1"
                                : "text-zinc-800 dark:text-zinc-400 hover:text-rose-700 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/60"
                            }`}
                          >
                            <span>{item.label}</span>
                            <span
                              className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                                isActive
                                  ? "bg-rose-700 dark:bg-rose-400 scale-125"
                                  : "opacity-0 group-hover:opacity-100 bg-zinc-600 dark:bg-zinc-400"
                              }`}
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              {/* 사이드바 최하단: 좌측 [다크/라이트모드 토글 버튼] & 우측 [지역 정보] */}
              <div className="pt-6 mt-6 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-black dark:text-zinc-200 w-full font-medium">
                {/* 좌측: 테마 모드 토글 버튼 */}
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="inline-flex items-center gap-2 text-xs font-bold p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                  aria-label="Toggle Dark Mode"
                  title={isDarkMode ? data.ui.lightMode : data.ui.darkMode}
                >
                  {isDarkMode ? (
                    <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <Moon className="w-4 h-4 text-black dark:text-zinc-300 shrink-0" />
                  )}
                  <span>{isDarkMode ? data.ui.lightMode : data.ui.darkMode}</span>
                </button>

                {/* 우측: MapPin + 지역 정보 */}
                <div className="flex items-center gap-1.5 text-right">
                  <MapPin className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" />
                  <span className="text-[11px] font-bold text-black dark:text-white">
                    {data.personal.location}
                  </span>
                </div>
              </div>

            </div>
          </aside>

          {/* =================================================================
              RIGHT: MAIN CONTENT AREA (우측 메인 콘텐츠)
              ================================================================= */}
          <main className="flex-1 min-w-0 space-y-16 lg:space-y-20 pb-32">
            {/* 마스터 아카이브 안내 배너 */}
            <div className="px-4 py-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {data.ui.archiveNotice}
            </div>

            {/* ---------------------------------------------------------------
                01. ABOUT ME
                --------------------------------------------------------------- */}
            <section id="about" className="scroll-mt-24">
              <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold mb-4 flex items-center gap-2">
                <User className="w-3.5 h-3.5" />
                <span>{data.about.sectionTitle}</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-900 dark:text-zinc-300">
                {data.about.introParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-zinc-900 dark:text-zinc-300 font-normal leading-relaxed">
                    {renderParagraphWithHighlights(paragraph, data.about.highlights)}
                  </p>
                ))}
              </div>
            </section>

            {/* ---------------------------------------------------------------
                02. EDUCATION
                --------------------------------------------------------------- */}
            <section id="education" className="scroll-mt-24">
              <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold mb-4 flex items-center gap-2">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{data.education.sectionTitle}</span>
              </h2>

              <div className="space-y-2">
                {data.education.items.map((edu, idx) => (
                  <div
                    key={idx}
                    className="group -mx-3.5 px-3.5 py-3 rounded-2xl transition-colors duration-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-700/50 grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-1 sm:gap-4 items-baseline"
                  >
                    <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 tabular-nums tracking-tight break-keep">
                      {edu.period}
                    </span>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-sm sm:text-base font-extrabold text-black dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                          {edu.degree}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-900 dark:text-zinc-200 font-semibold">
                        {edu.url ? (
                          <a
                            href={edu.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-rose-600 dark:hover:text-rose-400 hover:underline underline-offset-4 transition-colors group/link"
                          >
                            <span>{edu.institution}</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                          </a>
                        ) : (
                          <span>{edu.institution}</span>
                        )}
                        <span className="text-zinc-600 dark:text-zinc-400 ml-1.5 font-normal">
                          ({edu.location})
                        </span>
                      </p>
                      {edu.description && (
                        <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 pt-0.5 leading-relaxed font-normal">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ---------------------------------------------------------------
                03. EXPERIENCE
                --------------------------------------------------------------- */}
            <section id="experience" className="scroll-mt-24">
              <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold mb-4 flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{data.experience.sectionTitle}</span>
              </h2>

              <div className="space-y-2">
                {data.experience.items
                  .slice(0, expandedSections.experience ? undefined : 4)
                  .map((exp: ExperienceItem, idx: number) => (
                  <div
                    key={idx}
                    className="group -mx-3.5 px-3.5 py-3 rounded-2xl transition-colors duration-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-700/50 grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-1 sm:gap-4 items-baseline"
                  >
                    {exp.category ? (
                      <div className="flex sm:flex-col items-baseline gap-2 sm:gap-0.5 shrink-0">
                        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200 tracking-tight break-keep">
                          {exp.category}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-500 tabular-nums tracking-tight whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 tabular-nums tracking-tight whitespace-nowrap">
                        {exp.period}
                      </span>
                    )}
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-sm sm:text-base font-extrabold text-black dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                          {exp.role}
                        </h3>
                        {exp.url ? (
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 hover:underline underline-offset-4 transition-colors group/link"
                          >
                            <span>@ {exp.institution}</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                          </a>
                        ) : (
                          <span className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-300">
                            @ {exp.institution}
                          </span>
                        )}
                        {exp.lab && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 tracking-tight font-mono">
                            {exp.lab}
                          </span>
                        )}
                        {exp.certNo && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 tracking-tight font-mono">
                            {exp.certNo}
                          </span>
                        )}
                        {exp.badges?.map((badge: string, bIdx: number) => (
                          <span
                            key={bIdx}
                            className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 tracking-tight font-mono"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 leading-relaxed pt-0.5 font-normal">
                        {exp.description}
                      </p>
                      {renderArchiveDetails(`exp-${idx}`, exp.details)}
                      {(exp.docLinks || (exp.docLink ? [exp.docLink] : null)) && (
                        <div className="pt-2 flex flex-wrap items-center gap-2">
                          {(exp.docLinks || (exp.docLink ? [exp.docLink] : [])).map((doc, dIdx) => (
                            <a
                              key={dIdx}
                              href={getAssetUrl(doc.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => openLinkInViewer(e, doc.url, `${exp.role} - ${doc.label}`)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 dark:bg-zinc-800/70 dark:hover:bg-zinc-700/80 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/70 shadow-xs transition-colors duration-200 hover:-translate-y-0.5 group/chip"
                            >
                              <FileText className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 opacity-80 group-hover/chip:opacity-100 transition-opacity" />
                              <span>{doc.label}</span>
                              <ExternalLink className="w-3 h-3 opacity-60 group-hover/chip:opacity-100 transition-opacity" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {renderAccordionToggle("experience", data.experience.items.length)}
            </section>

            {/* ---------------------------------------------------------------
                04. PROJECTS
                --------------------------------------------------------------- */}
            <section id="projects" className="scroll-mt-24">
              <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold flex items-center gap-2">
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>{data.projects.sectionTitle}</span>
                </h2>
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Project categories">
                  {(
                    [
                      { key: "all", ko: "전체", ja: "すべて", en: "All" },
                      { key: "ai", ko: "AI·연구", ja: "AI・研究", en: "AI & Research" },
                      { key: "web", ko: "웹·서비스", ja: "Web・サービス", en: "Web & Apps" },
                      { key: "tools", ko: "도구·실험", ja: "ツール・実験", en: "Tools & OSS" },
                    ] as const
                  ).map((tab) => {
                    const count =
                      tab.key === "all"
                        ? data.projects.items.length
                        : data.projects.items.filter(
                            (p: ProjectItem) => getProjectFilterGroup(p) === tab.key
                          ).length;
                    const isActive = projectFilter === tab.key;
                    const tabLabel = language === "ko" ? tab.ko : language === "ja" ? tab.ja : tab.en;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setProjectFilter(tab.key)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${
                          isActive
                            ? "bg-rose-500 text-white border-rose-500 dark:bg-rose-500/90 dark:text-white dark:border-rose-500"
                            : "bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-900/70 dark:hover:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700/80"
                        }`}
                      >
                        <span>{tabLabel}</span>
                        <span className={isActive ? "opacity-90 font-mono" : "text-zinc-400 dark:text-zinc-500 font-mono"}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                {(() => {
                  const indexed = data.projects.items.map((proj: ProjectItem, origIdx: number) => ({
                    proj,
                    origIdx,
                  }));
                  const filtered =
                    projectFilter === "all"
                      ? indexed
                      : indexed.filter(({ proj }) => getProjectFilterGroup(proj) === projectFilter);
                  const visible =
                    projectFilter === "all" && !expandedSections.projects
                      ? filtered.slice(0, 4)
                      : filtered;
                  return visible.map(({ proj, origIdx }) => (
                    <div
                      key={origIdx}
                      className="group -mx-3.5 px-3.5 py-3 rounded-2xl transition-colors duration-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-700/50 grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-1 sm:gap-4 items-baseline"
                    >
                      {proj.category ? (
                        <div className="flex sm:flex-col items-baseline gap-2 sm:gap-0.5 shrink-0">
                          <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200 tracking-tight break-keep">
                            {proj.category}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-500 tabular-nums tracking-tight break-keep">
                            {proj.period}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 tabular-nums tracking-tight break-keep">
                          {proj.period}
                        </span>
                      )}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className="text-sm sm:text-base font-extrabold text-black dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                            {proj.title}
                          </h3>
                          {proj.subtitle && (
                            <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                              ({proj.subtitle})
                            </span>
                          )}
                          {proj.badges?.map((badge: string, bIdx: number) => (
                            <span
                              key={bIdx}
                              className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 tracking-tight font-mono"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 leading-relaxed pt-0.5 font-normal">
                          {proj.description}
                        </p>
                        {(proj.githubUrl || proj.inquiryLabel) && (
                          <div className="pt-2 flex flex-wrap items-center gap-2">
                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => openLinkInViewer(e, proj.githubUrl!, proj.title)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 dark:bg-zinc-800/70 dark:hover:bg-zinc-700/80 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/70 shadow-xs transition-colors duration-200 hover:-translate-y-0.5 group/chip"
                              >
                                <GithubIcon className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 opacity-80 group-hover/chip:opacity-100 transition-opacity" />
                                <span>{proj.githubLabel || "GitHub"}</span>
                                <ExternalLink className="w-3 h-3 opacity-60 group-hover/chip:opacity-100 transition-opacity" />
                              </a>
                            )}
                            {proj.inquiryLabel && (
                              <a
                                href={proj.inquiryUrl || "mailto:och7905@naver.com"}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 dark:text-rose-300 border border-rose-200/80 dark:border-rose-500/30 shadow-xs transition-colors duration-200 hover:-translate-y-0.5 group/chip"
                              >
                                <Mail className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 opacity-80 group-hover/chip:opacity-100 transition-opacity" />
                                <span>{proj.inquiryLabel}</span>
                                <ExternalLink className="w-3 h-3 opacity-60 group-hover/chip:opacity-100 transition-opacity" />
                              </a>
                            )}
                          </div>
                        )}
                        {proj.inquiryNote && (
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 pt-1 leading-relaxed">
                            {proj.inquiryNote}
                          </p>
                        )}
                        {renderArchiveDetails(`proj-${origIdx}`, proj.details)}
                      </div>
                    </div>
                  ));
                })()}
              </div>
              {projectFilter === "all" && renderAccordionToggle("projects", data.projects.items.length)}
            </section>

            {/* ---------------------------------------------------------------
                05. PUBLICATIONS (논문이 있을 때만 노출)
                --------------------------------------------------------------- */}
            {data.publications.items.length > 0 && (
              <section id="publications" className="scroll-mt-24">
                <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold mb-4 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{data.publications.sectionTitle}</span>
                </h2>

                <div className="space-y-4">
                  {data.publications.items.map((paper, idx) => (
                    <div
                      key={idx}
                      className="border-l-2 border-rose-500 dark:border-rose-500 pl-4 py-1.5 transition-transform duration-200 hover:translate-x-0.5"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-black dark:text-white leading-snug">
                        {paper.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-300 mt-1 font-normal">
                        {paper.authors.map((author, aIdx) => {
                          const isSelf =
                            author.includes("오창현") ||
                            author.toLowerCase().includes("changhyeon oh") ||
                            author.includes("オ・チャンヒョン");
                          return (
                            <span key={aIdx}>
                              {isSelf ? (
                                <span className="font-bold text-black dark:text-white underline underline-offset-4 decoration-rose-500/60">
                                  {author}
                                </span>
                              ) : (
                                author
                              )}
                              {aIdx < paper.authors.length - 1 && ", "}
                            </span>
                          );
                        })}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs">
                        <span className="italic text-zinc-600 dark:text-zinc-400 font-normal">
                          {paper.venue}, {paper.year}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ---------------------------------------------------------------
                05. SCHOLARSHIPS
                --------------------------------------------------------------- */}
            <section id="honors" className="scroll-mt-24">
              <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold mb-4 flex items-center gap-2">
                <Award className="w-3.5 h-3.5" />
                <span>{data.honors.sectionTitle.replace(/^06\./, data.publications.items.length > 0 ? "06." : "05.")}</span>
              </h2>

              <div className="space-y-2">
                {data.honors.items.map((honor: HonorItem, idx: number) => (
                  <div
                    key={idx}
                    className="group -mx-3.5 px-3.5 py-3 rounded-2xl transition-colors duration-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-700/50 grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-1 sm:gap-4 items-baseline"
                  >
                    {honor.category ? (
                      <div className="flex sm:flex-col items-baseline gap-2 sm:gap-0.5 shrink-0">
                        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200 tracking-tight break-keep">
                          {honor.category}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-500 tabular-nums tracking-tight break-keep">
                          {honor.year}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 tabular-nums tracking-tight break-keep">
                        {honor.year}
                      </span>
                    )}
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-base font-extrabold text-black dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                          {honor.title}
                        </h3>
                        {honor.badge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300/80 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/30 tracking-tight font-mono">
                            <Award className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                            <span>{honor.badge}</span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-300">
                        {honor.issuer}
                      </p>
                      {honor.description && (
                        <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 leading-relaxed font-normal">
                          {honor.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ---------------------------------------------------------------
                06. COMPETITIONS
                --------------------------------------------------------------- */}
            <section id="competitions" className="scroll-mt-24">
              <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold mb-4 flex items-center gap-2">
                <Trophy className="w-3.5 h-3.5" />
                <span>{data.competitions.sectionTitle.replace(/^07\./, data.publications.items.length > 0 ? "07." : "06.")}</span>
              </h2>

              <div className="space-y-2">
                {data.competitions.items
                  .slice(0, expandedSections.competitions ? undefined : 4)
                  .map((comp: CompetitionItem, idx: number) => (
                  <div
                    key={idx}
                    className="group -mx-3.5 px-3.5 py-3 rounded-2xl transition-colors duration-200 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 border border-transparent hover:border-zinc-200/80 dark:hover:border-zinc-700/50 grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-1 sm:gap-4 items-baseline"
                  >
                    {comp.category ? (
                      <div className="flex sm:flex-col items-baseline gap-2 sm:gap-0.5 shrink-0">
                        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200 tracking-tight break-keep">
                          {comp.category}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-500 tabular-nums tracking-tight break-keep">
                          {comp.year}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 tabular-nums tracking-tight break-keep">
                        {comp.year}
                      </span>
                    )}
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-sm sm:text-base font-extrabold text-black dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                          {comp.title}
                        </h3>
                        {comp.award && (() => {
                          const isGrand =
                            comp.award.includes("GRAND PRIZE") ||
                            comp.award.includes("대상") ||
                            comp.award.includes("大賞") ||
                            comp.award.includes("1위") ||
                            comp.award.includes("1st");
                          const isParticipant =
                            comp.award === "참가" ||
                            comp.award === "参加" ||
                            comp.award === "Participant";
                          return (
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] tracking-tight font-mono ${
                                isGrand
                                  ? "font-bold bg-rose-600 text-white dark:bg-rose-500 dark:text-white shadow-xs"
                                  : isParticipant
                                    ? "font-medium bg-zinc-100 text-zinc-600 border border-zinc-200 dark:bg-zinc-800/80 dark:text-zinc-400 dark:border-zinc-700/80"
                                    : "font-bold bg-rose-100 text-rose-800 border border-rose-300/80 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/30"
                              }`}
                            >
                              {!isParticipant && (
                                <Trophy
                                  className={`w-3 h-3 ${
                                    isGrand
                                      ? "text-white"
                                      : "text-rose-600 dark:text-rose-400"
                                  } shrink-0`}
                                />
                              )}
                              <span>{comp.award}</span>
                            </span>
                          );
                        })()}
                      </div>
                      {comp.titleSub && (
                        <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 leading-normal">
                          {comp.titleSub}
                        </p>
                      )}
                      <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-300">
                        {data.ui.organizerLabel} {comp.organizer}
                      </p>
                      {comp.description && (
                        <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-400 leading-relaxed pt-0.5 font-normal">
                          {comp.description}
                        </p>
                      )}
                      {renderArchiveDetails(`comp-${idx}`, comp.details)}

                      {/* 현장 사진 미디어 갤러리 */}
                      {comp.media && comp.media.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mt-3 pt-1">
                          {comp.media.map((item, mIdx) => (
                            <div
                              key={mIdx}
                              role="button"
                              tabIndex={0}
                              aria-label={`${item.caption} - 원본 사진 확대 보기`}
                              onClick={() =>
                                setViewerItem({
                                  kind: "image",
                                  title: item.caption,
                                  url: getAssetUrl(item.src),
                                  alt: item.alt,
                                })
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setViewerItem({
                                    kind: "image",
                                    title: item.caption,
                                    url: getAssetUrl(item.src),
                                    alt: item.alt,
                                  });
                                }
                              }}
                              className="group/img relative rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700/80 bg-zinc-100 dark:bg-zinc-800/80 cursor-zoom-in shadow-xs hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                            >
                              <div className="aspect-[16/10] overflow-hidden bg-zinc-900/10">
                                <img
                                  src={getAssetUrl(item.src)}
                                  alt={item.alt}
                                  className="w-full h-full object-cover object-center transition-opacity duration-300"
                                  loading="lazy"
                                />
                              </div>
                              {/* Hover Overlay */}
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 text-white text-xs font-semibold shadow-lg">
                                  <ZoomIn className="w-3.5 h-3.5 text-zinc-100" />
                                  <span>클릭하여 원본 확대</span>
                                </span>
                              </div>
                              {/* Caption Bar */}
                              <div className="px-3 py-2 bg-white/95 dark:bg-zinc-900/95 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                                <span className="font-semibold text-zinc-800 dark:text-zinc-200 truncate" title={item.caption}>
                                  {item.caption}
                                </span>
                                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono shrink-0 ml-2">
                                  원본 사진
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* 증빙 링크 칩 (공식 상장 사본 & 관련 보도기사) */}
                      {comp.links && comp.links.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-2">
                          {comp.links.map((link, lIdx) =>
                            link.disabled ? (
                              <span
                                key={lIdx}
                                title="증빙 자료 준비 중입니다"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-400 dark:text-zinc-500 bg-zinc-100/70 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 select-none"
                              >
                                <FileText className="w-3.5 h-3.5 opacity-50" />
                                <span>{link.label}</span>
                              </span>
                            ) : (
                              <a
                                key={lIdx}
                                href={getAssetUrl(link.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) =>
                                  openLinkInViewer(e, link.url, `${comp.title} - ${link.label}`)
                                }
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 dark:bg-zinc-800/70 dark:hover:bg-zinc-700/80 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/70 shadow-xs transition-colors duration-200 hover:-translate-y-0.5 group/chip"
                              >
                                <FileText className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 opacity-80 group-hover/chip:opacity-100 transition-opacity" />
                                <span>{link.label}</span>
                                <ExternalLink className="w-3 h-3 opacity-60 group-hover/chip:opacity-100 transition-opacity" />
                              </a>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {renderAccordionToggle("competitions", data.competitions.items.length)}
            </section>

            {/* ---------------------------------------------------------------
                07. SKILLS
                --------------------------------------------------------------- */}
            <section id="skills" className="scroll-mt-24">
              <h2 className="text-xs !text-rose-500 dark:!text-rose-500 font-extrabold mb-6 flex items-center gap-2">
                <Code2 className="w-3.5 h-3.5" />
                <span>{data.skills.sectionTitle.replace(/^08\./, data.publications.items.length > 0 ? "08." : "07.")}</span>
              </h2>

              <div className="space-y-5">
                {data.skills.groups.map((skillGroup, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
                      {skillGroup.category}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {skillGroup.items.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-zinc-100 border border-zinc-200 text-zinc-900 hover:border-zinc-300 hover:text-black dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:text-white transition-colors shadow-xs cursor-default"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ---------------------------------------------------------------
                FOOTER
                --------------------------------------------------------------- */}
            <footer className="pt-12 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-800 dark:text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-bold text-black dark:text-zinc-300">{data.ui.copyright}</p>
              <VisitorCounter />
            </footer>

          </main>
        </div>
      </div>
    </div>

    {/* =================================================================
        2. 인쇄 / PDF 저장 전용 표준 학술 & Tech CV 템플릿 (A4 표준 규격)
        ================================================================= */}
    <PrintableCV data={data} socials={commonSocials} language={language} />

    {/* =================================================================
        3. 통합 인페이지 뷰어 모달 (GitHub README / PDF / 이미지 / 기사)
        ================================================================= */}
    {viewerItem && (() => {
      const openLabel =
        viewerItem.kind === "readme"
          ? language === "ko"
            ? "GitHub에서 열기"
            : language === "ja"
            ? "GitHubで開く"
            : "Open on GitHub"
          : viewerItem.kind === "webpage"
          ? language === "ko"
            ? "원문 열기"
            : language === "ja"
            ? "元記事を開く"
            : "Open Original"
          : language === "ko"
          ? "새 탭에서 열기"
          : language === "ja"
          ? "新しいタブで開く"
          : "Open in New Tab";

      const badgeLabel =
        viewerItem.kind === "readme"
          ? "README"
          : viewerItem.kind === "pdf"
          ? "PDF"
          : viewerItem.kind === "image"
          ? "IMAGE"
          : viewerItem.kind === "drive"
          ? "DRIVE"
          : viewerItem.badge || "ARTICLE";

      const isDocFrame =
        viewerItem.kind === "pdf" ||
        viewerItem.kind === "webpage" ||
        viewerItem.kind === "drive";

      return (
        <div
          ref={viewerBackdropRef}
          role="dialog"
          aria-modal="true"
          aria-label={viewerItem.title}
          className="viewer-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 overscroll-contain"
          onClick={() => setViewerItem(null)}
        >
          <div
            className={`relative w-full min-h-0 flex flex-col bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xl ${
              isDocFrame
                ? "max-w-5xl viewer-dialog-doc"
                : "max-w-4xl viewer-dialog"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 헤더 */}
            <div className="w-full flex items-center justify-between gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                {viewerItem.kind === "readme" && (
                  <GithubIcon className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                {viewerItem.kind === "pdf" && (
                  <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                {viewerItem.kind === "image" && (
                  <ImageIcon className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                {viewerItem.kind === "webpage" && (
                  <Globe className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                {viewerItem.kind === "drive" && (
                  <Folder className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 shrink-0">
                  {badgeLabel}
                </span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                  {viewerItem.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={viewerItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors"
                >
                  <span className="hidden sm:inline">{openLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setViewerItem(null)}
                  className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/80 dark:hover:bg-zinc-800 transition-colors focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 외부 기사 / Drive 안내 바 */}
            {viewerItem.kind === "webpage" && (
              <div
                className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs border-b shrink-0 ${
                  viewerItem.badge === "DRIVE"
                    ? "bg-zinc-50 dark:bg-zinc-900/70 border-zinc-200 dark:border-zinc-800"
                    : "bg-amber-50 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-500/20"
                }`}
              >
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    viewerItem.badge === "DRIVE"
                      ? "text-zinc-600 dark:text-zinc-400"
                      : "text-amber-800 dark:text-amber-300"
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {viewerItem.badge === "DRIVE"
                      ? language === "ko"
                        ? "Google Drive 임베드 목록은 하위 폴더 탐색·미리보기를 지원하지 않아 항목 클릭 시 새 탭으로 열립니다."
                        : language === "ja"
                        ? "Google Driveの埋め込み一覧はサブフォルダ移動・プレビュー非対応のため、項目クリックで新しいタブに開きます。"
                        : "Google Drive's embedded list does not support in-place subfolder browsing or previews; clicking an item opens it in a new tab."
                      : language === "ko"
                      ? "외부 사이트 보안 정책으로 화면이 비어 보일 수 있습니다. 보이지 않으면 우측 상단 '원문 열기'를 눌러주세요."
                      : language === "ja"
                      ? "外部サイトのセキュリティ設定により表示されない場合があります。表示されない場合は右上の「元記事を開く」をご利用ください。"
                      : "External site security policies may block embedded viewing. If blank, click 'Open Original' above."}
                  </span>
                </span>
              </div>
            )}

            {/* 본문 */}
            {viewerItem.kind === "readme" && (
              <div className="flex-1 min-h-0 min-w-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-8 sm:py-6">
                {readmeState.status === "loading" && (
                  <div className="py-20 flex flex-col items-center justify-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                    <Loader2 className="w-6 h-6 animate-spin text-rose-500" />
                    <span>
                      {language === "ko"
                        ? "GitHub README를 불러오는 중..."
                        : language === "ja"
                        ? "GitHub READMEを読み込み中..."
                        : "Loading GitHub README..."}
                    </span>
                  </div>
                )}
                {readmeState.status === "error" && (
                  <div className="py-16 flex flex-col items-center justify-center gap-4 text-center">
                    <AlertCircle className="w-8 h-8 text-rose-500" />
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 max-w-md">
                      {readmeState.error}
                    </p>
                    <a
                      href={viewerItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>{openLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
                {readmeState.status === "success" && (
                  <div
                    className="readme-body"
                    dangerouslySetInnerHTML={{ __html: readmeState.html }}
                  />
                )}
              </div>
            )}

            {viewerItem.kind === "drive" && (
              <DriveFolderBrowser
                rootFolderId={viewerItem.folderId}
                rootTitle={viewerItem.title}
                language={language}
              />
            )}

            {viewerItem.kind === "pdf" && (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="relative z-10 px-4 py-2 text-[11px] leading-relaxed bg-zinc-50 dark:bg-zinc-900/70 border-b border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 shrink-0 break-keep">
                  {language === "ko"
                    ? "브라우저·모바일 환경에 따라 PDF가 비어 보일 수 있습니다. 보이지 않으면 우측 상단 '새 탭에서 열기'를 눌러주세요."
                    : language === "ja"
                    ? "ブラウザ環境によりPDFが表示されない場合があります。その場合は右上の「新しいタブで開く」をご利用ください。"
                    : "PDF preview may appear blank in some browsers. If so, click 'Open in New Tab' above."}
                </div>
                <div className="relative z-0 flex-1 w-full bg-zinc-100 dark:bg-zinc-900 min-h-0 overflow-hidden">
                  <iframe
                    src={viewerItem.url}
                    title={viewerItem.title}
                    className="w-full h-full border-0 bg-white block"
                  />
                </div>
              </div>
            )}

            {viewerItem.kind === "webpage" && (
              <div className="flex-1 min-h-0 w-full bg-white">
                <iframe
                  src={viewerItem.embedUrl || viewerItem.url}
                  title={viewerItem.title}
                  sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms"
                  className="w-full h-full border-0 bg-white"
                />
              </div>
            )}

            {viewerItem.kind === "image" && (
              <div className="flex-1 min-h-0 flex items-center justify-center overflow-auto overscroll-contain p-3 sm:p-4 bg-zinc-100 dark:bg-zinc-950">
                <img
                  src={viewerItem.url}
                  alt={viewerItem.alt || viewerItem.title}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-xl"
                />
              </div>
            )}

            {/* 푸터 안내 */}
            <div className="w-full text-center py-2 px-3 border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-900/60 shrink-0">
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                {viewerItem.kind === "readme"
                  ? `${viewerItem.owner}/${viewerItem.repo}${readmeState.branch ? ` (${readmeState.branch})` : ""} · `
                  : viewerItem.kind === "image" && viewerItem.alt
                  ? `${viewerItem.alt} · `
                  : ""}
                {language === "ko"
                  ? "ESC 키 또는 바깥 영역 클릭 시 닫기"
                  : language === "ja"
                  ? "ESCキーまたは外側クリックで閉じる"
                  : "Press ESC or click outside to close"}
              </p>
            </div>
          </div>
        </div>
      );
    })()}
  </>
  );
}
