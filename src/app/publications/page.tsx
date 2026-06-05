"use client";

import { useMemo, useState, useEffect, useRef, KeyboardEvent } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  ExternalLink,
  Download,
  FileCode,
  FlaskConical,
  Award,
  Trophy,
  BookOpen,
  Building2,
  Users,
  Tag,
  X,
  Plus,
  Search,
} from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Pagination from "@/components/ui/Pagination";

type TabType = "papers" | "technical-reports" | "patents" | "case-studies" | "awards";

interface Publication {
  id: number;
  title: string;
  authors: string[];
  publication_type: string;
  date?: string;
  year: number;
  journal_name: string;
  journal_url: string;
  url: string;
  description: string;
  pdf_path?: string;
  bibtex_path?: string;
  tags?: string[];
}

interface TechnicalReport {
  id: number;
  title: string;
  authors: string[];
  year: number;
  abstract: string;
  report_number: string;
  institution: string;
  url: string;
  pdf_path: string;
  description: string;
}

interface AwardItem {
  id: number;
  title: string;
  description: string;
  recipient: string;
  awarding_body: string;
  year: number;
  image_url: string;
  video_url: string;
  url: string;
}

const DEFAULT_AWARD_IMAGE = "/images/default-awards.png";

// ─── Badge config per publication type ─────────────────────────────────────
const TYPE_CONFIG: Record<string, { label: string; bgClass: string; textClass: string; icon: React.ReactNode }> = {
  journal: {
    label: "Journal",
    bgClass: "bg-blue-100",
    textClass: "text-blue-700",
    icon: <BookOpen className="w-3 h-3" />,
  },
  conference: {
    label: "Conference",
    bgClass: "bg-violet-100",
    textClass: "text-violet-700",
    icon: <Building2 className="w-3 h-3" />,
  },
  book: {
    label: "Book",
    bgClass: "bg-emerald-100",
    textClass: "text-emerald-700",
    icon: <FileText className="w-3 h-3" />,
  },
  chapter: {
    label: "Book Chapter",
    bgClass: "bg-amber-100",
    textClass: "text-amber-700",
    icon: <FileText className="w-3 h-3" />,
  },
};

function TypeBadge({ type }: { type: string }) {
  const cfg = TYPE_CONFIG[type?.toLowerCase()] ?? {
    label: type || "Paper",
    bgClass: "bg-gray-100",
    textClass: "text-gray-600",
    icon: <FileText className="w-3 h-3" />,
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${cfg.bgClass} ${cfg.textClass}`}
    >
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

// ─── Tag chip ───────────────────────────────────────────────────────────────
const TAG_COLORS: Record<string, string> = {
  honeypot: "bg-orange-50 text-orange-600 border-orange-200",
  firewall: "bg-red-50 text-red-600 border-red-200",
  "cyber deception": "bg-purple-50 text-purple-700 border-purple-200",
  "threat intelligence": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "machine learning": "bg-sky-50 text-sky-700 border-sky-200",
  malware: "bg-rose-50 text-rose-700 border-rose-200",
  soc: "bg-teal-50 text-teal-700 border-teal-200",
  ipv6: "bg-green-50 text-green-700 border-green-200",
  "deep learning": "bg-indigo-50 text-indigo-700 border-indigo-200",
};

function TagChip({ tag, onClick, active }: { tag: string; onClick?: () => void; active?: boolean }) {
  const colorClass =
    TAG_COLORS[tag.toLowerCase()] ?? "bg-gray-50 text-gray-600 border-gray-200";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-all duration-150 ${active
          ? "ring-2 ring-offset-1 ring-current opacity-100 scale-105"
          : "hover:scale-105 hover:shadow-sm"
        } ${colorClass}`}
    >
      <Tag className="w-2.5 h-2.5" />
      {tag}
    </button>
  );
}

