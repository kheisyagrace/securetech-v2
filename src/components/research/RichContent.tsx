import Image from "next/image";
import { ContentSection } from "@/lib/mockData";
import Timeline from "./Timeline";

interface RichContentProps {
    sections: ContentSection[];
}

export default function RichContent({ sections }: RichContentProps) {
    return (
        <div className="space-y-8">
            {sections.map((section, index) => (
                <div key={index}>
                    {section.type === "heading" && (
                        <>
                            {section.level === 2 && (
                                <h2 className="font-serif text-3xl font-semibold text-gray-900 mb-4">
                                    {section.content}
                                </h2>
                            )}
                            {section.level === 3 && (
                                <h3 className="font-serif text-2xl font-semibold text-gray-900 mb-3">
                                    {section.content}
                                </h3>
                            )}
                        </>
                    )}

                    {section.type === "paragraph" && (
                        <p className="text-lg text-gray-700 leading-relaxed">
                            {section.content}
                        </p>
                    )}

                    {section.type === "image" && section.src && (
                        <figure className="my-8">
                            <div className="w-full rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                                <Image
                                    src={section.src}
                                    alt={section.alt || ""}
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    className="w-full h-auto"
                                />
                            </div>
                            {section.caption && (
                                <figcaption className="mt-3 text-sm text-gray-600 text-center italic">
                                    {section.caption}
                                </figcaption>
                            )}
                        </figure>
                    )}

                    {section.type === "list" && section.items && (
                        <>
                            {section.ordered ? (
                                <ol className="list-decimal list-inside space-y-2 text-lg text-gray-700">
                                    {section.items.map((item, i) => (
                                        <li key={i} className="leading-relaxed">
                                            {item}
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <ul className="space-y-2 text-lg text-gray-700">
                                    {section.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="text-gray-400 mt-1">•</span>
                                            <span className="leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </>
                    )}

                    {section.type === "table" && section.headers && section.rows && (
                        <div className="overflow-x-auto my-8">
                            <table className="min-w-full border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                                <thead className="bg-slate-50">
                                    <tr>
                                        {section.headers.map((header, i) => (
                                            <th
                                                key={i}
                                                className="px-6 py-4 text-left text-sm font-bold text-slate-900 border-b border-slate-200"
                                            >
                                                {header}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-100">
                                    {section.rows.map((row, i) => (
                                        <tr key={i} className="hover:bg-slate-50 transition-colors duration-150">
                                            {row.map((cell, j) => (
                                                <td
                                                    key={j}
                                                    className="px-6 py-4 text-sm text-slate-700"
                                                >
                                                    {cell}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {section.type === "code" && section.content && (
                        <div className="my-8">
                            <div className="bg-slate-900 rounded-lg overflow-hidden shadow-xl font-mono text-sm">
                                <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <span className="text-slate-400 ml-2 text-xs">
                                        {section.language || "code"}
                                    </span>
                                </div>
                                <pre className="p-6 overflow-x-auto">
                                    <code className="text-sm text-slate-300 leading-relaxed">
                                        {section.content}
                                    </code>
                                </pre>
                            </div>
                        </div>
                    )}

                    {section.type === "quote" && section.content && (
                        <blockquote className="border-l-4 border-blue-500 bg-blue-50/50 pl-6 pr-6 py-4 my-8 italic text-lg text-slate-700 rounded-r-lg">
                            "{section.content}"
                        </blockquote>
                    )}

                    {section.type === "timeline" && section.events && (
                        <div className="my-12">
                            <Timeline events={section.events} />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
