import { Certificate } from "@/types/certificate";

/**
 * Data sertifikat dan kredensial profesional.
 */
export const certificates: Certificate[] = [
  {
    id: "cert-1",
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    category: "Programming & Software Development",
    issueDate: "29 Nov 2026",
    credentialId: "EYX4OK75JXDL",
    image: "/images/certificates/cert-python.webp",
    description:
      "Completed industry-standard foundational Python programming (60 hours), covering data structures, OOP, PEP8 style guide, unit testing, and popular Python libraries.",
    featured: true,
    credentialUrl: "https://www.dicoding.com/certificates/EYX4OK75JXDL",
  },
  {
    id: "cert-2",
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia",
    category: "Cloud Computing & DevOps",
    issueDate: "28 Nov 2026",
    credentialId: "KEXLM24VRZG2",
    image: "/images/certificates/cert-aws.webp",
    description:
      "Completed AWS Cloud and Generative AI fundamentals (13 hours), covering EC2, S3, IAM, networking, cloud security, Well-Architected Framework, and AWS AI/ML services.",
    featured: true,
    credentialUrl: "https://www.dicoding.com/certificates/KEXLM24VRZG2",
  },
  {
    id: "cert-3",
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    category: "Programming & Software Development",
    issueDate: "27 Nov 2026",
    credentialId: "72ZDMK26QZYW",
    image: "/images/certificates/cert-kiro.webp",
    description:
      "Completed AI-assisted Spec-Driven Development workflow using Kiro (10 hours), spanning structured requirements, technical design, iterative implementation, and code quality maintenance.",
    featured: true,
    credentialUrl: "https://www.dicoding.com/certificates/72ZDMK26QZYW",
  },
];
