"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import ProgramGallery from "@/components/ProgramGallery";
import type { Program } from "@/lib/programs";

const gurujiMeetings: Program = {
    folder: "GurujiMeetings",
    title: "Guruji's Meetings",
    desc: "Gatherings and darshans with Guruji â€” moments of guidance, blessing and connection with the community.",
    images: [
        {
            src: "/guruji-meeting-mohan-bhagwat-02.jpeg",
            title: "Guruji with Dr. Mohan Bhagwat Ji",
            description: "Dr. Mohan Bhagwat Ji, Sarsanghchalak (Chief) of the RSS.",
        },
        {
            src: "/guruji-meeting-mohan-bhagwat-01.jpeg",
            title: "Guruji with Dr. Mohan Bhagwat Ji",
            description: "Dr. Mohan Bhagwat Ji, Sarsanghchalak (Chief) of the RSS.",
        },
        {
            src: "/sdf (71).webp",
            title: "Guruji with Shri Gajendra Singh Shekhawat Ji",
            description: "Union Cabinet Minister, Government of India",
        },
        {
            src: "/sdf (68).webp",
            title: "Guruji with Shri Rajendra Vishwanath Arlekar Ji",
            description: "Governor of Tamil Nadu, at Raj Bhavan.",
        },
        {
            src: "/sdf (25).webp",
            title: "Guruji with Shri Rajendra Vishwanath Arlekar Ji",
            description: "Governor of Tamil Nadu, at Raj Bhavan.",
        },
        {
            src: "/sdf (3).webp",
            title: "Guruji with Shri Rajendra Vishwanath Arlekar Ji",
            description: "Governor of Tamil Nadu, at Raj Bhavan.",
        },
        {
            src: "/sdf (2).webp",
            title: "Guruji with Shri Rajendra Vishwanath Arlekar Ji",
            description: "Governor of Tamil Nadu, at Raj Bhavan.",
        },
        {
            src: "/sdf (69).webp",
            title: "Guruji with Shri Ramdas Athawale Ji",
            description: "Union Minister of State for Social Justice and Empowerment",
        },
        {
            src: "/sdf (73).webp",
            title: "Guruji with Shri Brajesh Pathak Ji",
            description: "Deputy Chief Minister and Minister for Medical Health & Family Welfare, Uttar Pradesh",
        },
        {
            src: "/sdf (5).webp",
            title: "Guruji with Shri Alok Kumar Ji",
            description: "Shri Alok Kumar Ji, the International President of the Vishva Hindu Parishad (VHP).",
        },
        {
            src: "/sdf (48).webp",
            title: "Guruji with Shri Alok Kumar Ji",
            description: "Shri Alok Kumar Ji, the International President of the Vishva Hindu Parishad (VHP).",
        },
        {
            src: "/sdf (39).webp",
            title: "Guruji with Shri Alok Kumar Ji",
            description: "Shri Alok Kumar Ji, the International President of the Vishva Hindu Parishad (VHP).",
        },
    ],
};

const ravindraPuriMeetings: Program = {
    folder: "GurujiWithRavindraPuriJiMaharaj",
    title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
    desc: "Moments from Guruji's meetings with Ravindra Puri Ji Maharaj.",
    images: [
        {
            src: "/sdf (4).webp",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A moment from Guruji's meeting with Ravindra Puri Ji Maharaj.",
        },
        {
            src: "/sdf (75).webp",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A gathering with Guruji and fellow saints.",
        },
        {
            src: "/sdf-1(14).webp",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A spiritual gathering with Guruji and fellow saints.",
        },
        {
            src: "/ravindra-puri-meeting-04.jpeg",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A moment shared by Guruji and Ravindra Puri Ji Maharaj.",
        },
        {
            src: "/ravindra-puri-meeting-05.jpeg",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A moment shared by Guruji and Ravindra Puri Ji Maharaj.",
        },
        {
            src: "/ravindra-puri-meeting-07.jpeg",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A moment shared by Guruji and Ravindra Puri Ji Maharaj.",
        },
        {
            src: "/ravindra-puri-meeting-08.jpeg",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A moment shared by Guruji and Ravindra Puri Ji Maharaj.",
        },
        {
            src: "/ravindra-puri-meeting-09.jpeg",
            title: "Guruji with Mahant Ravindra Puri Ji Maharaj",
            description: "A moment shared by Guruji and Ravindra Puri Ji Maharaj.",
        },
    ],
};

