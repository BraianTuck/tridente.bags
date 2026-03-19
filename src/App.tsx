import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, ArrowRight, Instagram, Facebook, Twitter, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://instagram.fmvd2-1.fna.fbcdn.net/v/t51.82787-15/651057244_17986854092956495_8906640818503144440_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=Mzg1MjAzNTUyMDI1NjM1NDM4Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=T8z0BsHCzFMQ7kNvwHA-kjj&_nc_oc=AdqByIcEMps-IXe2C7Y13A16NtMr1np1cQLIGlCHVW-WTtR2TiITkzc5GSLfdJn7j-O8myrZruMcBqXyssQ8NSyh&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfwQqYhD6pdw9G3qR1jQ2YgVKzDiziMUxxEmZNYUC6Z8RQ&oe=69C26229',
    title: 'Elegancia Atemporal',
    subtitle: 'en Cuero',
  },
  {
    id: 2,
    image: 'https://instagram.fmvd4-1.fna.fbcdn.net/v/t51.82787-15/651110139_17986592846956495_4136065139930877557_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=Mzg1MDU1MTc2MzAzNjkxMDM5Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=y0Mw0nYEIeMQ7kNvwFUoDff&_nc_oc=Adqu3CIZanK2ciKPpDzs8PtikQbdgELGV8vIsx6x8k8xhkuskv2X_S9HzZ_AqLv-vSO2Ub3wIIJLFriO6MitQ3nS&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd4-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfyaulmhEcCK0L0KJoIfE_iFr37rYwc0PH41a7lDefUCHw&oe=69C256CC',
    title: 'Artesanía Pura',
    subtitle: 'Hecho a Mano',
  },
  {
    id: 3,
    image: 'https://instagram.fmvd1-1.fna.fbcdn.net/v/t51.82787-15/649909764_17986343534956495_2993561318401965520_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=Mzg0OTA3OTA2NTg2OTkwNjM1Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=ehxMFQbmb7oQ7kNvwG_bcLw&_nc_oc=Adqpi98JigjXNKxcNTkqV20FeEMakXDAFhSqaDtHTT6gS5iv1uRpNuwKB13sTLifzU2glvhKtIDmIRugY9P2S956&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd1-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfwBvItL50lpNStYibqAxoMj14pHvSSKNNcJ5iqvx09m7w&oe=69C23625',
    title: 'Diseño Audaz',
    subtitle: 'Nueva Colección',
  },
  {
    id: 4,
    image: 'https://instagram.fmvd2-2.fna.fbcdn.net/v/t51.82787-15/587019533_17975116205956495_7532602376095715219_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=Mzc3MjkzMTA4Mjg4ODAxMDEyNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=MgFfhuHT2FIQ7kNvwFr-Lyi&_nc_oc=AdpSeAqiZxHyN-xKblsgyT1nY5vGa4aMVvntytBKDLpIBbFw_pX5qKMf8CcxCDkIC_4fOiBN_7pAXJLIiVfeCUDo&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-2.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfwzCGwTbnGnN2MiV_qM0WdyKBFLrGixocKxZBqbPoJx1w&oe=69C23FA3',
    title: 'Estilo Urbano',
    subtitle: 'Mochilas Premium',
  },
  {
    id: 5,
    image: 'https://instagram.fmvd3-1.fna.fbcdn.net/v/t51.82787-15/587086717_17975247800956495_1940030923686921236_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=Mzc3Mzg5MzQxMjU3MjM0MjM2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=GsQZUAkgnuwQ7kNvwH8cYjd&_nc_oc=AdrdpZITTbA4f1Qi6qW6dSVWSTefXyjSmW7W_Z_cUwy2AurLoIiwFd2JiK3o2MfaEox6yvEitBFfPXwIfB4B1_Pn&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd3-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfxGPYvMCsgdSJeWO1eqD9h8KH0_Z-Bu_8bxIAbE4xFFzw&oe=69C2460E',
    title: 'Detalles Únicos',
    subtitle: 'Calidad Superior',
  }
];

