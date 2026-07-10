import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Bot, Code2, Globe2, Rocket, TrendingUp, Users, Zap, CheckCircle2, 
  ShieldCheck, Clock, FileText, ChevronDown, MapPin, Building2, Award, Mail, Phone
} from 'lucide-react';
import { cn } from './lib/utils';

const FloatingNav = () => (
  <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl rounded-full bg-white/70 backdrop-blur-md border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-6 py-3 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
        <span className="text-white font-bold text-sm">K</span>
      </div>
      <span className="font-bold text-slate-900 tracking-tight text-lg">Kriscent</span>
    </div>
    
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
      <a href="#offerings" className="hover:text-blue-600 transition-colors">Offerings</a>
      <a href="#process" className="hover:text-blue-600 transition-colors">Process</a>
      <a href="#global" className="hover:text-blue-600 transition-colors">Global</a>
      <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
    </div>

    <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors">
      Hire Talent
    </a>
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-slate-50">
    <div className="absolute inset-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05),transparent_70%)] pointer-events-none" />
    
    <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-8 border border-blue-100"
      >
        <Award className="w-4 h-4" />
        13 Yrs of Expertise
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-5xl md:text-7xl font-bold text-slate-950 tracking-tighter leading-[1.1] mb-6"
      >
        Hire Top Tier Talent, <br/><span className="text-slate-400">Scale your team in days</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto"
      >
        We have a pool of 50,000+ skilled talents worldwide. Skip the sourcing, vetting, and waiting. Build elite engineering teams instantly.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-[0_8px_30px_rgb(59,130,246,0.3)]">
          Hire Now <ArrowRight className="w-5 h-5" />
        </a>
        <a href="#offerings" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 rounded-full font-medium text-lg transition-colors shadow-soft">
          Explore Offerings
        </a>
      </motion.div>
    </div>
  </section>
);

