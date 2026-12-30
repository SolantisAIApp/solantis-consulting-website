import { TwoPartHeading } from '@/ui/Heading/heading';
import { COLUMN } from '@/ui/Band/band';
import { GitHubData } from '@/components/GitHubData/GitHubData';
import { Suspense } from 'react';
import Text from '@/ui/Text/text';
import LoadingSpinner from '@/ui/assets/LoadingSpinner/loading-spinner';
import { Metadata } from 'next';

// Define metadata for page
export const metadata: Metadata = {
  title: 'Alex Hepburn - Projects',
  description:
    'Discover Alex&#39;s latest projects and contributions on GitHub.',
  keywords: [
    'Alex Hepburn',
    'Projects',
    'GitHub',
    'Web Development',
    'Data Analysis',
    'Machine Learning',
    'Coding',
  ],
};

const LoadingPlaceholder = () => {
  return (
    <div className='flex flex-col items-center gap-2 p-4 md:gap-6 md:p-6'>
      <Text as='span' textColor='muted' size='default' className='md:hidden'>
        Loading GitHub Stats...
      </Text>
      <Text
        as='span'
        textColor='muted'
        size='large'
        className='hidden md:block'
      >
        Loading GitHub Stats...
      </Text>
      <LoadingSpinner />
    </div>
  );
};

const ProjectsPage = () => {
  return (
    <>
      <div className={`${COLUMN} pt-6 md:pt-16`}>
        <TwoPartHeading
          as='h1'
          first='Projects.'
          second='My Work in Progress.'
        />
      </div>
      <Suspense fallback={<LoadingPlaceholder />}>
        <GitHubData />
      </Suspense>
    </>
  );
};
export default ProjectsPage;
