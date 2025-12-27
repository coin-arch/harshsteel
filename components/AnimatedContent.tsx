'use client';

import { ArrowRight, CheckCircle2, Printer, Download, Sparkles, FileText } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AnimatedContent({ contentBlocks }: { contentBlocks: any[] }) {
    if (!contentBlocks || !Array.isArray(contentBlocks) || contentBlocks.length === 0) {
        return (
            <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-200 shadow-sm">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Printer className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">Content Pending</h3>
                <p className="text-slate-500 font-medium">Detailed specifications are being updated.</p>
            </div>
        );
    }

    return (
        <div className="space-y-12 max-w-5xl mx-auto">
            {contentBlocks.map((block: any, index: number) => {
                switch (block.type) {
                    case 'paragraph':
                        return (
                            <p
                                key={index}
                                className="text-slate-600 leading-relaxed text-base md:text-lg mb-8 max-w-4xl text-justify"
                            >
                                {block.content}
                            </p>
                        );

                    case 'heading':
                        const HeaderTag = `h${block.level || 2}` as any;
                        const isMain = block.level === 1 || block.level === 2;
                        return (
                            <div key={index}>
                                <HeaderTag
                                    className={`
                                        ${isMain
                                            ? 'text-3xl md:text-4xl font-black text-slate-900 mt-16 mb-8 pb-4 border-b-2 border-primary/10'
                                            : 'text-2xl font-bold text-slate-800 mt-10 mb-6'
                                        }
                                        flex items-center gap-3 tracking-tight
                                    `}
                                >
                                    {isMain && <span className="w-2 h-10 bg-gradient-to-b from-primary to-amber-600 rounded-full hidden sm:block shadow-lg shadow-primary/30"></span>}
                                    {block.content}
                                </HeaderTag>
                            </div>
                        );

                    case 'list':
                        const ListTag = block.listType === 'ol' ? 'ol' : 'ul';
                        return (
                            <div
                                key={index}
                                className="my-10 bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 lg:p-10 border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors duration-700"></div>
                                <ListTag className="space-y-5 relative z-10">
                                    {block.items?.map((item: string, i: number) => (
                                        <li
                                            key={i}
                                            className="flex items-start gap-4 text-slate-700 group/item"
                                        >
                                            <div className="min-w-6 pt-1.5">
                                                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover/item:bg-primary group-hover/item:text-white transition-all duration-300">
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                </div>
                                            </div>
                                            <span className="font-medium text-lg leading-relaxed">{item}</span>
                                        </li>
                                    ))}
                                </ListTag>
                            </div>
                        );

                    case 'link_grid':
                        return (
                            <div key={index} className="my-10">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {block.links?.map((link: any, i: number) => {
                                        const hasImage = !!link.image;
                                        return (
                                            <Link
                                                key={i}
                                                href={link.href}
                                                className={`
                                                    group relative flex flex-col p-8 
                                                    bg-white rounded-[2rem] 
                                                    border border-slate-100 
                                                    shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] 
                                                    hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] 
                                                    hover:border-primary/20 
                                                    transition-all duration-500 overflow-hidden
                                                    ${hasImage ? 'items-center text-center' : 'justify-between'}
                                                `}
                                            >
                                                {/* Gradient Glow Effect on Hover */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:via-primary/5 group-hover:to-primary/10 transition-colors duration-500" />

                                                {/* Image Handling */}
                                                {hasImage && (
                                                    <div className="relative z-10 mb-8 w-full flex justify-center h-52">
                                                        <Image
                                                            src={link.image}
                                                            alt={link.text}
                                                            fill
                                                            className="object-contain drop-shadow-lg group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-500"
                                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                        />
                                                    </div>
                                                )}

                                                <div className="relative z-10 flex-grow flex flex-col justify-center">
                                                    <span className={`font-bold text-slate-800 group-hover:text-primary transition-colors text-xl md:text-2xl leading-tight`}>
                                                        {link.text}
                                                    </span>
                                                    {/* Optional: Add a small line or decorative element? No, keep clean. */}
                                                </div>

                                                <div className={`relative z-10 w-full flex items-center ${hasImage ? 'justify-center mt-6' : 'justify-end mt-4'}`}>
                                                    <div className={`
                                                        h-12 w-12 rounded-full 
                                                        bg-slate-50 text-primary border border-slate-100
                                                        group-hover:bg-primary group-hover:text-white group-hover:border-primary
                                                        flex items-center justify-center 
                                                        transition-all duration-300 transform group-hover:scale-110 shadow-sm
                                                    `}>
                                                        <ArrowRight className="w-6 h-6" />
                                                    </div>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        );

                    case 'gallery':
                        return (
                            <div key={index} className="my-16">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {block.items?.map((item: any, i: number) => (
                                        <div key={i} className="group relative flex flex-col items-center text-center p-0 bg-white rounded-[2rem] border border-slate-100 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden">

                                            {/* Header Stripe */}
                                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                            <div className="relative w-full h-96 overflow-hidden bg-slate-50/50 flex items-center justify-center">
                                                {item.image ? (
                                                    <div className="relative w-full h-full p-6">
                                                        <Image
                                                            src={item.image}
                                                            alt={item.alt || item.caption}
                                                            fill
                                                            className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out"
                                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                        />
                                                    </div>
                                                ) : (
                                                    <FileText className="w-16 h-16 text-slate-300" />
                                                )}
                                            </div>
                                            <div className="p-6 w-full bg-white relative z-10">
                                                <h4 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">
                                                    {item.caption}
                                                </h4>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );

                    case 'table':
                        // Fallback for legacy data (should be replaced by migration)
                        const headers = block.headers || [];
                        const rows = block.rows || [];

                        // Check if data is in new format (Array of Arrays of Objects) or legacy (Array of Strings)
                        // Heuristic: Check if first item of first header row is an object
                        const isNewFormat = Array.isArray(headers[0]) && typeof headers[0][0] === 'object';

                        return (
                            <div
                                key={index}
                                className="my-12 overflow-hidden rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 bg-white ring-1 ring-slate-100/50"
                            >
                                <div className="overflow-x-auto custom-scrollbar">
                                    <table className="w-full text-left border-collapse text-sm md:text-base">
                                        {headers.length > 0 && (
                                            <thead>
                                                {isNewFormat ? (
                                                    // NEW FORMAT: Headers is Array<Array<Cell>>
                                                    headers.map((row: any[], i: number) => (
                                                        <tr
                                                            key={i}
                                                            className="bg-slate-900 text-white border-b border-slate-700 last:border-b-4 last:border-amber-500"
                                                        >
                                                            {row.map((cell: any, j: number) => (
                                                                <th
                                                                    key={j}
                                                                    colSpan={cell.colSpan || 1}
                                                                    rowSpan={cell.rowSpan || 1}
                                                                    className="p-4 lg:p-5 font-bold tracking-wide border-r border-slate-800 last:border-r-0 whitespace-nowrap text-sm uppercase text-center align-middle"
                                                                >
                                                                    {cell.content}
                                                                </th>
                                                            ))}
                                                        </tr>
                                                    ))
                                                ) : (
                                                    // LEGACY FORMAT: Headers is Array<String> (Single row)
                                                    <tr className="bg-slate-900 text-white relative">
                                                        {headers.map((h: string, i: number) => (
                                                            <th key={i} className="p-5 lg:p-6 font-bold tracking-wide first:pl-8 last:pr-8 border-b-4 border-amber-500 whitespace-nowrap text-sm uppercase text-center first:text-left">
                                                                {h}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                )}
                                            </thead>
                                        )}
                                        <tbody className="divide-y divide-slate-100">
                                            {rows.map((row: any[], i: number) => (
                                                <tr key={i} className="hover:bg-slate-50 transition-colors duration-200 even:bg-slate-50/30 group">
                                                    {row.map((cell: any, j: number) => {
                                                        // Handle both new Object format and legacy String format
                                                        const content = typeof cell === 'object' ? cell.content : cell;
                                                        const colSpan = typeof cell === 'object' ? (cell.colSpan || 1) : 1;
                                                        const rowSpan = typeof cell === 'object' ? (cell.rowSpan || 1) : 1;
                                                        const image = typeof cell === 'object' ? cell.image : null;

                                                        return (
                                                            <td
                                                                key={j}
                                                                colSpan={colSpan}
                                                                rowSpan={rowSpan}
                                                                className="p-5 lg:p-6 text-slate-700 font-medium first:pl-8 last:pr-8 border-r last:border-r-0 border-slate-100 last:text-slate-600 leading-relaxed group-hover:text-slate-900 transition-colors text-center first:text-left align-middle"
                                                            >
                                                                {/* Image in cell */}
                                                                {image && (
                                                                    <div className="flex justify-center mb-3">
                                                                        <div className="relative p-2 bg-white rounded-lg border border-slate-100 shadow-sm w-[150px] h-[150px]">
                                                                            <Image
                                                                                src={image}
                                                                                alt={String(content)}
                                                                                fill
                                                                                className="object-contain mix-blend-multiply hover:scale-110 transition-transform duration-300 cursor-zoom-in"
                                                                                sizes="150px"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                )}
                                                                <span className={image ? "font-semibold text-slate-700 text-lg block text-center" : ""}>
                                                                    {content}
                                                                </span>
                                                            </td>
                                                        );
                                                    })}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        );

                    default:
                        return null;
                }
            })}
        </div>
    );
}
