import { FC } from 'react';
import { Button } from '../Button/Button';

export const Hero: FC = () => {
  return (
    <section
      className="relative flex min-h-[60vh] items-center justify-center overflow-hidden rounded-xl bg-cover bg-center py-20 text-center text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAvhAqfb7qHGgy-bGRVGPdQTRTL3dllvp_zbwsC9auV0ZTzMcCrE2I1d99L9o_Xz7Wnu4VV6Dyg1HgbKOf5Q0PyYgZc2G45D_lNJbcM0owuMdWR5ZdRyvb_Y07bXRDBvAHA0Dz8atP3Li92U5N5d0z0LHIXGWXE5Jdml2-QgvZAsGk8skPlhmefI9ZGzG2JRMjAgqoep6wK7CbU6mNQ1SceQsdStj4tIXu7rx01iwtI_7UiWgNOl0hyK6U5iaMqusmJ1QC4kKByxuLE")`,
      }}
    >
      <div className="z-10 flex flex-col items-center gap-6">
        <h1 className="max-w-4xl text-4xl font-bold !leading-tight md:text-6xl">
          Print Your Story on Every Thread
        </h1>
        <p className="max-w-2xl text-lg text-white/80">
          Create custom t-shirts that reflect your unique style and personality. Design your own or explore our curated collections.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          <Button className="bg-primary text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105">Customize Yours</Button>
          <Button className="bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20">Shop Collection</Button>
        </div>
      </div>
    </section>
  );
};