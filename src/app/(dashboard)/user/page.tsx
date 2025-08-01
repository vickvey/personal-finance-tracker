import { CreditCard, EllipsisVertical } from "lucide-react";
import Image from "next/image";

function FillerSection() {
  return (
    <section className="border border-white/20 flex flex-col max-w-xs my-6 py-8 px-5 rounded-lg backdrop-blur-2xl text-white shadow-md transition-all transform hover:scale-103 hover:shadow-lg hover:shadow-gray-500">
      <h2 className="text-2xl font-semibold mb-2">Filler Section</h2>
      <div className="flex flex-col space-y-4">
        <p className="text-white/60">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident,
          aliquam vero cupiditate alias magni doloremque beatae? Eaque error
          repellat magni, non repellendus facilis ullam culpa provident
          exercitationem quae molestias? Saepe? Lorem ipsum dolor sit amet
          consectetur adipisicing elit. Dignissimos qui eum esse velit cum
          cupiditate iure veritatis corporis unde similique, possimus voluptates
          dolorum dolor. Sed unde neque temporibus nam aspernatur?
        </p>
      </div>
    </section>
  );
}

function HeroInfoCard() {
  return (
    <section className="max-w-[10rem] border-white/20 bg-gray-900 flex flex-col gap-2.5 border rounded-lg py-4 px-3 ">
      <div className="flex items-center justify-between">
        <div>
          <CreditCard />
        </div>
        <div>
          <EllipsisVertical />
        </div>
      </div>
      <h5 className="text-white/50">Transfer via Card Number</h5>
      <h3 className="text-2xl font-semibold">$1200</h3>
    </section>
  );
}

export default function UserPage() {
  return (
    <div className="flex flex-col mt-18 px-5 py-3 mx-3">
      <>
        {/* Background Image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/pexels-krislucas90-3391254.jpg"
            alt="Background Image"
            fill
            className="object-cover object-center"
            priority // optional for performance
          />
        </div>
        {/* Background Image Blurr */}
        <div className="absolute inset-0 -z-10 backdrop-blur-xs"></div>
      </>

      <div className="flex justify-between items-center">
        <h3 className="text-3xl font-bold text-white">Welcome Back, John!</h3>
        <div className="flex gap-4">
          <button className="bg-gray-700 px-4 py-2 rounded-lg text-white">
            Add Expense
          </button>
          <div className="relative">
            <span className="absolute top-0 right-0 text-xs text-red-600">
              3
            </span>
            <button className="p-2 bg-gray-800 rounded-full text-white">
              🔔
            </button>
          </div>
        </div>
      </div>

      <div className="my-6 flex justify-evenly flex-wrap">
        <HeroInfoCard />
        <HeroInfoCard />
        <HeroInfoCard />
        <HeroInfoCard />
      </div>

      {/* Grid Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 justify-evenly">
        <FillerSection />
        <FillerSection />
        <FillerSection />
        <FillerSection />
        <FillerSection />
        <FillerSection />
        <FillerSection />
        <FillerSection />
        <FillerSection />
        <hr />
      </div>
    </div>
  );
}
