import { TwoPartHeading, Heading } from '@/ui/Heading/heading';
import { COLUMN } from '@/ui/Band/band';
import { CardItemAnimationWrapper } from '@/ui/util/animation-wrapper';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/ui/Tabs/tabs';
import { Card, CardHeader, CardContent } from '@/ui/Card/card';
import { ContactForm } from '@/components/Form/form';
import { ImagePlaceholder } from '@/ui/ImagePlaceholder/image-placeholder';

const ContactPage = () => {
  return (
    <div className='overflow-x-hidden'>
      <div className={`${COLUMN} pt-6 md:pt-16`}>
        <TwoPartHeading
          as='h1'
          first='Contact.'
          second="Let's Build the Future Together."
        />
      </div>
      <CardItemAnimationWrapper
        animate='floatUp'
        className='w-screen my-4 md:mt-12'
      >
        <Tabs defaultValue='contact' className='w-full'>
          <TabsList className='grid grid-cols-2 w-10/12 mx-auto md:mb-3'>
            <TabsTrigger value='contact'>
              <Heading as='h3' color='default' size='h3Small'>
                Contact
              </Heading>
            </TabsTrigger>
            <TabsTrigger value='booking'>
              <Heading as='h3' color='default' size='h3Small'>
                Booking
              </Heading>
            </TabsTrigger>
          </TabsList>
          <TabsContent value='contact' className='mx-auto'>
            <Card
              color='gradientGrayDetail'
              edge='rounded'
              className='text-(--color-foreground) py-2 px-3.5 md:pb-4 md:w-4/5'
            >
              <ContactForm fullForm />
            </Card>
          </TabsContent>
          <TabsContent value='booking'>
            <Card
              color='gradientGrayPrimary'
              edge='rounded'
              className='text-(--color-foreground) py-2 px-3.5 md:pb-4'
            >
              <CardHeader>
                <Heading
                  as='h2'
                  color='default'
                  size='h2Small'
                  className='opacity-50'
                >
                  Currently working on this :)
                </Heading>
              </CardHeader>
              <CardContent>
                <ImagePlaceholder />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardItemAnimationWrapper>
    </div>
  );
};
export default ContactPage;