const kumbhMela: Program = {
    folder: "KumbhMela",
    title: "Kumbh Mela",
    desc: "Moments and activities from the Kumbh Mela.",
    images: [
        {
            src: "/kumbhmela-01.webp",
            title: "Guruji with Swami Kailashanand Giri Ji",
            description: "At the Kumbh Mela.",
        },
        {
            src: "/parishad-06.webp",
            title: "Kumbh Mela Gathering",
            description: "Guruji and fellow saints at a Kumbh Mela gathering.",
        },
        {
            src: "/parishad-07.webp",
            title: "Kumbh Mela Gathering",
            description: "Guruji and fellow saints at a Kumbh Mela gathering.",
        },
        {
            src: "/sdf-1(14).webp",
            title: "Kumbh Mela Procession",
            description: "Saints and devotees gathered at the Kumbh Mela.",
        },
        {
            src: "/sdf-1(18).webp",
            title: "Kumbh Mela Gathering",
            description: "A gathering of saints at the Kumbh Mela.",
        },
        {
            src: "/sdf-1(24).webp",
            title: "Kumbh Mela Gathering",
            description: "A spiritual gathering with Guruji and fellow saints.",
        },
        {
            src: "/sdf-1(25).webp",
            title: "Kumbh Mela Gathering",
            description: "",
        },
        {
            src: "/sdf-1(28).webp",
            title: "Kumbh Mela Gathering",
            description: "Guruji with Acharya Lokesh Muni Ji and Swami Kailashanand Giri Ji.",
        },
        {
            src: "/sdf-1(21).webp",
            title: "Kumbh Mela Gathering",
            description: "Guruji with Acharya Lokesh Muni Ji, Mahant Ravindra Puri Ji Maharaj and Swami Balkanand Giri Ji.",
        },
        {
            src: "/sdf-1(32).webp",
            title: "Kumbh Mela Gathering",
            description: "Guruji meeting with fellow saints at the Kumbh Mela.",
        },
        {
            src: "/sdf-1(35).webp",
            title: "Kumbh Mela Gathering",
            description: "Guruji with fellow saints at the Kumbh Mela.",
        },
        {
            src: "/sdf-1(38).webp",
            title: "Guruji at the Kumbh Mela",
            description: "A moment with Guruji at the Kumbh Mela.",
        },
        {
            src: "/sdf-1(45).webp",
            title: "Kumbh Mela Gathering",
            description: "Saints gathered with Guruji at the Kumbh Mela.",
        },
    ],
};

const oneNationOneElectionUttarakhand: Program = {
    folder: "OneNationOneElectionUttarakhand",
    title: "One Nation One Election at Uttarakhand",
    desc: "Moments from the One Nation One Election initiative in Uttarakhand.",
    images: [
        {
            src: "/one-nation-one-election-uttarakhand-01.jpg",
            title: "Sant Samagam",
            description: "One Nation, One Election at Uttarakhand.",
        },
        {
            src: "/one-nation-one-election-uttarakhand-02.jpg",
            title: "Sant Samagam",
            description: "One Nation, One Election at  Uttarakhand.",
        },
        {
            src: "/one-nation-one-election-uttarakhand-03.jpg",
            title: "Sant Samagam",
            description: "One Nation, One Election at Uttarakhand.",
        },
        {
            src: "/one-nation-one-election-uttarakhand-04.jpg",
            title: "Sant Samagam",
            description: "One Nation, One Election at Uttarakhand.                                                                              BNMGN Uttarakhand.",
        },
        {
            src: "/ONOE-08.webp",
            title: "Sant Samagam",
            description: "One Nation, One Election at Uttarakhand.                                                                              BNMGN Uttarakhand.",
        },
        {
            src: "/ONOE-09.webp",
            title: "Sant Samagam",
            description: "One Nation, One Election at Uttarakhand.                                                                              BNMGN Uttarakhand.",
        },
        {
            src: "/ONOE-10.webp",
            title: "Sant Samagam",
            description: "One Nation, One Election at Uttarakhand.                                                                              BNMGN Uttarakhand.",
        },
    ],
};

