import { Link } from "react-router";
import { 
  CheckCircle2, 
  Wrench, 
  ThermometerSnowflake, 
  Settings, 
  Wind,
  PhoneCall,
  ChevronDown
} from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How often should I have my AC serviced?",
    answer: "We recommend having your AC system serviced at least once a year, ideally in the spring before the heavy summer usage begins. This ensures optimal performance and catches minor issues before they become major problems."
  },
  {
    question: "What are signs that my AC needs repair?",
    answer: "Common signs include: warm air blowing from vents, weak airflow, strange noises (like squealing or grinding), unusual odors, frequent cycling on and off, or unexplained increases in your energy bills."
  },
  {
    question: "How long does a typical AC unit last?",
    answer: "With proper maintenance, a central air conditioning unit typically lasts 10-15 years. High-quality systems that are well-maintained can sometimes last up to 20 years."
  },
  {
    question: "Do you offer emergency services?",
    answer: "Yes, we offer 24/7 emergency repair services. We understand that AC failures often happen at the most inconvenient times, and we're always ready to help restore your comfort."
  }
];

export function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };

  return (
    <div className="w-full">
      {/* PAGE HEADER */}
      <div className="bg-slate-900 py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1698479603408-1a66a6d9e80f?q=80&w=2000')] bg-cover bg-center"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our <span className="text-blue-500">Services</span>
          </h1>
          <p className="mt-6 text-xl text-slate-300 max-w-3xl mx-auto">
            From emergency repairs to complete system installations, we offer comprehensive cooling solutions for every need and budget.
          </p>
        </div>
      </div>

      {/* DETAILED SERVICES */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Service 1 */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
            <div className="w-full lg:w-1/2">
               <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Wrench className="h-8 w-8 text-blue-600" />
               </div>
               <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Expert AC Repair</h2>
               <p className="text-lg text-slate-600 mb-6">
                  When your air conditioner breaks down, you need fast, reliable service. Our certified technicians can diagnose and repair any make or model of AC system quickly and efficiently.
               </p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">24/7 Emergency Service available</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Upfront diagnostic pricing</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Fully stocked trucks for faster repairs</span>
                  </li>
               </ul>
               <Link to="/contact" className="inline-flex rounded-lg bg-orange-500 px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-orange-600">
                  Book Repair Service
               </Link>
            </div>
            <div className="w-full lg:w-1/2 bg-slate-50 p-8 rounded-3xl border border-slate-100">
               <h3 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">Common Issues We Fix:</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                     <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                     <span className="text-slate-700 font-medium">Refrigerant Leaks</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                     <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                     <span className="text-slate-700 font-medium">Sensor Problems</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                     <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                     <span className="text-slate-700 font-medium">Compressor Issues</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                     <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                     <span className="text-slate-700 font-medium">Drainage Problems</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                     <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                     <span className="text-slate-700 font-medium">Electrical Failures</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                     <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                     <span className="text-slate-700 font-medium">Thermostat Malfunctions</span>
                  </div>
               </div>
            </div>
          </div>

          <hr className="border-slate-100 mb-24" />

          {/* Service 2 */}
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center mb-24">
            <div className="w-full lg:w-1/2">
               <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <ThermometerSnowflake className="h-8 w-8 text-blue-600" />
               </div>
               <h2 className="text-3xl font-extrabold text-slate-900 mb-4">AC Installation & Replacement</h2>
               <p className="text-lg text-slate-600 mb-6">
                  Ready for an upgrade? We provide professional installation of high-efficiency air conditioning systems that can significantly reduce your energy bills while improving your home's comfort.
               </p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Free in-home consultation & estimates</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Custom load calculations for perfect sizing</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Flexible financing options available</span>
                  </li>
               </ul>
               <Link to="/contact" className="inline-flex rounded-lg bg-orange-500 px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-orange-600">
                  Get a Free Estimate
               </Link>
            </div>
            <div className="w-full lg:w-1/2 bg-slate-900 p-8 rounded-3xl text-white">
               <h3 className="text-xl font-bold mb-6 border-b border-slate-700 pb-4">Why Upgrade Your AC?</h3>
               <div className="space-y-6">
                  <div className="flex gap-4">
                     <div className="bg-blue-600/30 p-3 rounded-lg h-fit">
                        <Wind className="h-6 w-6 text-blue-400" />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">Better Efficiency</h4>
                        <p className="text-slate-400 text-sm mt-1">Newer models use significantly less energy to produce the same cooling power.</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="bg-blue-600/30 p-3 rounded-lg h-fit">
                        <CheckCircle2 className="h-6 w-6 text-blue-400" />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">Improved Reliability</h4>
                        <p className="text-slate-400 text-sm mt-1">Stop paying for constant repairs. A new system offers peace of mind.</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          <hr className="border-slate-100 mb-24" />

          {/* Service 3 */}
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
               <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Settings className="h-8 w-8 text-blue-600" />
               </div>
               <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Preventative Maintenance</h2>
               <p className="text-lg text-slate-600 mb-6">
                  The best way to avoid costly breakdowns is with regular maintenance. Our comprehensive tune-ups keep your system running at peak efficiency year-round.
               </p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Extend the lifespan of your equipment</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Improve indoor air quality</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle2 className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                     <span className="text-slate-700">Maintain manufacturer warranties</span>
                  </li>
               </ul>
               <Link to="/contact" className="inline-flex rounded-lg bg-orange-500 px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-orange-600">
                  Schedule Maintenance
               </Link>
            </div>
            <div className="w-full lg:w-1/2">
               <img src="https://images.unsplash.com/photo-1758273705998-05655eea4635?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwY3VzdG9tZXIlMjBpbiUyMGhvbWV8ZW58MXx8fHwxNzgwODMxOTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Happy customer at home" className="rounded-3xl shadow-lg w-full h-auto object-cover aspect-video" />
            </div>
          </div>

        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-base font-semibold text-blue-600 uppercase tracking-wide">Maintenance Plans</h2>
               <p className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  Protect Your Investment
               </p>
               <p className="mt-4 text-lg text-slate-600">
                  Choose a maintenance plan that fits your needs and budget.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
               {/* Plan 1 */}
               <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Basic Tune-Up</h3>
                  <div className="flex items-baseline gap-2 mb-6">
                     <span className="text-4xl font-extrabold text-slate-900">₹7,499</span>
                     <span className="text-slate-500">/visit</span>
                  </div>
                  <p className="text-slate-600 mb-8 h-12">Perfect for seasonal preparation before heavy usage.</p>
                  <ul className="space-y-4 mb-8">
                     <li className="flex items-center gap-3 text-slate-700">
                        <CheckCircle2 className="h-5 w-5 text-blue-500" /> 21-point system inspection
                     </li>
                     <li className="flex items-center gap-3 text-slate-700">
                        <CheckCircle2 className="h-5 w-5 text-blue-500" /> Filter replacement (standard)
                     </li>
                     <li className="flex items-center gap-3 text-slate-700">
                        <CheckCircle2 className="h-5 w-5 text-blue-500" /> Condenser coil cleaning
                     </li>
                     <li className="flex items-center gap-3 text-slate-700 opacity-50">
                        <CheckCircle2 className="h-5 w-5 text-slate-300" /> Priority scheduling
                     </li>
                     <li className="flex items-center gap-3 text-slate-700 opacity-50">
                        <CheckCircle2 className="h-5 w-5 text-slate-300" /> 15% discount on repairs
                     </li>
                  </ul>
                  <Link to="/contact" className="block w-full text-center rounded-lg bg-slate-100 text-slate-900 px-6 py-3 text-base font-bold hover:bg-slate-200 transition-colors">
                     Choose Basic
                  </Link>
               </div>

               {/* Plan 2 */}
               <div className="bg-blue-600 rounded-3xl p-8 shadow-xl relative overflow-hidden transform md:-translate-y-4">
                  <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Most Popular</div>
                  <h3 className="text-2xl font-bold text-white mb-2">Premium Comfort Club</h3>
                  <div className="flex items-baseline gap-2 mb-6">
                     <span className="text-4xl font-extrabold text-white">₹16,499</span>
                     <span className="text-blue-200">/year</span>
                  </div>
                  <p className="text-blue-100 mb-8 h-12">Complete peace of mind with two seasonal visits per year.</p>
                  <ul className="space-y-4 mb-8">
                     <li className="flex items-center gap-3 text-white">
                        <CheckCircle2 className="h-5 w-5 text-orange-400" /> Two seasonal tune-ups (Spring/Fall)
                     </li>
                     <li className="flex items-center gap-3 text-white">
                        <CheckCircle2 className="h-5 w-5 text-orange-400" /> Comprehensive coil cleaning
                     </li>
                     <li className="flex items-center gap-3 text-white">
                        <CheckCircle2 className="h-5 w-5 text-orange-400" /> Refrigerant level check
                     </li>
                     <li className="flex items-center gap-3 text-white">
                        <CheckCircle2 className="h-5 w-5 text-orange-400" /> Priority 24/7 scheduling
                     </li>
                     <li className="flex items-center gap-3 text-white">
                        <CheckCircle2 className="h-5 w-5 text-orange-400" /> 15% discount on all repairs
                     </li>
                  </ul>
                  <Link to="/contact" className="block w-full text-center rounded-lg bg-orange-500 text-white px-6 py-3 text-base font-bold hover:bg-orange-600 transition-colors shadow-md">
                     Join Comfort Club
                  </Link>
               </div>
            </div>
         </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-white">
         <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
               <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  Frequently Asked Questions
               </h2>
               <p className="mt-4 text-lg text-slate-600">
                  Got questions? We've got answers.
               </p>
            </div>

            <div className="space-y-4">
               {faqs.map((faq, index) => (
                  <div key={index} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                     <button
                        onClick={() => toggleFaq(index)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                     >
                        <span className="font-semibold text-slate-900 text-lg">{faq.question}</span>
                        <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${openFaq === index ? 'transform rotate-180' : ''}`} />
                     </button>
                     <div
                        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                           openFaq === index ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                     >
                        <p className="text-slate-600">{faq.answer}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-slate-900 py-16">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
               <h2 className="text-3xl font-extrabold text-white">Ready to schedule your service?</h2>
               <p className="mt-2 text-lg text-slate-400">Our technicians are standing by to restore your comfort.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
               <Link to="/contact" className="inline-flex justify-center items-center rounded-lg bg-orange-500 px-8 py-4 text-base font-bold text-white hover:bg-orange-600">
                  Book Appointment
               </Link>
               <a href="tel:+919876543210" className="inline-flex justify-center items-center rounded-lg bg-white/10 px-8 py-4 text-base font-bold text-white hover:bg-white/20">
                  <PhoneCall className="mr-2 h-5 w-5" />
                  +91 98765 43210
               </a>
            </div>
         </div>
      </section>
    </div>
  );
}
