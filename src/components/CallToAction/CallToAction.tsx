import { FC } from 'react';
import { Button } from '../Button';

export const CallToAction: FC = () => {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-bold text-gray-900">Ready to Wear Your Story?</h2>
      <div className="mt-8">
        <Button className="bg-primary px-10 py-4 text-lg shadow-lg shadow-primary/30 hover:scale-105">Start Designing</Button>
      </div>
    </section>
  );
};