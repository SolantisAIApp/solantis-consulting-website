import { defineQuery } from 'next-sanity';
import { z } from 'zod';
import prisma from '@/lib/db';
import { fetchTexts } from '@/lib/sanity';
import {
  aboutContent,
  projectsContent,
  servicesContent,
} from '@/lib/site-texts';

export const getAboutContent = () => Promise.resolve(aboutContent);

// get services array
export const getServicesContent = () => Promise.resolve(servicesContent);

export const getProjectsContent = () => Promise.resolve(projectsContent);

// Leaves out unfinished drafts. A published question with a missing field stays
// in, so that it stops the build.
const QUESTIONS_QUERY = defineQuery(`
  *[_type == "question" && (
    !(coalesce(_originalId, _id) in path("drafts.**")) ||
    (defined(question) && defined(answer) && defined(position))
  )] | order(position asc) {
    _id, question, answer, position
  }
`);

const questionsSchema = z.array(
  z.object({
    _id: z.string(),
    question: z.string().min(1),
    answer: z.string().min(1),
    position: z.number().int().positive(),
  }),
);

export const getQuestions = async () => {
  const texts = await fetchTexts(QUESTIONS_QUERY);
  const questions = questionsSchema.parse(texts);
  return questions;
};

export interface PotentialCustomerData {
  uniqueId: string;
  inquiryType: string;
  email: string;
  message: string;
  formType: string;
  fileUrl?: string;
}

export const insertPotentialCustomer = async (data: PotentialCustomerData) => {
  try {
    const createdPotentialCustomer = await prisma.potentialCustomer.create({
      data: {
        uniqueId: data.uniqueId,
        inquiryType: data.inquiryType,
        email: data.email,
        message: data.message,
        formType: data.formType,
        fileUrl: data.fileUrl,
      },
    });
    console.log('Customer created', createdPotentialCustomer);
  } catch (error) {
    console.error('Error creating potential customer:', error);
    throw error; // handle in createPotentialCustomer
  }
};
