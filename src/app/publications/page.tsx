"use client";

import { useMemo, useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, ExternalLink, Quote, Download, FileCode } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Pagination from "@/components/ui/Pagination";

type TabType = "papers" | "patents" | "case-studies" | "awards";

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

export default function PublicationsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("papers");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [data, setData] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const ITEMS_PER_PAGE = 12;

  const tabs: { id: TabType; label: string }[] = [
    { id: "papers", label: "Papers" },
    { id: "patents", label: "Patents" },
    { id: "case-studies", label: "Case Studies" },
    { id: "awards", label: "Awards" },
  ];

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
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Ambil list tahun unik
  const years = useMemo(() => {
    const yearSet = new Set(data.map((p) => p.year));
    return Array.from(yearSet).sort((a, b) => b - a);
  }, [data]);

  // Filtered publications
  const filteredPublications = useMemo(() => {
    return data
      .filter((pub) => {
        const matchesSearch =
          pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (pub.authors && pub.authors.join(", ").toLowerCase().includes(searchQuery.toLowerCase())) ||
          (pub.journal_name && pub.journal_name.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesYear =
          selectedYear === "all" || pub.year.toString() === selectedYear;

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
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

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
              patents, case studies, and awards.
            </p>
          </div>
        </FadeIn>

        {/* Tabs */}
        <div className="mb-8 border-b border-border">
          <div className="flex gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 text-sm font-medium relative transition-colors ${activeTab === tab.id
                  ? "text-text-primary"
                  : "text-text-secondary hover:text-text-primary"
                  }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Filter */}
        {activeTab === "papers" && (
          <div className="mb-10 flex flex-col md:flex-row gap-4">
            {/* Search */}
            <input
              type="text"
              placeholder="Search by title, author, or venue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:flex-1 rounded-md border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />

            {/* Year Filter */}
            <Select
              value={selectedYear}
              onValueChange={setSelectedYear}
            >
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="All years" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All years</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Content */}
        <div className="space-y-6">
          {loading ? (
            <div className="text-center py-20 text-gray-400">Loading publications...</div>
          ) : (
            activeTab === "papers" && filteredPublications.map((pub, index) => (
              <FadeIn key={pub.id} delay={index * 50} direction="up">
                <div
                  className="pb-8 border-b border-border last:border-0 bg-white p-6 rounded-lg shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                >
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
                      className={`
                        text-gray-600 text-sm mb-6 leading-relaxed
                        bg-gray-50 p-4 pb-0 rounded-md border-l-2 border-accent/20
                        cursor-pointer select-none
                        transition-all duration-300 ease-out
                        hover:bg-gray-100
                        ${expandedAbstracts.has(pub.id) ? "" : "line-clamp-2"}
                      `}
                      title={expandedAbstracts.has(pub.id) ? "Click to collapse abstract" : "Click to expand abstract"}
                    >
                      {pub.description}
                    </p>
                  )}


                  <div className="flex flex-wrap items-center gap-6 text-sm">
                    {pub.url && (
                      <a href={pub.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium">
                        <ExternalLink size={16} />
                        View via DOI
                      </a>
                    )}
                    {pub.journal_url && (
                      <a href={pub.journal_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors font-medium">
                        <ExternalLink size={16} />
                        Visit Publisher Site
                      </a>
                    )}

                    <div className="flex items-center gap-4 ml-auto">
                      {pub.pdf_path && (
                        <a
                          href={getFullUrl(pub.pdf_path)}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 bg-accent text-white px-3 py-1.5 rounded-md hover:bg-accent/90 transition-colors text-xs font-bold"
                        >
                          <Download size={14} />
                          PDF
                        </a>
                      )}
                      {pub.bibtex_path && (
                        <a
                          href={getFullUrl(pub.bibtex_path)}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 border border-border text-text-primary px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors text-xs font-bold"
                        >
                          <FileCode size={14} />
                          BibTeX
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))
          )}

          {!loading && activeTab === "papers" && filteredPublications.length === 0 && (
            <p className="text-text-secondary italic">
              No publications match your search.
            </p>
          )}

          {!loading && activeTab !== "papers" && (
            <p className="text-text-secondary italic">
              {tabs.find((t) => t.id === activeTab)?.label} content will be
              displayed here.
            </p>
          )}

          {/* Pagination */}
          {!loading && activeTab === "papers" && filteredPublications.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              totalItems={totalCount}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          )}
        </div>
      </div>
    </main>
  );
}