const BEST_SELLERS = [
  { id: 1, name: 'Mochila Urbana "Roma"', price: '$290', image: 'https://instagram.fmvd3-1.fna.fbcdn.net/v/t51.82787-15/610693392_17979977333956495_2775719785737695474_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgwNjQ2MDc2NDUyNjQ2MjM0Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=yIxX1ONqz60Q7kNvwHXMyBt&_nc_oc=AdqQP0qvtzzoKfu_KEXPqfzID7h_UPbpkOvfLy-p4moR9IlVlQxxYDadBi2PDHN_l5sfZaEFca1VTbAImv3b5WNc&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd3-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfwWIV0AifGCyfY6xyKr97046orQhXNP14GVH5X6EkyPeg&oe=69C251D3' },
  { id: 2, name: 'Mini Bag "Capri"', price: '$150', image: 'https://instagram.fmvd2-2.fna.fbcdn.net/v/t51.82787-15/612426229_17979976604956495_5638436869837920524_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzgwNjQ1ODkwODQ5NjU3ODcxMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=X09ki5a2KugQ7kNvwFrvEuJ&_nc_oc=AdoK385a_8ZgD8kjcr_d5cObhic4gNE1c13Q6o36EaJ6jp6J3LYE-ju9uUk1wF-VlYZhgQSy3MYHnhAhyWsmSkWi&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-2.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfyoW_uWrHKGGe6ZcDoo63u4grNSPNHJjgwvqyh1FZsokg&oe=69C23172' },
  { id: 3, name: 'Bolso Hobo "Florencia"', price: '$260', image: 'https://instagram.fmvd4-1.fna.fbcdn.net/v/t51.82787-15/605108105_17978154242956495_6990513472488719570_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzc5NDA1NTQ3OTkwMDA3NzM4Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=pNP7ByWaI7oQ7kNvwE4-xCT&_nc_oc=Ado6k_Ll5Uij1NbIxgM9C41-8LBhXljoGnlgsJyi0bBLZn0C8B2kQpXI7ptvuwobVQXqZJ-cv3MngeOrn1m4XqnM&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd4-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfymEsbhcZhqLSth5joqDh4kk9JQamkS0CKe-mdBcL0iWA&oe=69C2622B' },
  { id: 4, name: 'Tote Clásico "Milán"', price: '$240', image: 'https://instagram.fmvd2-1.fna.fbcdn.net/v/t51.82787-15/603978135_17978038622956495_6695894009858966039_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=Mzc5MzI3NDQ2NTEwMzcyMzE5OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzIifQ%3D%3D&_nc_ohc=NNZhHefGI_0Q7kNvwHH6Z3V&_nc_oc=AdqvYuxx97Q8dTuXBda2-3ytGXi8E-bR7tqfVOH9eiiGKlcDQckZqg-5bpXaLxHf51QQgctrR6HjRBv7kylv1n1A&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfwocIF5kdlFvdAG2linScGeDCytg1sclTA2iv9DCsIbxw&oe=69C24EE0' },
  { id: 5, name: 'Cartera de Mano "Luna"', price: '$210', image: 'https://instagram.fmvd2-1.fna.fbcdn.net/v/t51.82787-15/587671356_17977843574956495_506763829576613066_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=Mzc5MTkyNjY1NzIxMzc3Mjk5OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=eV0f219graUQ7kNvwGZohzH&_nc_oc=AdoGYfLoLD2u6dct2TL9IGI7qHosslkzv0rvS58iHj3ZGW2w1c9md46I_bOKSovAShN30phU6WQVIMLHn0G9mgAi&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_Afya0KWmoFAa06Bb-GL2k-Upk6xqP85yaYBKCjv9VNUuoA&oe=69C23BDD' },
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Tote Clásico "Milán"',
    description: 'Espacioso y elegante, ideal para el día a día. Cuero de grano completo con acabados a mano.',
    price: '$240',
    image: 'https://instagram.fmvd2-2.fna.fbcdn.net/v/t51.71878-15/591173591_1545856033321393_5573593264769489939_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=106&ig_cache_key=Mzc5MDQ0Mzg2MjQ5NDkxMTI1OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=lfyP0x3j828Q7kNvwEelZVu&_nc_oc=Adqwx9fZVk23acWfZk6OUgJiGFbFbL5Fjo04W5Pbw3SWYLj0jCiO5sy7sOMFm3bBnp988NOJUA-2V0FIwqS1g_PT&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-2.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfxVpUTVVfD4sz9v5rcDDkruri7Z5y88tYu5xd4QbmXIGw&oe=69C233DD',
    isNew: true,
  },
  {
    id: 2,
    name: 'Bandolera "Siena"',
    description: 'Ligera y versátil, perfecta para llevar lo esencial. Correa ajustable y herrajes dorados.',
    price: '$180',
    image: 'https://instagram.fmvd1-1.fna.fbcdn.net/v/t51.82787-15/590391489_17977401245956495_1186577569123429334_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=Mzc4ODkwNTc2OTExNTcwMjI4OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=UmmzkrXtIKoQ7kNvwF8RWcc&_nc_oc=AdrNlau3x3dcuqAFttJOr5fP_k1RMGRitg6YV7wg_6Ok_Jruy51cQ_nDxJwjHDBbcCTnQNpbcgJtoFkn_KzTcf-h&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd1-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfybBPEsiOlruf1R2C5Uke-hZG0SAn0cA89HE_KbxBgJ2A&oe=69C2553B',
  },
  {
    id: 3,
    name: 'Cartera de Mano "Luna"',
    description: 'Diseño estructurado para tus eventos más exclusivos. Interior forrado en gamuza.',
    price: '$210',
    image: 'https://instagram.fmvd3-1.fna.fbcdn.net/v/t51.82787-15/587086717_17975247800956495_1940030923686921236_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=Mzc3Mzg5MzQxMjU3MjM0MjM2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=GsQZUAkgnuwQ7kNvwH8cYjd&_nc_oc=AdrdpZITTbA4f1Qi6qW6dSVWSTefXyjSmW7W_Z_cUwy2AurLoIiwFd2JiK3o2MfaEox6yvEitBFfPXwIfB4B1_Pn&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd3-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfxGPYvMCsgdSJeWO1eqD9h8KH0_Z-Bu_8bxIAbE4xFFzw&oe=69C2460E',
  },
  {
    id: 4,
    name: 'Mochila Urbana "Roma"',
    description: 'Comodidad sin sacrificar el estilo. Múltiples compartimentos y cuero resistente al agua.',
    price: '$290',
    image: 'https://instagram.fmvd2-2.fna.fbcdn.net/v/t51.82787-15/587019533_17975116205956495_7532602376095715219_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=Mzc3MjkzMTA4Mjg4ODAxMDEyNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=MgFfhuHT2FIQ7kNvwFr-Lyi&_nc_oc=AdpSeAqiZxHyN-xKblsgyT1nY5vGa4aMVvntytBKDLpIBbFw_pX5qKMf8CcxCDkIC_4fOiBN_7pAXJLIiVfeCUDo&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-2.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfwzCGwTbnGnN2MiV_qM0WdyKBFLrGixocKxZBqbPoJx1w&oe=69C23FA3',
    isNew: true,
  },
  {
    id: 5,
    name: 'Bolso Hobo "Florencia"',
    description: 'Silueta relajada y cuero extra suave. Un clásico bohemio reinventado.',
    price: '$260',
    image: 'https://instagram.fmvd1-1.fna.fbcdn.net/v/t51.71878-15/587302002_26050865601181904_8448288657954239197_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=103&ig_cache_key=Mzc3MjkxNDEwOTA0MzAxMTA3OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTM2LnNkci5DMyJ9&_nc_ohc=9mnC_wHNXqoQ7kNvwFfgEJI&_nc_oc=AdpLS-rXs9cENEFHRKFHmX2SZUGo9YdOUHYxpyc_4TuzSjgiKtbUXZuuy9HDLu0G3DaKWUCN993YbzEZs3Hw0K8y&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd1-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_Afyp40_5H8aG7reppPKLdaHhqQ9bxk8y26ZH1qf2Grh71A&oe=69C23C03',
  },
  {
    id: 6,
    name: 'Mini Bag "Capri"',
    description: 'Pequeña en tamaño, grande en personalidad. El acento perfecto para cualquier look.',
    price: '$150',
    image: 'https://instagram.fmvd2-2.fna.fbcdn.net/v/t51.82787-15/584054693_17974582103956495_7406718726467521279_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=Mzc2ODg2NDY4ODQ0OTc3NjU1NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=M2cAXz3agtwQ7kNvwEEAR4R&_nc_oc=AdqHVCgb81wQBetq9tf_IPsFSVwmuW3xvJHrxCHErbAgMlBf7eCYqIQIIETpuQBYMseBsR6s-UXzKA3PKkrrZ4Y5&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd2-2.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfzizAoHbUQQJTl6n0asLyG2PkAWCrFXDOmOvl1keFoMAw&oe=69C246C4',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const getMosaicClasses = (index: number) => {
  switch(index) {
    case 0: return "md:col-span-2 md:row-span-2";
    case 1: return "md:col-span-2 md:row-span-1";
    case 2: return "md:col-span-1 md:row-span-1";
    case 3: return "md:col-span-1 md:row-span-1";
    case 4: return "md:col-span-2 md:row-span-2";
    case 5: return "md:col-span-2 md:row-span-2";
    default: return "md:col-span-1 md:row-span-1";
  }
};

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-bg">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "linear" }}
            src={HERO_SLIDES[current].image} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>
      </AnimatePresence>
      
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <div className="overflow-hidden mb-6 flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`sub-${current}`}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center px-5 py-2 border border-white/30 bg-black/30 backdrop-blur-md rounded-full shadow-lg"
            >
              <span className="text-white uppercase tracking-[0.3em] text-xs font-semibold drop-shadow-md">
                {HERO_SLIDES[current].subtitle}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="overflow-hidden mb-8">
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${current}`}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="font-serif text-6xl md:text-8xl lg:text-9xl text-white font-light tracking-tight drop-shadow-2xl"
            >
              {HERO_SLIDES[current].title}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <a 
            href="#nuevo" 
            className="group relative inline-flex items-center justify-center px-8 py-4 text-sm uppercase tracking-widest text-white overflow-hidden border border-white/30 hover:border-white transition-colors duration-300"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span>Descubrir Colección</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0"></div>
            <span className="absolute z-10 flex items-center space-x-2 text-brand-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
              <span>Descubrir Colección</span>
              <ArrowRight className="w-4 h-4 transform translate-x-1" />
            </span>
          </a>
        </motion.div>
      </div>

      {/* Slide Indicators - Vertical on the right */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex-col space-y-4 z-20 hidden md:flex">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className="group py-2 flex items-center justify-end"
          >
            <span className={cn(
              "text-xs font-mono tracking-widest mr-4 transition-all duration-300",
              idx === current ? "text-white opacity-100" : "text-white/0 opacity-0 group-hover:text-white/50 group-hover:opacity-100"
            )}>
              0{idx + 1}
            </span>
            <div className={cn(
              "w-[2px] transition-all duration-500",
              idx === current ? "h-12 bg-white" : "h-4 bg-white/30 group-hover:bg-white/60 group-hover:h-8"
            )} />
          </button>
        ))}
      </div>
    </section>
  );
};

const NewArrivals = () => {
  return (
    <section id="nuevo" className="py-32 bg-brand-bg relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-light/50 -skew-x-12 translate-x-20 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-[1px] w-12 bg-brand-leather"></div>
              <span className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-leather">Recién Llegado</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8 leading-[1.1]">
              Edición <br/>
              <span className="italic font-light text-brand-dark/80">Onyx</span>
            </h2>
            <p className="text-brand-dark/70 leading-relaxed mb-10 text-lg font-light">
              Presentamos nuestra última creación. Un diseño estructurado en cuero negro mate con herrajes de rutenio oscuro. Una declaración de intenciones para quienes buscan el lujo silencioso y la funcionalidad absoluta.
            </p>
            
            <div className="flex items-center space-x-8 mb-12">
              <div className="flex flex-col">
                <span className="font-serif text-3xl">100%</span>
                <span className="text-xs uppercase tracking-wider text-brand-dark/60 mt-1">Cuero Vacuno</span>
              </div>
              <div className="w-[1px] h-12 bg-brand-dark/10"></div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl">24h</span>
                <span className="text-xs uppercase tracking-wider text-brand-dark/60 mt-1">Proceso Manual</span>
              </div>
            </div>

            <a 
              href="#coleccion" 
              className="group inline-flex items-center space-x-3 text-sm uppercase tracking-widest font-medium"
            >
              <span className="border-b border-brand-dark pb-1 group-hover:border-brand-leather transition-colors">Explorar Detalles</span>
              <div className="w-8 h-8 rounded-full border border-brand-dark flex items-center justify-center group-hover:bg-brand-leather group-hover:border-brand-leather group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative order-1 lg:order-2"
          >
            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm">
              <img 
                src="https://instagram.fmvd4-1.fna.fbcdn.net/v/t51.82787-15/580579742_17974102550956495_8169667389944860771_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzc2NTIyMTMxNzQ3MDU4MzQ2MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=J1WME45plJwQ7kNvwF4tqWJ&_nc_oc=AdoHCcx6X0CgcbDELTicI9af5xMKi49tTMmbPo7hrJQg-VVbsnOyLS42wKQKtExlLEEQl31q-KUt4K6ax6fYu9bm&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd4-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_Afw6NdYo6mFJ3DKTOCVDD_5pxxEwFgJn32Sj0FY-qrO-kA&oe=69C2635F" 
                alt="Nueva Colección Onyx" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const BestSellers = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', dragFree: true }, [Autoplay({ delay: 5000, stopOnInteraction: false })]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section className="py-32 bg-brand-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-4 mb-4">
            <span className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-leather">Selección</span>
            <div className="h-[1px] w-12 bg-brand-leather"></div>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl font-light">Los Más Vendidos</h2>
        </motion.div>
        
        <div className="flex space-x-4">
          <button onClick={scrollPrev} className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-dark transition-all duration-300">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={scrollNext} className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-dark transition-all duration-300">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-[100vw] ml-auto mr-auto pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2))]">
        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex -ml-8">
            {BEST_SELLERS.map((product, index) => (
              <div key={product.id} className="flex-[0_0_85%] sm:flex-[0_0_50%] lg:flex-[0_0_35%] pl-8 min-w-0">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-white/5">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transform group-hover:scale-105 transition-all duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-serif text-2xl mb-2">{product.name}</h3>
                    <span className="text-sm font-mono tracking-widest text-brand-leather">{product.price}</span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const MosaicCollection = () => {
  return (
    <section id="coleccion" className="py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-[1px] w-8 bg-brand-leather"></div>
            <span className="uppercase tracking-[0.2em] text-xs font-semibold text-brand-leather">Catálogo</span>
            <div className="h-[1px] w-8 bg-brand-leather"></div>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4">Colección Completa</h2>
          <p className="text-brand-dark/60 uppercase tracking-widest text-sm">Explora todos nuestros diseños</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px] md:auto-rows-[350px]"
        >
          {PRODUCTS.map((product, index) => (
            <motion.div 
              key={product.id} 
              variants={fadeInUp} 
              className={cn("group relative overflow-hidden bg-brand-light cursor-pointer", getMosaicClasses(index))}
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* New Product Badge */}
              {product.isNew && (
                <div className="absolute top-4 right-4 md:top-6 md:right-6 z-10">
                  <span className="bg-white/95 backdrop-blur-sm text-brand-dark text-[10px] uppercase tracking-[0.2em] font-semibold py-2 px-4 border border-brand-dark/10 shadow-sm">
                    Nuevo
                  </span>
                </div>
              )}

              {/* Overlay Gradient & Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
                <h3 className="font-serif text-2xl text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{product.name}</h3>
                <p className="text-white/80 text-sm mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 line-clamp-2">{product.description}</p>
                <span className="text-brand-leather font-medium tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{product.price}</span>
              </div>

              {/* Logo watermark on last images */}
              {index >= 4 && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="font-serif text-4xl md:text-6xl tracking-[0.3em] uppercase text-white/40 font-bold drop-shadow-2xl mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500">
                    Tridente
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-leather selection:text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-dark/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-2xl tracking-widest uppercase font-semibold"
          >
            Tridente
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex space-x-8 text-sm uppercase tracking-wider font-medium text-brand-dark/70"
          >
            <a href="#nuevo" className="hover:text-brand-leather transition-colors">Nuevo</a>
            <a href="#coleccion" className="hover:text-brand-leather transition-colors">Colección</a>
            <a href="#filosofia" className="hover:text-brand-leather transition-colors">Filosofía</a>
            <a href="#contacto" className="hover:text-brand-leather transition-colors">Contacto</a>
          </motion.div>
          <div className="md:hidden">
            <Menu className="w-6 h-6 text-brand-dark" />
          </div>
        </div>
      </nav>

      <HeroCarousel />
      <NewArrivals />
      <BestSellers />
      <MosaicCollection />

      {/* Brand Statement */}
      <section id="filosofia" className="py-40 bg-brand-dark text-white text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://instagram.fmvd1-1.fna.fbcdn.net/v/t51.82787-15/649909764_17986343534956495_2993561318401965520_n.heic?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=Mzg0OTA3OTA2NTg2OTkwNjM1Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=ehxMFQbmb7oQ7kNvwG_bcLw&_nc_oc=Adqpi98JigjXNKxcNTkqV20FeEMakXDAFhSqaDtHTT6gS5iv1uRpNuwKB13sTLifzU2glvhKtIDmIRugY9P2S956&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmvd1-1.fna&_nc_gid=atCuUzmRDDY-01y2f-cznA&_nc_ss=7a30f&oh=00_AfwBvItL50lpNStYibqAxoMj14pHvSSKNNcJ5iqvx09m7w&oe=69C23625" className="w-full h-full object-cover" alt="Background" referrerPolicy="no-referrer" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <div className="mb-12 flex justify-center">
            <span className="uppercase tracking-[0.3em] text-xs font-semibold text-brand-leather">Nuestra Filosofía</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-12">
            "Diseño audaz, cuero premium y una estética que desafía lo convencional."
          </h2>
          <div className="w-16 h-[1px] bg-brand-leather mx-auto"></div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-brand-dark text-white py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h4 className="font-serif text-3xl tracking-widest uppercase mb-6">Tridente</h4>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Redefiniendo el lujo a través de la artesanía excepcional y el diseño atemporal.
            </p>
          </div>
          <div>
            <h5 className="uppercase tracking-widest text-sm font-semibold mb-6">Contacto</h5>
            <ul className="space-y-4 text-white/60 text-sm">
              <li>info@tridentebags.com</li>
              <li>+34 900 123 456</li>
              <li>Calle de Serrano 45, Madrid</li>
            </ul>
          </div>
          <div>
            <h5 className="uppercase tracking-widest text-sm font-semibold mb-6">Síguenos</h5>
            <div className="flex space-x-6">
              <a href="https://www.instagram.com/tridente.bags" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 text-center text-white/40 text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Tridente Bags. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