const goaSpiritualFestival: Program = {
    folder: "GoaSpiritualFestival",
    title: "Goa Spiritual Festival",
    desc: "Scenes from the Goa Spiritual Festival, bringing the community together by the sea.",
    images: [
        {
            src: "/goa-spiritual-festival-01.jpeg",
            title: "Goa Spiritual Festival",
            description: "A gathering of devotees by the shore in Goa.",
        },
        {
            src: "/goa-spiritual-festival-02.jpeg",
            title: "Goa Spiritual Festival",
            description: "Devotees gather for the spiritual festival in Goa.",
        },
        {
            src: "/goa-spiritual-festival-03.jpeg",
            title: "Goa Spiritual Festival",
            description: "A view of the festival gathering in Goa.",
        },
        {
            src: "/goa-spiritual-festival-04.jpeg",
            title: "Goa Spiritual Festival",
            description: "The festival gathering along the Goa coastline.",
        },
        {
            src: "/goa-spiritual-festival-05.jpeg",
            title: "Goa Spiritual Festival",
            description: "Festival scenes by the sea in Goa.",
        },
        {
            src: "/goa-spiritual-festival-06.jpeg",
            title: "Goa Spiritual Festival",
            description: "Devotees gathered for the spiritual festival.",
        },
        {
            src: "/goa-spiritual-festival-07.jpeg",
            title: "Goa Spiritual Festival",
            description: "Aerial view of the gathering on the shore.",
        },
        {
            src: "/goa-spiritual-festival-08.jpeg",
            title: "Goa Spiritual Festival",
            description: "Aerial scenes from the Goa Spiritual Festival.",
        },
        {
            src: "/goa-spiritual-festival-09.jpeg",
            title: "Goa Spiritual Festival",
            description: "The community gathered at the festival in Goa.",
        },
        {
            src: "/sacredpooja-14.webp",
            title: "Goa Spiritual Festival",
            description: "Guruji with Governor of Goa, Shri. Pusapati Ashok Gajapathi Raju and Padma Shri Sadguru Brahmeshanand Acharya Swamiji",
        },
        {
            src: "/sacredpooja-11.webp",
            title: "Goa Spiritual Festival",
            description: "Guruji with Padma Shri Sadguru Brahmeshanand Acharya Swamiji",
        },
        {
            src: "/sacredpooja-12.webp",
            title: "Goa Spiritual Festival",
            description: "Guruji with Shri Sudin Dhavalikar (Cabinet Minister in the Government of Goa)",
        },
        {
            src: "/sacredpooja-13.webp",
            title: "Goa Spiritual Festival",
            description: "Guruji with Padma Shri Sadguru Brahmeshanand Acharya Swamiji",
        },
    ],
};

const jawaharSinghBedhamMeeting: Program = {
    folder: "At Rajasthan",
    title: "At Rajasthan",
    desc: "Moments from a special meetings at Rajasthan",
    images: [
        {
            src: "/parishad-01.webp",
            title: "A special meeting with Shri Jawahar Singh Bedham Ji.",
            description: "A special meeting with Shri Jawahar Singh Bedham Ji.",
        },
        {
            src: "/parishad-02.webp",
            title: "A special meeting with Shri Jawahar Singh Bedham Ji.",
            description: "A special meeting with Shri Jawahar Singh Bedham Ji.",
        },
        {
            src: "/parishad-03.webp",
            title: "A special meeting with Shri Jawahar Singh Bedham Ji.",
            description: "A special meeting with Shri Jawahar Singh Bedham Ji.",
        },
        {
            src: "/parishad-04.webp",
            title: "A special meeting with Shri Jawahar Singh Bedham Ji.",
            description: "A special meeting with Shri Jawahar Singh Bedham Ji.",
        },
        {
            src: "/parishad-05.webp",
            title: "A special meeting with Shri Jawahar Singh Bedham Ji.",
            description: "A special meeting with Shri Jawahar Singh Bedham Ji.",
        },
        {
            src: "/RajGaushala.webp",
            title: "Visit to Raj Gaushala",
            description: "A visit to Raj Gaushala and its cows.",
        },
        {
            src: "/RajGaushala-2.webp",
            title: "Visit to Raj Gaushala with Shri Madan Dilawar Ji (Cabinet Minister for School Education in Rajasthan)",
            description: "A visit to Raj Gaushala and its cows.",
        },
        {
            src: "/RajGaushala-1.webp",
            title: "Visit to Raj Gaushala with Shri Madan Dilawar Ji (Cabinet Minister for School Education in Rajasthan)",
            description: "A visit to Raj Gaushala and its cows.",
        },
        {
            src: "/RajGaushala-3.webp",
            title: "Visit to Raj Gaushala with Shri Madan Dilawar Ji (Cabinet Minister for School Education in Rajasthan)",
            description: "A visit to Raj Gaushala and its cows.",
        },
        {
            src: "/RajGaushala-4.webp",
            title: "Visit to Raj Gaushala with Shri Madan Dilawar Ji (Cabinet Minister for School Education in Rajasthan)",
            description: "A visit to Raj Gaushala and its cows.",
        },
    ],
};