export default function PublicationsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("papers");

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "papers", label: "Papers", icon: <FileText className="w-4 h-4" /> },
    { id: "technical-reports", label: "Technical Reports", icon: <FlaskConical className="w-4 h-4" /> },
    { id: "patents", label: "Patents", icon: null },
    { id: "case-studies", label: "Case Studies", icon: null },
    { id: "awards", label: "Awards", icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <main className="py-16 px-16">
      <div className="mx-auto">
        {/* Header */}
        <FadeIn>
          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl mb-4">
              Publications &amp; Impact
            </h1>
            <p className="text-text-secondary text-lg">
              Explore our research outputs, including peer-reviewed papers,
              technical reports, patents, case studies, and awards.
            </p>
          </div>
        </FadeIn>

        {/* Tabs */}
        <div className="mb-8 border-b border-border">
          <div className="flex gap-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-3 text-sm font-medium relative transition-colors whitespace-nowrap ${activeTab === tab.id
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                  }`}
              >
                {tab.icon}
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "papers" && <PapersContent />}
        {activeTab === "technical-reports" && <TechnicalReportsContent />}
        {activeTab === "awards" && <AwardsContent />}

        {(activeTab === "patents" || activeTab === "case-studies") && (
          <FadeIn>
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-text-secondary text-lg font-medium mb-1">
                {tabs.find((t) => t.id === activeTab)?.label}
              </p>
              <p className="text-text-secondary/70 text-sm">
                Content coming soon.
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </main>
  );
}

// ═══════════════════════════════════════════════════════
// Papers Content
// ═══════════════════════════════════════════════════════
function PapersContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [data, setData] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/publications?limit=1000`);
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch publications:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const years = useMemo(() => {
    const yearSet = new Set(data.map((p) => p.year));
    return Array.from(yearSet).sort((a, b) => b - a);
  }, [data]);

  // Collect all unique tags across all publications
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    data.forEach((pub) => {
      (pub.tags ?? []).forEach((t) => tagSet.add(t));
    });
    return Array.from(tagSet).sort();
  }, [data]);

  const filteredPublications = useMemo(() => {
    return data
      .filter((pub) => {
        const matchesSearch =
          pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (pub.authors && pub.authors.join(", ").toLowerCase().includes(searchQuery.toLowerCase())) ||
          (pub.journal_name && pub.journal_name.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesYear = selectedYear === "all" || pub.year.toString() === selectedYear;
        const matchesType = selectedType === "all" || (pub.publication_type?.toLowerCase() === selectedType);
        const matchesTags =
          selectedTags.length === 0 ||
          selectedTags.every((t) => (pub.tags ?? []).includes(t));
        return matchesSearch && matchesYear && matchesType && matchesTags;
      })
      .sort((a, b) => {
        if (b.year !== a.year) {
          return b.year - a.year;
        }
        const dateA = a.date ? new Date(a.date).getTime() : 0;
        const dateB = b.date ? new Date(b.date).getTime() : 0;
        return dateB - dateA;
      });
  }, [data, searchQuery, selectedYear, selectedType, selectedTags]);

  const paginatedPublications = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPublications.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPublications, currentPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredPublications.length / ITEMS_PER_PAGE);
  }, [filteredPublications]);

  const getFullUrl = (path: string) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl) {
      const baseUrl = apiUrl.replace("/api", "");
      return `${baseUrl}${path}`;
    }
    return path;
  };

  const [expandedAbstracts, setExpandedAbstracts] = useState<Set<number | string>>(new Set());
  const toggleAbstract = (id: number | string) => {
    setExpandedAbstracts((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [tagSearchQuery, setTagSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const availableDropdownTags = useMemo(() => {
    return allTags.filter((tag) => !selectedTags.includes(tag));
  }, [allTags, selectedTags]);

  const filteredDropdownTags = useMemo(() => {
    return availableDropdownTags.filter((tag) =>
      tag.toLowerCase().includes(tagSearchQuery.toLowerCase())
    );
  }, [availableDropdownTags, tagSearchQuery]);

  const toggleTagFilter = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setCurrentPage(1);
  };

  if (loading)
    return <div className="text-center py-20 text-gray-400">Loading publications...</div>;

  return (
    <>
      {/* Search & Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by title, author, or venue..."
          value={searchQuery}
          onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          className="w-full md:flex-1 rounded-md border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <Select value={selectedYear} onValueChange={(v) => { setSelectedYear(v); setCurrentPage(1); }}>
          <SelectTrigger className="w-full md:w-36">
            <SelectValue placeholder="All years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All years</SelectItem>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedType} onValueChange={(v) => { setSelectedType(v); setCurrentPage(1); }}>
          <SelectTrigger className="w-full md:w-40">
            <SelectValue placeholder="All types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="journal">Journal</SelectItem>
            <SelectItem value="conference">Conference</SelectItem>
            <SelectItem value="book">Book</SelectItem>
            <SelectItem value="chapter">Book Chapter</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tag filter row */}
      {allTags.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2 items-center">
          <span className="text-xs text-text-secondary font-medium uppercase tracking-wider mr-1">Filter:</span>

          {/* Active Tag/Category Badges */}
          {selectedTags.map((tag) => (
            <span
              key={tag}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-all duration-150 ${TAG_COLORS[tag.toLowerCase()] ?? "bg-gray-50 text-gray-600 border-gray-200"
                }`}
            >
              <Tag className="w-2.5 h-2.5 mr-1" />
              {tag}
              <button
                type="button"
                onClick={() => toggleTagFilter(tag)}
                className="w-3.5 h-3.5 rounded-full inline-flex items-center justify-center hover:bg-black/10 transition-colors ml-1 cursor-pointer focus:outline-none"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </span>
          ))}

          {/* Plus Button & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-dashed border-border bg-white text-text-secondary hover:text-text-primary hover:border-accent transition-all duration-150 cursor-pointer focus:outline-none hover:scale-105"
            >
              <Plus className="w-3 h-3" /> Add Category
            </button>

            {isDropdownOpen && (
              <div className="absolute left-0 mt-2 w-60 bg-white border border-border rounded-lg shadow-lg z-50 p-2">
                <div className="relative mb-2">
                  <Search className="absolute left-2 top-2 h-3.5 w-3.5 text-text-tertiary" />
                  <input
                    type="text"
                    placeholder="Search category..."
                    value={tagSearchQuery}
                    onChange={(e) => setTagSearchQuery(e.target.value)}
                    className="w-full pl-7 pr-3 py-1 text-xs rounded border border-border bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    autoFocus
                  />
                </div>
                <div className="max-h-40 overflow-y-auto space-y-0.5">
                  {filteredDropdownTags.length > 0 ? (
                    filteredDropdownTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          toggleTagFilter(tag);
                          setIsDropdownOpen(false);
                          setTagSearchQuery("");
                        }}
                        className="w-full text-left px-2 py-1 text-xs rounded hover:bg-accent/5 hover:text-accent transition-colors flex items-center justify-between"
                      >
                        <span>{tag}</span>
                      </button>
                    ))
                  ) : (
                    <p className="text-text-tertiary text-[11px] py-1 text-center">No categories found</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Clear Button */}
          {selectedTags.length > 0 && (
            <button
              onClick={() => setSelectedTags([])}
              className="inline-flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary transition-colors ml-2"
            >
              <X className="w-3 h-3" /> Clear All
            </button>
          )}
        </div>
      )}

      {/* Publications list */}
      <div className="space-y-4">
        {paginatedPublications.map((pub, index) => (
          <FadeIn key={pub.id} delay={index * 50} direction="up">
            <div className="group bg-white border border-border rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-accent/20 transition-all duration-300">
              {/* Top row: type badge + year + venue */}
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <TypeBadge type={pub.publication_type} />
                {pub.year && (
                  <span className="text-[11px] font-bold text-text-secondary bg-gray-100 px-2 py-0.5 rounded-full">
                    {pub.year}
                  </span>
                )}
                {pub.journal_name && (
                  <span className="text-[11px] text-text-secondary font-medium uppercase tracking-wide truncate max-w-[200px]">
                    {pub.journal_name}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="font-semibold text-base md:text-lg leading-snug text-text-primary mb-2 group-hover:text-accent transition-colors">
                {pub.title}
              </h2>

              {/* Authors */}
              {pub.authors && pub.authors.length > 0 && (
                <p className="flex items-center gap-1.5 text-text-secondary text-sm mb-3">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  {pub.authors.join(", ")}
                </p>
              )}

              {/* Tags */}
              {pub.tags && pub.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {pub.tags.map((tag) => (
                    <TagChip
                      key={tag}
                      tag={tag}
                      active={selectedTags.includes(tag)}
                      onClick={() => toggleTagFilter(tag)}
                    />
                  ))}
                </div>
              )}

              {/* Abstract/description (collapsible) */}
              {pub.description && (
                <p
                  onClick={() => toggleAbstract(pub.id)}
                  className={`text-gray-500 text-sm mb-4 leading-relaxed bg-gray-50 px-4 py-3 rounded-lg border-l-2 border-accent/20 cursor-pointer select-none transition-all duration-300 hover:bg-gray-100 ${expandedAbstracts.has(pub.id) ? "" : "line-clamp-1"
                    }`}
                  title={expandedAbstracts.has(pub.id) ? "Click to collapse" : "Click to expand"}
                >
                  {pub.description}
                </p>
              )}

              {/* Actions row: Detail | PDF | Sumber */}
              <div className="flex flex-wrap items-center gap-1 text-sm border-t border-border/60 pt-3 mt-1">
                {pub.url && (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium px-2 py-1 rounded hover:bg-accent/5"
                  >
                    Detail <ExternalLink size={13} />
                  </a>
                )}
                {pub.url && pub.pdf_path && (
                  <span className="text-border select-none">|</span>
                )}
                {pub.pdf_path && (
                  <a
                    href={getFullUrl(pub.pdf_path)}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium px-2 py-1 rounded hover:bg-accent/5"
                  >
                    PDF <Download size={13} />
                  </a>
                )}
                {pub.pdf_path && pub.journal_url && (
                  <span className="text-border select-none">|</span>
                )}
                {pub.journal_url && (
                  <a
                    href={pub.journal_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium px-2 py-1 rounded hover:bg-accent/5"
                  >
                    Sumber <ExternalLink size={13} />
                  </a>
                )}
                {pub.bibtex_path && (
                  <>
                    {(pub.url || pub.pdf_path || pub.journal_url) && (
                      <span className="text-border select-none">|</span>
                    )}
                    <a
                      href={getFullUrl(pub.bibtex_path)}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors font-medium px-2 py-1 rounded hover:bg-gray-50"
                    >
                      BibTeX <FileCode size={13} />
                    </a>
                  </>
                )}
              </div>
            </div>
          </FadeIn>
        ))}

        {filteredPublications.length === 0 && (
          <div className="text-center py-20">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-text-secondary italic">No publications match your search.</p>
          </div>
        )}

        {filteredPublications.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredPublications.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        )}
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════
// Technical Reports Content
// ═══════════════════════════════════════════════════════
function TechnicalReportsContent() {
  const [data, setData] = useState<TechnicalReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/technical-reports?limit=1000`);
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch technical reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const filtered = useMemo(() => {
    return data.filter((r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.authors && r.authors.join(", ").toLowerCase().includes(searchQuery.toLowerCase())) ||
      (r.institution && r.institution.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [data, searchQuery]);

  const paginatedReports = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filtered.length / ITEMS_PER_PAGE);
  }, [filtered]);

  const [expandedAbstracts, setExpandedAbstracts] = useState<Set<number>>(new Set());
  const toggleAbstract = (id: number) => {
    setExpandedAbstracts((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const getFullUrl = (path: string) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl) {
      const baseUrl = apiUrl.replace("/api", "");
      return `${baseUrl}${path}`;
    }
    return path;
  };

  if (loading)
    return <div className="text-center py-20 text-gray-400">Loading technical reports...</div>;

  return (
    <>
      <div className="mb-10 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by title, author, or institution..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:flex-1 rounded-md border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="space-y-4">
        {paginatedReports.map((report, index) => (
          <FadeIn key={report.id} delay={index * 50} direction="up">
            <div className="group bg-white border border-border rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-accent/20 transition-all duration-300">
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                  <FlaskConical className="w-3 h-3" /> Technical Report
                </span>
                {report.year && (
                  <span className="text-[11px] font-bold text-text-secondary bg-gray-100 px-2 py-0.5 rounded-full">
                    {report.year}
                  </span>
                )}
                {report.report_number && (
                  <span className="text-[11px] text-text-secondary font-medium uppercase tracking-wide">
                    {report.report_number}
                  </span>
                )}
              </div>

              <h2 className="font-semibold text-base md:text-lg leading-snug text-text-primary mb-2 group-hover:text-accent transition-colors">
                {report.title}
              </h2>

              {report.authors && report.authors.length > 0 && (
                <p className="flex items-center gap-1.5 text-text-secondary text-sm mb-2">
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  {report.authors.join(", ")}
                </p>
              )}
              {report.institution && (
                <p className="text-xs text-text-tertiary italic mb-3">
                  {report.institution}
                </p>
              )}

              {(report.description || report.abstract) && (
                <p
                  onClick={() => toggleAbstract(report.id)}
                  className={`text-gray-500 text-sm mb-4 leading-relaxed bg-gray-50 px-4 py-3 rounded-lg border-l-2 border-blue-200 cursor-pointer select-none transition-all duration-300 hover:bg-gray-100 ${expandedAbstracts.has(report.id) ? "" : "line-clamp-1"
                    }`}
                  title={expandedAbstracts.has(report.id) ? "Click to collapse" : "Click to expand"}
                >
                  {report.description || report.abstract}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-1 text-sm border-t border-border/60 pt-3">
                {report.url && (
                  <a
                    href={report.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium px-2 py-1 rounded hover:bg-accent/5"
                  >
                    View Report <ExternalLink size={13} />
                  </a>
                )}
                {report.pdf_path && (
                  <>
                    {report.url && <span className="text-border select-none">|</span>}
                    <a
                      href={getFullUrl(report.pdf_path)}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium px-2 py-1 rounded hover:bg-accent/5"
                    >
                      PDF <Download size={13} />
                    </a>
                  </>
                )}
              </div>
            </div>
          </FadeIn>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <FlaskConical className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-text-secondary italic">No technical reports found.</p>
          </div>
        )}

        {filtered.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filtered.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        )}
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════
// Awards Content (with image/video display)
// ═══════════════════════════════════════════════════════
function AwardsContent() {
  const [data, setData] = useState<AwardItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/awards?limit=1000`);
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch awards:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const filtered = useMemo(() => {
    if (!searchQuery) return data;
    const q = searchQuery.toLowerCase();
    return data.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        (a.recipient && a.recipient.toLowerCase().includes(q)) ||
        (a.awarding_body && a.awarding_body.toLowerCase().includes(q)) ||
        (a.description && a.description.toLowerCase().includes(q))
    );
  }, [data, searchQuery]);

  const paginatedAwards = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filtered, currentPage]);

  const totalPages = useMemo(() => {
    return Math.ceil(filtered.length / ITEMS_PER_PAGE);
  }, [filtered]);

  if (loading)
    return <div className="text-center py-20 text-gray-400">Loading awards...</div>;

  if (data.length === 0) {
    return (
      <FadeIn>
        <div className="text-center py-20">
          <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-text-secondary italic">No awards to display yet.</p>
        </div>
      </FadeIn>
    );
  }

  return (
    <>
      <div className="mb-10 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by title, recipient, or awarding body..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:flex-1 rounded-md border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="space-y-6">
        {paginatedAwards.map((award, index) => (
          <FadeIn key={award.id} delay={index * 60} direction="up">
            <div className="group bg-white rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-xl hover:scale-[1.005] transition-all duration-300">
              <div className="flex flex-col md:flex-row">
                {/* Left — Text content (2/3) */}
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-center md:basis-2/3">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-serif text-xl md:text-2xl leading-snug group-hover:text-accent transition-colors">
                      {award.title}
                    </h3>
                    {award.year && (
                      <span className="shrink-0 bg-accent/10 text-accent px-2.5 py-0.5 rounded-full text-xs font-bold">
                        {award.year}
                      </span>
                    )}
                  </div>

                  {award.recipient && (
                    <p className="text-sm text-text-secondary mb-1 font-medium">
                      <span className="text-accent">●</span> {award.recipient}
                    </p>
                  )}

                  {award.awarding_body && (
                    <p className="text-xs text-text-tertiary mb-3 italic">
                      Awarded by {award.awarding_body}
                    </p>
                  )}

                  {award.description && (
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {award.description}
                    </p>
                  )}

                  {award.url && (
                    <a
                      href={award.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent/80 font-medium transition-colors"
                    >
                      <ExternalLink size={14} /> Learn more
                    </a>
                  )}
                </div>

                {/* Right — Media (1/3) */}
                <div className="md:basis-1/3 shrink-0">
                  {award.video_url ? (
                    <div className="relative w-full h-full min-h-[200px] bg-black">
                      <iframe
                        src={award.video_url}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={award.title}
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-full min-h-[200px] bg-gray-100">
                      <img
                        src={award.image_url || DEFAULT_AWARD_IMAGE}
                        alt={award.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-text-secondary italic">No awards match your search.</p>
        </div>
      )}

      {filtered.length > 0 && (
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filtered.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </div>
      )}
    </>
  );
}
