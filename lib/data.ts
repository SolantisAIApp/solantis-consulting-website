import prisma from '@/lib/db';
import {
  aboutContent,
  faqContent,
  projectsContent,
  servicesContent,
} from '@/lib/site-texts';

export const getAboutContent = () => Promise.resolve(aboutContent);

// get services array
export const getServicesContent = () => Promise.resolve(servicesContent);

export const getProjectsContent = () => Promise.resolve(projectsContent);

export const getFaqContent = () => Promise.resolve(faqContent);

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
