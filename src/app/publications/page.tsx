"use client";

import { useMemo, useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, ExternalLink, Download, FileCode, FlaskConical, Award, Trophy, ExternalLink as LinkIcon } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Pagination from "@/components/ui/Pagination";
import Image from "next/image";

type TabType = "papers" | "technical-reports" | "patents" | "case-studies" | "awards";

interface Publication {
  id: number;
  title: string;
  authors: string[];
  publication_type: string;
  year: number;
  journal_name: string;
  journal_url: string;
  url: string;
  description: string;
  pdf_path?: string;
  bibtex_path?: string;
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
              Publications & Impact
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
  const [data, setData] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const ITEMS_PER_PAGE = 12;

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/publications?page=${currentPage}&limit=${ITEMS_PER_PAGE}`);
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data.data || []);
        if (json.data.pagination) {
          setTotalPages(json.data.pagination.totalPages);
          setTotalCount(json.data.pagination.total);
        }
      }
    } catch (error) {
      console.error("Failed to fetch publications:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const years = useMemo(() => {
    const yearSet = new Set(data.map((p) => p.year));
    return Array.from(yearSet).sort((a, b) => b - a);
  }, [data]);

  const filteredPublications = useMemo(() => {
    return data.filter((pub) => {
      const matchesSearch =
        pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (pub.authors && pub.authors.join(", ").toLowerCase().includes(searchQuery.toLowerCase())) ||
        (pub.journal_name && pub.journal_name.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesYear = selectedYear === "all" || pub.year.toString() === selectedYear;
      return matchesSearch && matchesYear;
    });
  }, [data, searchQuery, selectedYear]);

  const getFullUrl = (path: string) => {
    if (!path) return "";
    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:8080";
    return `${baseUrl}${path}`;
  };

  const [expandedAbstracts, setExpandedAbstracts] = useState<Set<number | string>>(new Set());
  const toggleAbstract = (id: number | string) => {
    setExpandedAbstracts((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading publications...</div>;

  return (
    <>
      {/* Search & Filter */}
      <div className="mb-10 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by title, author, or venue..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:flex-1 rounded-md border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-full md:w-40">
            <SelectValue placeholder="All years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All years</SelectItem>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Publications list */}
      <div className="space-y-6">
        {filteredPublications.map((pub, index) => (
          <FadeIn key={pub.id} delay={index * 50} direction="up">
            <div className="pb-8 border-b border-border last:border-0 bg-white p-6 rounded-lg shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h2 className="font-serif text-xl md:text-2xl leading-tight capitalize">{pub.title}</h2>
                <span className="shrink-0 bg-accent/10 text-accent px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider">
                  {pub.publication_type}
                </span>
              </div>
              <p className="text-text-secondary text-sm mb-3 font-medium">
                {pub.authors ? pub.authors.join(", ") : "Unknown Authors"}
              </p>
              <p className="text-text-tertiary text-sm mb-4 italic">
                {pub.journal_name} • {pub.year}
              </p>
              {pub.description && (
                <p
                  onClick={() => toggleAbstract(pub.id)}
                  className={`text-gray-600 text-sm mb-6 leading-relaxed bg-gray-50 p-4 pb-0 rounded-md border-l-2 border-accent/20 cursor-pointer select-none transition-all duration-300 ease-out hover:bg-gray-100 ${expandedAbstracts.has(pub.id) ? "" : "line-clamp-2"}`}
                  title={expandedAbstracts.has(pub.id) ? "Click to collapse abstract" : "Click to expand abstract"}
                >
                  {pub.description}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-6 text-sm">
                {pub.url && (
                  <a href={pub.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium">
                    <ExternalLink size={16} /> View via DOI
                  </a>
                )}
                {pub.journal_url && (
                  <a href={pub.journal_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium">
                    <ExternalLink size={16} /> Visit Publisher Site
                  </a>
                )}
                <div className="flex items-center gap-4 ml-auto">
                  {pub.pdf_path && (
                    <a href={getFullUrl(pub.pdf_path)} download target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-accent text-white px-3 py-1.5 rounded-md hover:bg-accent/90 transition-colors text-xs font-bold">
                      <Download size={14} /> PDF
                    </a>
                  )}
                  {pub.bibtex_path && (
                    <a href={getFullUrl(pub.bibtex_path)} download target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 border border-border text-text-primary px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors text-xs font-bold">
                      <FileCode size={14} /> BibTeX
                    </a>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}

        {filteredPublications.length === 0 && (
          <p className="text-text-secondary italic">No publications match your search.</p>
        )}

        {filteredPublications.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={totalCount}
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
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const ITEMS_PER_PAGE = 12;

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/technical-reports?page=${currentPage}&limit=${ITEMS_PER_PAGE}`);
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data.data || []);
        if (json.data.pagination) {
          setTotalPages(json.data.pagination.totalPages);
          setTotalCount(json.data.pagination.total);
        }
      }
    } catch (error) {
      console.error("Failed to fetch technical reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const filtered = useMemo(() => {
    return data.filter((r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.authors && r.authors.join(", ").toLowerCase().includes(searchQuery.toLowerCase())) ||
      (r.institution && r.institution.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [data, searchQuery]);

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
    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:8080";
    return `${baseUrl}${path}`;
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading technical reports...</div>;

  return (
    <>
      {/* Search */}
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
        {filtered.map((report, index) => (
          <FadeIn key={report.id} delay={index * 50} direction="up">
            <div className="pb-8 border-b border-border last:border-0 bg-white p-6 rounded-lg shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
              <div className="flex justify-between items-start gap-4 mb-2">
                <h2 className="font-serif text-xl md:text-2xl leading-tight">{report.title}</h2>
                {report.report_number && (
                  <span className="shrink-0 bg-blue-50 text-blue-700 px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider">
                    {report.report_number}
                  </span>
                )}
              </div>
              <p className="text-text-secondary text-sm mb-3 font-medium">
                {report.authors && report.authors.length > 0 ? report.authors.join(", ") : "Unknown Authors"}
              </p>
              <p className="text-text-tertiary text-sm mb-4 italic">
                {report.institution && `${report.institution} • `}{report.year}
              </p>
              {(report.description || report.abstract) && (
                <p
                  onClick={() => toggleAbstract(report.id)}
                  className={`text-gray-600 text-sm mb-6 leading-relaxed bg-gray-50 p-4 pb-0 rounded-md border-l-2 border-blue-200 cursor-pointer select-none transition-all duration-300 ease-out hover:bg-gray-100 ${expandedAbstracts.has(report.id) ? "" : "line-clamp-2"}`}
                  title={expandedAbstracts.has(report.id) ? "Click to collapse" : "Click to expand"}
                >
                  {report.description || report.abstract}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-6 text-sm">
                {report.url && (
                  <a href={report.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium">
                    <ExternalLink size={16} /> View Report
                  </a>
                )}
                {report.pdf_path && (
                  <a href={getFullUrl(report.pdf_path)} download target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-accent text-white px-3 py-1.5 rounded-md hover:bg-accent/90 transition-colors text-xs font-bold ml-auto">
                    <Download size={14} /> PDF
                  </a>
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
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={totalCount} itemsPerPage={ITEMS_PER_PAGE} />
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
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const ITEMS_PER_PAGE = 12;

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/awards?page=${currentPage}&limit=${ITEMS_PER_PAGE}`);
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data.data || []);
        if (json.data.pagination) {
          setTotalPages(json.data.pagination.totalPages);
          setTotalCount(json.data.pagination.total);
        }
      }
    } catch (error) {
      console.error("Failed to fetch awards:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const filtered = useMemo(() => {
    if (!searchQuery) return data;
    const q = searchQuery.toLowerCase();
    return data.filter((a) =>
      a.title.toLowerCase().includes(q) ||
      (a.recipient && a.recipient.toLowerCase().includes(q)) ||
      (a.awarding_body && a.awarding_body.toLowerCase().includes(q)) ||
      (a.description && a.description.toLowerCase().includes(q))
    );
  }, [data, searchQuery]);

  if (loading) return <div className="text-center py-20 text-gray-400">Loading awards...</div>;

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
      {/* Search */}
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
        {filtered.map((award, index) => (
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
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} totalItems={totalCount} itemsPerPage={ITEMS_PER_PAGE} />
        </div>
      )}
    </>
  );
}
