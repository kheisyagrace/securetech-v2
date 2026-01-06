interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    highlight?: boolean;
}

interface TimelineProps {
    events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
    return (
        <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gray-300 transform md:-translate-x-1/2" />

            {/* Events */}
            <div className="space-y-12">
                {events.map((event, index) => {
                    const isLeft = index % 2 === 0;

                    return (
                        <div
                            key={index}
                            className={`relative flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                                } flex-col md:gap-8`}
                        >
                            {/* Timeline dot */}
                            <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-gray-900 rounded-full border-4 border-white shadow-md transform md:-translate-x-1/2 z-10" />

                            {/* Spacer for mobile */}
                            <div className="md:hidden w-full h-4" />

                            {/* Content */}
                            <div
                                className={`flex-1 ${isLeft ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'
                                    } pl-8 md:pl-0`}
                            >
                                <div
                                    className={`inline-block bg-white border ${event.highlight ? 'border-gray-900 shadow-lg' : 'border-gray-200 shadow-sm'
                                        } rounded-lg p-6 hover:shadow-md transition-shadow`}
                                >
                                    <div
                                        className={`text-sm font-semibold ${event.highlight ? 'text-gray-900' : 'text-gray-600'
                                            } mb-2`}
                                    >
                                        {event.year}
                                    </div>
                                    <h3 className="font-serif text-xl font-semibold text-gray-900 mb-2">
                                        {event.title}
                                    </h3>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {event.description}
                                    </p>
                                </div>
                            </div>

                            {/* Empty spacer for alternating layout */}
                            <div className="hidden md:block flex-1" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
