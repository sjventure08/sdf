"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { PiBowlFood, PiHandHeart, PiFlowerLotus } from "react-icons/pi";

const values = [
    {
        icon: PiBowlFood,
        title: "A nourishing meal",
        description: "Sharing food is a simple, meaningful way to care for one another.",
    },
    {
        icon: PiHandHeart,
        title: "Seva in action",
        description: "Every act of service can help build a more compassionate community.",
    },
    {
        icon: PiFlowerLotus,
        title: "Dignity and care",
        description: "We believe support should be offered with warmth, respect, and humanity.",
    },
];

export default function FeedBySDF() {
    return (
        <section id="feedbysdf" className="overflow-hidden bg-cream px-8 py-16 md:px-16 md:py-24">
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="eyebrow text-accent">Food seva</span>
                    <h2 className="mt-5 font-heading text-5xl leading-[1.05] text-primary-text md:text-7xl">
                        Feed<span className="text-accent">BySDF</span>
                    </h2>
                    <p className="mt-6 max-w-xl text-lg leading-8 text-secondary-text md:text-xl">
                        A meal shared is care in action. FeedBySDF brings the spirit of seva to
                        the simple act of sharing food, with dignity and compassion at its heart.
                    </p>
                    <Link href="/contact" className="btn btn-primary mt-8">
                        Get involved <span aria-hidden="true">→</span>
                    </Link>
                </motion.div>

                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                    {values.map(({ icon: Icon, title, description }, index) => (
                        <motion.article
                            key={title}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="rounded-2xl border border-gold/20 bg-white/75 p-5 md:p-6"
                        >
                            <div className="flex items-start gap-4">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <h3 className="card-title text-primary-text">{title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-secondary-text">{description}</p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
