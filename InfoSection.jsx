import { CheckCircle2 } from 'lucide-react';

export default function InfoSection() {
  return (
    <div id="about" className="py-16 md:py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <h2 className="text-3xl font-outfit font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
              Built for real life
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We know that between work, family, and everything else, finding time to cook healthy meals can be tough. That's why our recipe collection prioritizes accessibility over complexity.
            </p>
            
            <dl className="space-y-4 mb-8">
              {['Ingredients you already have', 'Step-by-step clear instructions', 'Dietary options for everyone'].map((item) => (
                <div key={item} className="flex items-center">
                  <CheckCircle2 className="h-6 w-6 text-brand-500 mr-3 flex-shrink-0" />
                  <dt className="text-lg text-slate-700">{item}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-brand-200 rounded-3xl transform rotate-3 scale-105 opacity-50"></div>
            <img
              className="relative rounded-3xl shadow-xl object-cover w-full h-64 sm:h-[500px]"
              src="/images/info.jpg"
              alt="Healthy food preparation"
            />
          </div>
          
        </div>
      </div>
    </div>
  );
}