const ClientTicker = () => (
  <section className="py-10 border-y border-slate-200 bg-white overflow-hidden">
    <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">Trusted By More Than 300 Companies</p>
    <div className="relative w-full flex overflow-x-hidden">
      <div className="animate-marquee whitespace-nowrap flex items-center gap-12 py-2">
        {[...Array(3)].map((_, i) => (
          <React.Fragment key={i}>
            {[...Array(6)].map((_, idx) => (
              <span key={`${i}-${idx}`} className="text-2xl font-bold text-slate-300 tracking-tighter">
                CLIENTS OF KRISCENT
              </span>
            ))}
          </React.Fragment>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
          width: max-content;
        }
      `}} />
    </div>
  </section>
);

const StatsBento = () => (
  <section className="py-24 bg-white px-6">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 40 }} viewport={{ once: true }}
          className="md:col-span-8 bg-slate-50 rounded-[32px] p-10 border border-slate-200/60 shadow-soft flex flex-col justify-between"
        >
          <h3 className="text-slate-500 font-medium text-lg mb-2">Total Output</h3>
          <p className="text-7xl md:text-8xl font-bold text-slate-950 tracking-tighter mb-4">50,000<span className="text-blue-600 text-5xl">+</span></p>
          <p className="text-slate-600 max-w-sm">Hours Delivered across global enterprise projects.</p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 40 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="md:col-span-4 bg-blue-600 rounded-[32px] p-10 text-white shadow-soft flex flex-col justify-center"
        >
          <h3 className="text-blue-200 font-medium text-lg mb-2">Global Network</h3>
          <p className="text-6xl font-bold tracking-tighter mb-2">600<span className="text-blue-300">+</span></p>
          <p className="text-blue-100">Highly skilled talents deployed.</p>
        </motion.div>

        <motion.div
          whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 40 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="md:col-span-6 bg-white rounded-[32px] p-10 border border-slate-200/60 shadow-soft flex flex-col"
        >
          <h3 className="text-slate-500 font-medium text-lg mb-2">Happy Partners</h3>
          <p className="text-6xl font-bold text-slate-950 tracking-tighter mb-2">315<span className="text-blue-600">+</span></p>
          <p className="text-slate-600">Clients who scale their teams with Kriscent.</p>
        </motion.div>
        
        <motion.div
          whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 40 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="md:col-span-6 bg-slate-950 rounded-[32px] p-10 text-white shadow-soft flex flex-col relative overflow-hidden"
        >
           <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
           <h3 className="text-slate-400 font-medium text-lg mb-2 relative z-10">Legacy & Trust</h3>
           <p className="text-6xl font-bold tracking-tighter mb-2 relative z-10">13<span className="text-blue-400 text-4xl"> Years</span></p>
           <p className="text-slate-300 relative z-10">Of uncompromising expertise in IT staffing & AI dev.</p>
        </motion.div>
      </div>
    </div>
  </section>
);

const Offerings = () => (
  <section id="offerings" className="py-24 bg-slate-50 px-6">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
      
      <div className="md:w-1/3">
        <div className="sticky top-32">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tighter mb-4">What You'll Get</h2>
          <p className="text-lg text-slate-600 mb-8">Choose the engagement model that fits your goals. Every option comes with our commitment to quality, transparency, and speed.</p>
          
          <div className="space-y-4 mb-8">
            {[
              { icon: <Clock className="w-5 h-5"/>, text: "Proof-of-work timesheets via We360" },
              { icon: <ShieldCheck className="w-5 h-5"/>, text: "IP Rights & NDA Protection" },
              { icon: <FileText className="w-5 h-5"/>, text: "Flexible Contracts, Transparent Pricing" },
              { icon: <Award className="w-5 h-5"/>, text: "1-Week Risk-Free Trial" },
              { icon: <TrendingUp className="w-5 h-5"/>, text: "Scale Your Team Up or Down Anytime" },
              { icon: <CheckCircle2 className="w-5 h-5"/>, text: "Experienced, Vetted Programmers" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-700">
                <span className="text-blue-600">{item.icon}</span>
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="md:w-2/3 flex flex-col gap-8">
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 40 }} viewport={{ once: true }}
          className="bg-white p-10 rounded-[32px] border border-slate-200/60 shadow-soft"
        >
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
            <Bot className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Hire a Developer</h3>
          <p className="text-slate-600 text-lg mb-8">One dedicated expert matched to your exact stack and project scope.</p>
          <a href="#contact" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700">
            Hire Now <ArrowRight className="w-4 h-4"/>
          </a>
        </motion.div>

        <motion.div 
          whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 40 }} viewport={{ once: true }}
          className="bg-white p-10 rounded-[32px] border border-slate-200/60 shadow-soft"
        >
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Hire a Dedicated Team</h3>
          <p className="text-slate-600 text-lg mb-8">A ready-made squad of developers, designers & QA working as one unit.</p>
          <a href="#contact" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700">
            Talk to Our Team <ArrowRight className="w-4 h-4"/>
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

const AISection = () => (
  <section className="py-24 bg-slate-950 text-white px-6 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,transparent_60%)] pointer-events-none" />
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <Bot className="w-16 h-16 text-blue-500 mx-auto mb-6" />
      <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Powering the AI Era</h2>
      <p className="text-2xl text-blue-400 font-medium mb-4">100+ AI Engineers, Deployed Worldwide</p>
      <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
        From GenAI to computer vision, our AI talent helps businesses build and ship intelligent products.
      </p>
      <a href="#contact" className="inline-flex px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium text-lg items-center gap-2 transition-all">
        Hire AI Engineers <ArrowRight className="w-5 h-5" />
      </a>
    </div>
  </section>
);

const GlobalPresence = () => {
  const regions = [
    { name: "India", flag: "🇮🇳", count: "150+" },
    { name: "United States", flag: "🇺🇸", count: "80+" },
    { name: "United Kingdom", flag: "🇬🇧", count: "40+" },
    { name: "Canada", flag: "🇨🇦", count: "30+" },
    { name: "Australia", flag: "🇦🇺", count: "25+" },
    { name: "Ireland", flag: "🇮🇪", count: "15+" },
  ];

  return (
    <section id="global" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tighter mb-4">Our Talent, Deployed Across the Globe</h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">From India to the Americas, our vetted developers are actively working with clients across 6 countries and counting.</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6">
        {regions.map((region, i) => (
          <div key={i} className="p-8 rounded-[32px] bg-slate-50 border border-slate-200/60 flex flex-col items-center justify-center text-center shadow-soft">
            <span className="text-4xl mb-3">{region.flag}</span>
            <h4 className="text-xl font-bold text-slate-900 mb-1">{region.name}</h4>
            <p className="text-blue-600 font-semibold">{region.count} Developers</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { num: "1", title: "Share Your Requirements", desc: "Tell us your tech stack, scope, and timeline. We shortlist pre-vetted talent that fits your needs." },
    { num: "2", title: "Interview & Select", desc: "Talk to your shortlisted developers and choose the right fit for your team." },
    { num: "3", title: "Assess & Validate", desc: "Evaluate skills, culture fit, and readiness before the final go-ahead." },
    { num: "4", title: "Onboard & Scale", desc: "Your developer integrates with your tools, and you scale the team as you grow." }
  ];

  return (
    <section id="process" className="py-24 bg-slate-50 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tighter mb-4">How it Works</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-12 left-10 right-10 h-[2px] bg-blue-100 z-0"></div>
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-blue-50 flex items-center justify-center text-3xl font-bold text-blue-600 shadow-soft mb-6">
                {step.num}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h4>
              <p className="text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Automation = () => (
  <section className="py-24 bg-white px-6">
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
      <div className="lg:w-1/2">
        <h2 className="text-4xl font-bold text-slate-950 tracking-tighter mb-6">Streamlined by Powerful Automation Tools</h2>
        <p className="text-lg text-slate-600 mb-8">We use modern automation tools like We360.ai to track progress, measure output, and keep every project transparent and on schedule.</p>
        
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><Clock className="w-6 h-6"/></div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">Track Activity</h4>
              <p className="text-slate-600">Monitor tasks, apps, and active hours in real time.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><TrendingUp className="w-6 h-6"/></div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">Capture Output</h4>
              <p className="text-slate-600">Measure deliverables, commits, and task completion.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0"><CheckCircle2 className="w-6 h-6"/></div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">Better Delivery</h4>
              <p className="text-slate-600">Optimize timelines and output quality with feedback loops.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:w-1/2 bg-slate-50 p-8 rounded-[32px] border border-slate-200/60 shadow-soft text-center flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-3xl font-bold text-slate-900 mb-4">We360.ai</h3>
        <p className="text-slate-600 max-w-sm mx-auto">Track productivity, task completion, and resource performance in real time directly from our integrated dashboards.</p>
      </div>
    </div>
  </section>
);

const Benefits = () => (
  <section className="py-24 bg-blue-600 text-white px-6">
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold tracking-tighter mb-12">Benefits of Hiring Our Talent</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          "Experienced and qualified developers",
          "Transparent communication and collaboration",
          "Competitive rates",
          "On-time and on-budget delivery",
          "Scalable solutions"
        ].map((benefit, i) => (
          <div key={i} className="bg-blue-700/50 p-6 rounded-2xl flex items-center gap-4 text-left">
            <CheckCircle2 className="w-8 h-8 text-blue-300 shrink-0" />
            <span className="font-semibold text-lg">{benefit}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-0 py-4">
      <button 
        className="w-full flex items-center justify-between text-left font-semibold text-lg text-slate-900 py-2 hover:text-blue-600 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        {question}
        <ChevronDown className={cn("w-5 h-5 transition-transform", isOpen && "rotate-180")} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden text-slate-600 pt-2"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { cat: "General", q: "What is the typical turnaround time for a project?", a: "Turnaround times vary based on scope, but we can match you with developers within 48-72 hours to kickstart immediately." },
    { cat: "General", q: "How can I ensure the security of my project's intellectual property?", a: "We sign strict NDAs and ensure all IP rights are transferred to you upon completion. All code is housed securely." },
    { cat: "General", q: "What is your pricing model?", a: "We offer flexible models: hourly, part-time, full-time dedicated, or fixed-price for scoped projects." },
    { cat: "General", q: "How many hours a person work?", a: "A standard full-time developer works 160 hours per month (40 hours/week)." },
    { cat: "Technical", q: "What programming languages and frameworks do your developers specialize in?", a: "We cover React, Node.js, Python, Java, Next.js, AI/ML stacks, and more." },
    { cat: "Technical", q: "Can your developers work on legacy systems?", a: "Yes, we have senior engineers experienced in migrating, maintaining, and upgrading legacy codebases." },
    { cat: "Technical", q: "What is your approach to quality assurance and testing?", a: "We employ continuous integration, automated unit tests, and dedicated QA engineers to ensure flawless delivery." },
    { cat: "Team", q: "How do you ensure effective communication?", a: "We use Slack, Jira, Teams, and daily stand-ups aligned with your time zone." },
    { cat: "Team", q: "Can I request specific skills or experience for my project?", a: "Absolutely. We match talent strictly based on your precise technical and domain requirements." },
    { cat: "Team", q: "What happens if a developer leaves the project mid-way?", a: "We provide an immediate, risk-free replacement with full knowledge transfer at no extra cost." },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-950 tracking-tighter mb-4">Frequently Asked Questions</h2>
        </div>
        <div className="bg-white p-8 rounded-[32px] border border-slate-200/60 shadow-soft">
          {faqs.map((f, i) => (
            <FAQItem key={i} question={f.q} answer={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-24 bg-white px-6 border-t border-slate-200">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
      <div className="md:w-1/2">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tighter mb-6">Lets Discuss Your Next Great Project</h2>
        <p className="text-lg text-slate-600 mb-8">Lets discuss your next project idea and bring it to life. Share your vision with us, and we will match you with expert developers to make it a reality!</p>
        <div className="space-y-6 text-slate-700">
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"><Mail className="w-5 h-5"/></div>
             <span className="font-medium">contact@kriscent.in</span>
           </div>
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"><Phone className="w-5 h-5"/></div>
             <span className="font-medium">+91-9000000000</span>
           </div>
        </div>
      </div>
      <div className="md:w-1/2 bg-slate-50 p-8 md:p-10 rounded-[32px] border border-slate-200/60 shadow-soft">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Name</label>
            <input type="text" placeholder="Enter Your Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Email</label>
            <input type="email" placeholder="Enter Your Email" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Phone Number</label>
            <input type="tel" placeholder="Enter phone number" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Share your thoughts</label>
            <textarea placeholder="What's your message?" rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"></textarea>
          </div>
          <button type="button" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition-colors">
            Submit
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-950 text-white pt-24 pb-12 px-6 border-t border-slate-800">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="font-bold text-white tracking-tight text-xl">Kriscent</span>
          </div>
          <p className="text-slate-400 text-sm mb-6 leading-relaxed">
            Kriscent Techno Hub Pvt Ltd founded in 2014 by visionary CEO Kapil Gautam, Kriscent is a leading provider of cutting-edge IT, design, and marketing solutions, propelling businesses to global success.
          </p>
          <div className="flex flex-wrap gap-3">
             <span className="px-3 py-1 bg-slate-800 rounded-md text-xs font-semibold text-slate-300">CMMI Level 3</span>
             <span className="px-3 py-1 bg-slate-800 rounded-md text-xs font-semibold text-slate-300">ISO 9001:2015</span>
             <span className="px-3 py-1 bg-slate-800 rounded-md text-xs font-semibold text-slate-300">ISO 27001</span>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-semibold text-white mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Hire Talent</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">On Demand Solutions</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Technologies</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-semibold text-white mb-6">Company</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Career</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Portfolio</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Kriscent Programs</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-semibold text-white mb-6">Contact Us</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <span>186, Agrawal Bhawan 1st Floor Shopping Center, nearby Chaupati, Kota, Rajasthan 324007, India</span>
            </li>
            <li className="flex gap-4 mt-4 text-slate-300">
               <span className="font-semibold">Jaipur</span> • <span className="font-semibold">UAE</span> • <span className="font-semibold">UK</span> • <span className="font-semibold">Ireland</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
        <p>© 2014 - 2026 Kriscent Techno Hub Pvt. Ltd. | All Rights Reserved.</p>
        <div className="flex gap-4 text-xs">
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          <span>|</span>
          <a href="#" className="hover:text-white transition-colors">Agreement</a>
          <span>|</span>
          <a href="#" className="hover:text-white transition-colors">FAQ</a>
          <span>|</span>
          <a href="#" className="hover:text-white transition-colors">Sitemap</a>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="w-full bg-white selection:bg-blue-200 selection:text-blue-900 font-sans">
      <FloatingNav />
      <Hero />
      <ClientTicker />
      <StatsBento />
      <Offerings />
      <AISection />
      <GlobalPresence />
      <Process />
      <Automation />
      <Benefits />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
