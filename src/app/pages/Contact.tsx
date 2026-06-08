import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle,
  Send
} from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "AC Repair",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", phone: "", email: "", address: "", service: "AC Repair", message: "" });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* PAGE HEADER */}
      <div className="bg-slate-900 py-16 sm:py-24 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Contact <span className="text-blue-500">Us</span>
          </h1>
          <p className="mt-6 text-xl text-slate-300 max-w-2xl mx-auto">
            Need immediate assistance or want to schedule a service? We're here to help. Reach out to us today.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          
          {/* CONTACT INFORMATION */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                      <Phone className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Phone</h3>
                    <p className="mt-1 text-slate-600 mb-2">Available 24/7 for emergencies</p>
                    <a href="tel:+919876543210" className="text-blue-600 font-bold hover:text-blue-800 text-lg">+91 98765 43210</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                      <MessageCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">WhatsApp</h3>
                    <p className="mt-1 text-slate-600 mb-2">Message us directly</p>
                    <a href="#" className="inline-flex items-center text-green-600 font-bold hover:text-green-800">
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Email</h3>
                    <p className="mt-1 text-slate-600 mb-2">We reply within 24 hours</p>
                    <a href="mailto:support@coolfix.com" className="text-blue-600 font-bold hover:text-blue-800">support@coolfix.com</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                      <MapPin className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Office Location</h3>
                    <p className="mt-1 text-slate-600">
                      123 Cooling Avenue<br />
                      Tech District<br />
                      Cityville, ST 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
               <div className="flex items-center gap-3 mb-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                  <h3 className="text-lg font-semibold text-slate-900">Business Hours</h3>
               </div>
               <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex justify-between"><span>Monday - Friday:</span> <span className="font-medium text-slate-900">8:00 AM - 6:00 PM</span></li>
                  <li className="flex justify-between"><span>Saturday:</span> <span className="font-medium text-slate-900">9:00 AM - 4:00 PM</span></li>
                  <li className="flex justify-between"><span>Sunday:</span> <span className="font-medium text-slate-900">Closed</span></li>
                  <li className="flex justify-between pt-2 border-t border-slate-100 mt-2"><span className="text-red-500 font-semibold">Emergency Service:</span> <span className="font-bold text-red-500">24/7 Available</span></li>
               </ul>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Book a Service</h2>
              <p className="text-slate-600 mb-8">Fill out the form below and we'll get back to you to confirm your appointment.</p>
              
              {isSubmitted ? (
                <div className="bg-green-50 text-green-800 p-6 rounded-xl flex flex-col items-center justify-center text-center py-16">
                  <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Send className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Request Sent Successfully!</h3>
                  <p>Thank you for reaching out. A team member will contact you shortly to confirm your booking.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Service Required *</label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-colors bg-white"
                      >
                        <option value="AC Repair">AC Repair</option>
                        <option value="AC Installation">AC Installation</option>
                        <option value="Annual Maintenance">Annual Maintenance</option>
                        <option value="Emergency Service">Emergency Service</option>
                        <option value="Other">Other / Unsure</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-2">Service Address *</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                      placeholder="123 Main St, City, State, ZIP"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Additional Details (Optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-colors resize-none"
                      placeholder="Describe the issue you're experiencing..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-orange-500 px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending Request...
                      </span>
                    ) : (
                      "Book Service Now"
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-500 mt-4">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MAP SECTION */}
      <div className="w-full h-96 bg-slate-200 relative">
         <div className="absolute inset-0 flex items-center justify-center text-slate-400 flex-col">
            <MapPin className="h-12 w-12 mb-2" />
            <p className="font-medium">Interactive Google Map</p>
            <p className="text-sm">(Placeholder for API Integration)</p>
         </div>
      </div>
    </div>
  );
}
