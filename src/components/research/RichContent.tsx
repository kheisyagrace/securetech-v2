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
                            <div className="relative w-full h-96 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                                <Image
                                    src={section.src}
                                    alt={section.alt || ""}
                                    fill
                                    className="object-contain"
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
                        <div className="overflow-x-auto my-6">
                            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                                <thead className="bg-gray-50">
                                    <tr>
                                        {section.headers.map((header, i) => (
                                            <th
                                                key={i}
                                                className="px-6 py-3 text-left text-sm font-semibold text-gray-900 border-b border-gray-200"
                                            >
                                                {header}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {section.rows.map((row, i) => (
                                        <tr key={i} className="hover:bg-gray-50 transition">
                                            {row.map((cell, j) => (
                                                <td
                                                    key={j}
                                                    className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap"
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
                        <div className="my-6">
                            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                                <div className="bg-gray-800 px-4 py-2 border-b border-gray-700">
                                    <span className="text-xs text-gray-400 font-mono">
                                        {section.language || "code"}
                                    </span>
                                </div>
                                <pre className="p-4 overflow-x-auto">
                                    <code className="text-sm text-gray-100 font-mono leading-relaxed">
                                        {section.content}
                                    </code>
                                </pre>
                            </div>
                        </div>
                    )}

                    {section.type === "quote" && section.content && (
                        <blockquote className="border-l-4 border-gray-300 pl-6 py-2 my-6 italic text-lg text-gray-700">
                            {section.content}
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
