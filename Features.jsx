import { Clock, Heart, Search } from 'lucide-react';

export default function Features() {
  const features = [
    {
      name: 'Whole-food recipes',
      description: 'Carefully curated dishes focusing on nutrition and natural ingredients.',
      icon: Heart,
    },
    {
      name: 'Minimum fuss',
      description: 'Spend less time in the kitchen and more time enjoying your meals.',
      icon: Clock,
    },
    {
      name: 'Search in seconds',
      description: 'Filter by prep time, ingredients, and matching exactly what you need.',
      icon: Search,
    },
  ];

  return (
    <div className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-outfit font-bold text-slate-900 sm:text-4xl">
            Why choose FreshBites?
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-500 mx-auto">
            We believe eating healthy shouldn't be a chore. Everything is designed around simplicity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature) => (
            <div key={feature.name} className="relative p-8 bg-slate-50 rounded-2xl transition-all duration-300 hover:shadow-md border border-slate-100 group">
              <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-brand-100 rounded-full opacity-50 blur-xl group-hover:bg-brand-200 transition-all"></div>
              <div className="relative">
                <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-brand-500 text-white shadow-sm mb-6">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold font-outfit text-slate-900 mb-3">{feature.name}</h3>
                <p className="text-base text-slate-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
