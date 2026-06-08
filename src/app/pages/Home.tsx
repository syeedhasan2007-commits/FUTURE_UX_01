import { Link } from "react-router";
import { 
  PhoneCall, 
  Settings, 
  Wrench, 
  ThermometerSnowflake, 
  ShieldCheck, 
  Clock, 
  CreditCard, 
  ThumbsUp,
  Star,
  ArrowRight
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative bg-blue-50 pt-16 pb-24 sm:pt-24 sm:pb-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 mb-6">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                24/7 Emergency Service Available
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6">
                Professional AC Repair Services at <span className="text-blue-600">Your Doorstep</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Fast, reliable, and affordable air conditioning repair, installation, and maintenance for your home or business. Keep cool when it matters most.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="inline-flex justify-center items-center rounded-lg bg-orange-500 px-8 py-4 text-base font-bold text-white shadow-lg hover:bg-orange-600 transition-colors"
                >
                  Book Service Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a
                  href="tel:+919876543210"
                  className="inline-flex justify-center items-center rounded-lg bg-white px-8 py-4 text-base font-bold text-slate-900 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <PhoneCall className="mr-2 h-5 w-5 text-blue-600" />
                  Call +91 98765 43210
                </a>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm font-medium text-slate-600">
                <div className="flex -space-x-2">
                   <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkc2hvdCUyMHBvcnRyYWl0JTIwc21pbGluZyUyMHByb2Zlc3Npb25hbCUy0bWFufGVufDF8fHx8MTc4MDgzMTk0N3ww&ixlib=rb-4.1.0&q=80&w=100" alt="" />
                   <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkc2hvdCUyMHBvcnRyYWl0JTIwc21pbGluZyUyMGZyaWVuZGx5JTIwd29tYW58ZW58MXx8fHwxNzgwODMxOTQ3fDA&ixlib=rb-4.1.0&q=80&w=100" alt="" />
                   <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1533101585792-27f81a845550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkc2hvdCUyMHBvcnRyYWl0JTIwbWF0dXJlJTIwc21pbGluZyUyMG1hbnxlbnwxfHx8fDE3ODA4MzE5NDd8MA&ixlib=rb-4.1.0&q=80&w=100" alt="" />
                </div>
                <div>
                  <div className="flex items-center text-orange-500">
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                  <p className="mt-1">Trusted by 1000+ local homeowners</p>
                </div>
              </div>
            </div>
            <div className="relative lg:ml-auto w-full max-w-lg lg:max-w-none">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                 <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1698479603408-1a66a6d9e80f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBodmFjJTIwYWMlMjB0ZWNobmljaWFuJTIwcmVwYWlyaW5nfGVufDF8fHx8MTc4MDgzMTk0N3ww&ixlib=rb-4.1.0&q=80&w=1080" 
                    alt="Professional AC technician repairing a unit"
                    className="w-full h-auto object-cover aspect-[4/3]"
                 />
                 {/* Floating badge */}
                 <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 hidden sm:flex">
                    <div className="bg-green-100 p-3 rounded-full">
                       <ShieldCheck className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                       <p className="text-sm text-slate-500 font-medium">Certified</p>
                       <p className="text-lg font-bold text-slate-900">Expert Techs</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
        {/* Background decorative shape */}
        <div className="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 rounded-full bg-blue-100 opacity-50 blur-3xl"></div>
      </section>

      {/* TRUST INDICATORS BAR */}
      <div className="bg-blue-600 py-10">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
               <div className="flex flex-col items-center">
                  <div className="text-4xl font-extrabold mb-2">1,000+</div>
                  <div className="text-blue-100 font-medium">Happy Customers</div>
               </div>
               <div className="flex flex-col items-center">
                  <div className="text-4xl font-extrabold mb-2 flex items-center gap-2">
                     4.9 <Star className="h-8 w-8 fill-current text-orange-400" />
                  </div>
                  <div className="text-blue-100 font-medium">Average Rating</div>
               </div>
               <div className="flex flex-col items-center">
                  <div className="text-4xl font-extrabold mb-2">24/7</div>
                  <div className="text-blue-100 font-medium">Support Available</div>
               </div>
            </div>
         </div>
      </div>

      {/* SERVICES SECTION */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base font-semibold text-blue-600 uppercase tracking-wide">Our Services</h2>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Comprehensive Cooling Solutions
            </p>
            <p className="mt-4 text-xl text-slate-600">
              We handle everything from emergency repairs to complete system replacements with expertise and care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
               <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-100 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="bg-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 relative z-10 shadow-md">
                <Wrench className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">AC Repair</h3>
              <p className="text-slate-600 mb-6 relative z-10">
                Fast, reliable diagnostics and repair for all makes and models. We'll get your system running smoothly again in no time.
              </p>
              <Link to="/services" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 relative z-10">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Service 2 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
               <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-100 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="bg-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 relative z-10 shadow-md">
                <ThermometerSnowflake className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">AC Installation</h3>
              <p className="text-slate-600 mb-6 relative z-10">
                Expert installation of high-efficiency AC systems tailored to your home's unique needs and your budget.
              </p>
              <Link to="/services" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 relative z-10">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Service 3 */}
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
               <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-100 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="bg-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 relative z-10 shadow-md">
                <Settings className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">Annual Maintenance</h3>
              <p className="text-slate-600 mb-6 relative z-10">
                Prevent costly breakdowns and extend the life of your equipment with our comprehensive seasonal tune-ups.
              </p>
              <Link to="/services" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 relative z-10">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                 <h2 className="text-base font-semibold text-blue-600 uppercase tracking-wide">Why Choose Us</h2>
                 <h3 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                    Dedicated to Your Comfort
                 </h3>
                 <p className="text-lg text-slate-600 mb-10">
                    With over a decade of experience, we've built our reputation on honesty, quality workmanship, and unparalleled customer service.
                 </p>

                 <div className="space-y-8">
                    <div className="flex gap-4">
                       <div className="flex-shrink-0 mt-1">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                             <ShieldCheck className="h-6 w-6" />
                          </div>
                       </div>
                       <div>
                          <h4 className="text-xl font-bold text-slate-900">Certified Technicians</h4>
                          <p className="mt-2 text-slate-600">Fully licensed, bonded, and insured experts who undergo continuous training.</p>
                       </div>
                    </div>

                    <div className="flex gap-4">
                       <div className="flex-shrink-0 mt-1">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                             <Clock className="h-6 w-6" />
                          </div>
                       </div>
                       <div>
                          <h4 className="text-xl font-bold text-slate-900">Same Day Service</h4>
                          <p className="mt-2 text-slate-600">Because AC emergencies don't wait. We offer prompt, reliable scheduling.</p>
                       </div>
                    </div>

                    <div className="flex gap-4">
                       <div className="flex-shrink-0 mt-1">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                             <CreditCard className="h-6 w-6" />
                          </div>
                       </div>
                       <div>
                          <h4 className="text-xl font-bold text-slate-900">Affordable Pricing</h4>
                          <p className="mt-2 text-slate-600">Upfront, transparent pricing with no hidden fees or surprise charges.</p>
                       </div>
                    </div>

                    <div className="flex gap-4">
                       <div className="flex-shrink-0 mt-1">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                             <ThumbsUp className="h-6 w-6" />
                          </div>
                       </div>
                       <div>
                          <h4 className="text-xl font-bold text-slate-900">100% Satisfaction Guarantee</h4>
                          <p className="mt-2 text-slate-600">We stand behind our work. If you're not happy, we'll make it right.</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="relative">
                 <div className="absolute inset-0 bg-blue-600 rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
                 <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1718203862467-c33159fdc504?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhaXIlMjBjb25kaXRpb25lciUyMHVuaXQlMjBpbnN0YWxsYXRpb258ZW58MXx8fHwxNzgwODMxOTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080" 
                    alt="Modern AC Unit Installation"
                    className="w-full h-auto rounded-3xl object-cover shadow-xl aspect-[4/5]"
                 />
              </div>
           </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-base font-semibold text-blue-600 uppercase tracking-wide">Testimonials</h2>
               <p className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  What Our Customers Say
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Review 1 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex items-center gap-1 text-orange-500 mb-4">
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                  </div>
                  <p className="text-slate-600 italic mb-6">
                     "My AC broke down during the hottest weekend of the year. CoolFix came out within 2 hours and had it running perfectly. Lifesavers!"
                  </p>
                  <div className="flex items-center gap-4">
                     <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkc2hvdCUyMHBvcnRyYWl0JTIwc21pbGluZyUyMHByb2Zlc3Npb25hbCUyMG1hbnxlbnwxfHx8fDE3ODA4MzE5NDd8MA&ixlib=rb-4.1.0&q=80&w=100" alt="Michael R." className="h-12 w-12 rounded-full object-cover" />
                     <div>
                        <h4 className="font-bold text-slate-900">Michael R.</h4>
                        <p className="text-sm text-slate-500">Homeowner</p>
                     </div>
                  </div>
               </div>

               {/* Review 2 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex items-center gap-1 text-orange-500 mb-4">
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                  </div>
                  <p className="text-slate-600 italic mb-6">
                     "Very professional from start to finish. The technician explained everything clearly and the pricing was exactly what they quoted. Highly recommended."
                  </p>
                  <div className="flex items-center gap-4">
                     <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkc2hvdCUyMHBvcnRyYWl0JTIwc21pbGluZyUyMGZyaWVuZGx5JTIwd29tYW58ZW58MXx8fHwxNzgwODMxOTQ3fDA&ixlib=rb-4.1.0&q=80&w=100" alt="Sarah J." className="h-12 w-12 rounded-full object-cover" />
                     <div>
                        <h4 className="font-bold text-slate-900">Sarah J.</h4>
                        <p className="text-sm text-slate-500">Local Resident</p>
                     </div>
                  </div>
               </div>

               {/* Review 3 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex items-center gap-1 text-orange-500 mb-4">
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                     <Star className="h-5 w-5 fill-current" />
                  </div>
                  <p className="text-slate-600 italic mb-6">
                     "We had them install a completely new HVAC system. The crew was polite, kept the house clean, and the new system works beautifully."
                  </p>
                  <div className="flex items-center gap-4">
                     <img src="https://images.unsplash.com/photo-1533101585792-27f81a845550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkc2hvdCUyMHBvcnRyYWl0JTIwbWF0dXJlJTIwc21pbGluZyUyMG1hbnxlbnwxfHx8fDE3ODA4MzE5NDd8MA&ixlib=rb-4.1.0&q=80&w=100" alt="David M." className="h-12 w-12 rounded-full object-cover" />
                     <div>
                        <h4 className="font-bold text-slate-900">David M.</h4>
                        <p className="text-sm text-slate-500">Business Owner</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-blue-900 py-20 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0,0 L100,100 L100,0 Z" fill="white" />
            </svg>
         </div>
         <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">
               Need Immediate AC Service?
            </h2>
            <p className="text-xl text-blue-100 mb-10">
               Don't suffer in the heat. Our expert technicians are ready to help you right now.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <Link
                  to="/contact"
                  className="inline-flex justify-center items-center rounded-lg bg-orange-500 px-8 py-4 text-base font-bold text-white shadow-lg hover:bg-orange-600 transition-colors"
               >
                  Book Service
               </Link>
               <a
                  href="tel:+919876543210"
                  className="inline-flex justify-center items-center rounded-lg bg-transparent border-2 border-white px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-colors"
               >
                  <PhoneCall className="mr-2 h-5 w-5" />
                  Call +91 98765 43210
               </a>
            </div>
         </div>
      </section>
    </div>
  );
}