const randomClicks: Program = {
    folder: "RandomClicks",
    title: "Random Clicks",
    desc: "Candid moments captured along the way.",
    images: [6, 7, 8, 9, 10, 11].map((number) => ({
        src: `/sdf (${number}).webp`,
        title: `A candid moment ${String(number - 5).padStart(2, "0")}`,
        description: "",
    })),
};



const categories = [
    gurujiMeetings,
    ravindraPuriMeetings,
    kumbhMela,
    oneNationOneElectionUttarakhand,
    goaSpiritualFestival,
    jawaharSinghBedhamMeeting,
    randomClicks,
];

export default function InitiativesContent() {
    const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState<Program | null>(null);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const activeCategory = categories[activeCategoryIndex];

    const openImage = (index: number) => {
        setSelectedImageIndex(index);
        setSelectedCategory(activeCategory);
    };

    return (
        <>
            <section className="bg-background px-5 py-16 md:px-10 md:py-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto max-w-2xl text-center"
                >
                    <span className="eyebrow text-accent">Our Programs</span>
                    <h2 className="mt-4 section-title text-primary-text">
                        Where Dharma Meets Action
                    </h2>
                </motion.div>

                <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
                    <aside aria-label="Initiative categories" className="self-start md:sticky md:top-8">
                        <h3 className="mb-4 px-2 font-heading text-xl text-primary-text">Categories</h3>
                        <nav className="flex gap-2 overflow-x-auto pb-3 md:flex-col md:overflow-visible md:pb-0">
                            {categories.map((category, index) => (
                                <button
                                    key={category.folder}
                                    type="button"
                                    aria-pressed={activeCategoryIndex === index}
                                    onClick={() => setActiveCategoryIndex(index)}
                                    className={`shrink-0 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors md:w-full ${
                                        activeCategoryIndex === index
                                            ? "bg-accent text-white shadow-sm"
                                            : "bg-white text-primary-text hover:bg-accent/10"
                                    }`}
                                >
                                    {category.title}
                                </button>
                            ))}
                        </nav>
                    </aside>

                    <div aria-live="polite" className="min-w-0">
                        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <h3 className="font-heading text-2xl text-primary-text md:text-3xl">
                                    {activeCategory.title}
                                </h3>
                                <p className="mt-2 max-w-3xl text-sm leading-6 text-secondary-text md:text-base">
                                    {activeCategory.desc}
                                </p>
                            </div>
                            <span className="text-sm font-medium text-secondary-text">
                                {activeCategory.images.length} photos
                            </span>
                        </div>

                        {activeCategory.images.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {activeCategory.images.map((image, index) => (
                                    <motion.button
                                        key={`${image.src}-${index}`}
                                        type="button"
                                        onClick={() => openImage(index)}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{ duration: 0.35, delay: Math.min(index * 0.025, 0.2) }}
                                        className="group overflow-hidden rounded-2xl border border-accent/15 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                                        aria-label={`Open ${image.title || activeCategory.title}, photo ${index + 1}`}
                                    >
                                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-primary-text/5">
                                            <Image
                                                src={image.src}
                                                alt={image.title || `${activeCategory.title} photo ${index + 1}`}
                                                fill
                                                sizes="(min-width: 1280px) 28vw, (min-width: 640px) 45vw, 100vw"
                                                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <p className="font-semibold leading-snug text-primary-text">
                                                {image.title || activeCategory.title}
                                            </p>
                                            {image.description && (
                                                <p className="mt-1 line-clamp-2 text-sm leading-6 text-secondary-text">
                                                    {image.description}
                                                </p>
                                            )}
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-accent/30 bg-white p-10 text-center text-secondary-text">
                                Photos coming soon.
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <ProgramGallery
                program={selectedCategory}
                initialIndex={selectedImageIndex}
                onClose={() => setSelectedCategory(null)}
            />
        </>
    );
}


