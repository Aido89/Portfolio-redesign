import { useState } from 'react';
import { content, Language } from './lib/data';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { 
  Github, 
  Linkedin, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  ExternalLink,
  Activity,
  GraduationCap,
  Server, 
  Video, 
  Mic, 
  BookOpen, 
  Wifi,
  Briefcase,
  User,
  Cpu,
  Award,
  Layers,
  Download,
  Heart,
  MessageSquare
} from 'lucide-react';
import aidynPhoto from 'figma:asset/b061ec548e08f94a0a8904cc644327de901b5dcf.png';
import instagramQr from 'figma:asset/7a140d019c83589188e43940f93b3b98a0b450cf.png';
import youtubeQr from 'figma:asset/666ba225d7f60c740f29acca4f1ee6a8ea8f1207.png';
import whatsappQr from 'figma:asset/e84aaa0c24e3442b5890e810437cdcbf283ed4a0.png';
import tiktokQr from 'figma:asset/fafda684526ea26cb2bacfe91d42a4942d372ed4.png';
import telegramQr from 'figma:asset/dee633ea8e0e23d6102c0781aa5d1b0f01144413.png';

export default function App() {
  const [lang, setLang] = useState<Language>('RU');
  const t = content;

  const toggleLang = (l: Language) => setLang(l);

  return (
    <div className="min-h-screen bg-slate-50/80 font-sans text-slate-600 pb-12">
      {/* Header Banner */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-b-[2.5rem] shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto px-4 pt-10 pb-16 relative z-10">
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mt-4">
            {/* Profile Photo */}
            <div className="relative shrink-0">
               <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white/30 shadow-2xl overflow-hidden bg-white">
                 <img src={aidynPhoto} alt={t.header.name} className="w-full h-full object-cover" />
               </div>
               <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 border-4 border-indigo-800 rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-lg" title="Open to work">
                 <Briefcase className="w-3.5 h-3.5" />
               </div>
            </div>

            {/* Name & Title */}
            <div className="flex-1 text-center md:text-left space-y-3">
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{t.header.fullName[lang]}</h1>
              <p className="text-blue-100 text-lg md:text-xl font-medium max-w-2xl">
                {t.header.titles[lang]}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
                <Badge variant="secondary" className="bg-blue-600/50 text-white hover:bg-blue-600 border-0">IT Architect</Badge>
                <Badge variant="secondary" className="bg-blue-600/50 text-white hover:bg-blue-600 border-0">DevOps</Badge>
                <Badge variant="secondary" className="bg-blue-600/50 text-white hover:bg-blue-600 border-0">Streaming</Badge>
              </div>
            </div>

            {/* Contact Box with Tabs */}
            <div className="w-full md:w-auto min-w-[320px] relative mt-8 md:mt-0">
               {/* Language Tabs - Positioned on top right edge */}
               <div className="absolute -top-9 right-0 flex items-end">
                  {(['KZ', 'RU', 'EN'] as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => toggleLang(l)}
                      className={`px-4 py-2 rounded-t-xl text-xs font-bold transition-all border-t border-x border-white/20 ml-1 ${
                        lang === l 
                          ? 'bg-white/20 text-white backdrop-blur-md pb-3 -mb-1 relative z-10 shadow-inner' 
                          : 'bg-white/5 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
               </div>

               {/* Card Body */}
               <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl rounded-tr-none p-6 space-y-4 text-sm shadow-2xl relative z-0">
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-blue-500/30 transition-colors">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-medium">{t.header.location[lang]}</span>
                  </div>
                  
                  <div className="flex items-center gap-4 group">
                     <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-blue-500/30 transition-colors">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <a href={`mailto:${t.footer.email}`} className="text-white font-medium hover:text-blue-200 transition-colors">{t.footer.email}</a>
                  </div>
                  
                  <div className="flex items-center gap-4 group">
                     <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-blue-500/30 transition-colors">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <a href={`tel:${t.footer.phone}`} className="text-white font-medium hover:text-blue-200 transition-colors">{t.footer.phone}</a>
                  </div>
                  
                   <div className="flex items-center gap-4 group">
                     <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-blue-500/30 transition-colors">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <a href="https://aidynkakanov.kz" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-blue-200 transition-colors">aidynkakanov.kz</a>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN (Sidebar) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* PROFILE / ABOUT CARD */}
            <SectionCard 
              icon={<User className="text-blue-600" />} 
              title={t.about.title[lang]} 
              colorClass="bg-blue-100"
              titleColor="text-blue-700"
            >
              <div className="space-y-6">
                <p className="text-slate-600 leading-relaxed text-sm">
                  {t.about.description[lang]}
                </p>

                {/* What We Do */}
                <div className="space-y-3">
                  {t.about.whatWeDo.map((item, i) => (
                    <div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-2 mb-1.5">
                        {i === 0 && <Server className="w-3 h-3 text-blue-600" />}
                        {i === 1 && <Video className="w-3 h-3 text-blue-600" />}
                        {i === 2 && <GraduationCap className="w-3 h-3 text-blue-600" />}
                        <h4 className="text-xs font-bold text-blue-700 uppercase">{item.category[lang]}</h4>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc[lang]}</p>
                    </div>
                  ))}
                </div>

                {/* Personal */}
                <div>
                   <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-2">
                     <Heart className="w-4 h-4 text-pink-500" />
                     {t.about.personal.title[lang]}
                   </h4>
                   <p className="text-xs text-slate-600 leading-relaxed bg-pink-50 p-3 rounded-lg border border-pink-100">
                     {t.about.personal.text[lang]}
                   </p>
                </div>

                {/* Languages */}
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-2">
                     <MessageSquare className="w-4 h-4 text-emerald-500" />
                     {t.about.languages.title[lang]}
                   </h4>
                   <div className="flex flex-wrap gap-2">
                     {t.about.languages.items.map((langItem, i) => (
                       <Badge key={i} variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-100 font-normal">
                         <span className="font-semibold mr-1">{langItem.name[lang]}:</span> {langItem.level[lang]}
                       </Badge>
                     ))}
                   </div>
                </div>

              </div>
            </SectionCard>

            {/* SKILLS CARD */}
            <SectionCard 
              icon={<Cpu className="text-purple-600" />} 
              title={t.skills.title[lang]} 
              colorClass="bg-purple-100"
               titleColor="text-purple-700"
            >
               <div className="space-y-6">
                 {t.skills.categories.map((cat, i) => (
                   <div key={i} className="space-y-2">
                      <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider flex items-center gap-2">
                        {i === 0 && <Server className="w-3 h-3" />}
                        {i === 1 && <Video className="w-3 h-3" />}
                        {i === 2 && <Activity className="w-3 h-3" />}
                        {cat.name[lang]}
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.items.map((skill) => (
                          <span key={skill} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md border border-slate-200 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 transition-colors cursor-default">
                            {skill}
                          </span>
                        ))}
                      </div>
                   </div>
                 ))}
               </div>
            </SectionCard>

            {/* CERTIFICATIONS CARD */}
            <SectionCard 
              icon={<Award className="text-green-600" />} 
              title="Certifications" 
              colorClass="bg-green-100"
               titleColor="text-green-700"
            >
              <ul className="space-y-3">
                 {t.education.items.slice(3).map((cert, i) => (
                   <li key={i} className="flex items-start gap-3 text-sm group">
                     <div className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 group-hover:scale-125 transition-transform" />
                     <span className="text-slate-600 group-hover:text-slate-900 transition-colors">{cert}</span>
                   </li>
                 ))}
              </ul>
            </SectionCard>

            {/* CONNECT / SOCIALS CARD */}
            <SectionCard 
              icon={<Globe className="text-pink-600" />} 
              title={t.connect.title[lang]} 
              colorClass="bg-pink-100"
              titleColor="text-pink-700"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                <SocialLink 
                  icon={<Linkedin className="w-4 h-4" />}
                  label="LinkedIn"
                  href="https://www.linkedin.com/in/aidyn-kakanov-00597577/"
                  colorClass="bg-blue-600 text-white"
                />
                <SocialLink 
                  icon={<Github className="w-4 h-4" />}
                  label="GitHub"
                  href="https://github.com/Aido89"
                  colorClass="bg-slate-800 text-white"
                />
                <SocialLink 
                  icon={<div className="w-6 h-6 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 text-white flex items-center justify-center text-[10px] font-bold">In</div>}
                  label="Instagram"
                  qr={instagramQr}
                />
                 <SocialLink 
                  icon={<div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center"><span className="text-[10px] font-bold">Tk</span></div>}
                  label="TikTok"
                  qr={tiktokQr}
                />
                 <SocialLink 
                  icon={<div className="w-6 h-6 rounded-full bg-sky-500 text-white flex items-center justify-center"><span className="text-[10px] font-bold">Tg</span></div>}
                  label="Telegram"
                  qr={telegramQr}
                />
                <SocialLink 
                  icon={<div className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center"><Youtube className="w-3 h-3" /></div>}
                  label="YouTube"
                  qr={youtubeQr}
                />
                 <SocialLink 
                  icon={<div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center"><Phone className="w-3 h-3" /></div>}
                  label="WhatsApp"
                  qr={whatsappQr}
                />
              </div>
            </SectionCard>

          </div>

          {/* RIGHT COLUMN (Main Content) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* EXPERIENCE CARD */}
            <SectionCard 
              icon={<Briefcase className="text-blue-600" />} 
              title={t.experience.title[lang]} 
              colorClass="bg-blue-100"
               titleColor="text-blue-700"
            >
              <div className="space-y-8 pl-2">
                {t.experience.roles.map((role, i) => (
                  <div key={i} className="relative pl-8 border-l-2 border-slate-100 last:border-0 pb-1 last:pb-0">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-blue-500 shadow-sm" />
                    
                    <div className="bg-slate-50 rounded-xl p-5 hover:bg-white hover:shadow-md transition-all border border-slate-100">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                         <h3 className="text-lg font-bold text-slate-800">{role.title[lang]}</h3>
                         <Badge variant="outline" className="w-fit bg-white text-slate-500 border-slate-200 font-normal">
                           {i === 0 ? "2025 - Present" : i === 1 ? "2013 - 2025" : "2010 - 2013"}
                         </Badge>
                      </div>
                      
                      <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                        {role.desc[lang]}
                      </p>
                      
                      {role.icons && (
                        <div className="flex flex-wrap gap-2">
                          {role.icons.map((tag) => (
                            <span key={tag} className="text-[10px] px-2 py-1 bg-white border border-slate-200 rounded text-slate-500 font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
            
            {/* EDUCATION CARD */}
            <SectionCard 
              icon={<GraduationCap className="text-emerald-600" />} 
              title={t.education.title[lang].split('&')[0]} // Taking just "Education" part
              colorClass="bg-emerald-100"
               titleColor="text-emerald-700"
            >
               <div className="grid gap-4">
                  {t.education.items.slice(0, 3).map((edu, i) => (
                    <div key={i} className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl flex items-start gap-4">
                       <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-600">
                         <BookOpen className="w-5 h-5" />
                       </div>
                       <div>
                         <h4 className="font-semibold text-slate-800 text-sm">{edu}</h4>
                         <p className="text-xs text-emerald-600/80 mt-1 font-medium">
                            {i === 0 ? "Bachelor's Degree" : i === 1 ? "College Diploma" : "Specialization"}
                         </p>
                       </div>
                    </div>
                  ))}
               </div>
            </SectionCard>

            {/* PROJECTS / SERVICES CARD */}
            <SectionCard 
              icon={<Layers className="text-orange-600" />} 
              title={t.services.title[lang]} 
              colorClass="bg-orange-100"
               titleColor="text-orange-700"
            >
               <div className="grid sm:grid-cols-2 gap-4">
                 {t.services.items.map((item, i) => (
                   <div key={i} className="group p-4 rounded-xl border border-slate-200 hover:border-orange-200 hover:bg-orange-50/30 transition-all">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-orange-100 group-hover:text-orange-600 transition-colors">
                           <ServiceIcon name={item.icon} />
                        </div>
                        <h3 className="font-bold text-slate-700 text-sm leading-tight">{item.title[lang]}</h3>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed mb-3 h-12 overflow-hidden">
                        {item.desc[lang]}
                      </p>
                      <button className="text-[10px] font-bold text-orange-600 flex items-center gap-1 hover:gap-2 transition-all">
                        {t.services.button[lang]} <ExternalLink className="w-3 h-3" />
                      </button>
                   </div>
                 ))}
               </div>
            </SectionCard>

          </div>
        </div>
      </main>

      <footer className="text-center text-slate-400 text-sm py-12">
        <p>&copy; {new Date().getFullYear()} {t.footer.brand}. Designed with Figma Make.</p>
      </footer>
    </div>
  );
}

// --- SUBCOMPONENTS ---

function SectionCard({ icon, title, children, colorClass, titleColor }: { icon: React.ReactNode, title: string, children: React.ReactNode, colorClass: string, titleColor: string }) {
  return (
    <div className="bg-white rounded-[1.5rem] shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-10 h-10 rounded-xl ${colorClass} flex items-center justify-center shadow-sm`}>
            {icon}
          </div>
          <h2 className={`text-lg font-bold ${titleColor}`}>{title}</h2>
        </div>
        {children}
      </div>
    </div>
  );
}

function SocialLink({ icon, label, qr, href, colorClass }: { icon: React.ReactNode, label: string, qr?: string, href?: string, colorClass?: string }) {
  const content = (
    <div className="group relative flex flex-col items-center p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer h-full">
       <div className={`mb-2 transition-transform group-hover:scale-110 ${!colorClass && 'text-slate-900'} ${colorClass ? `w-6 h-6 rounded-full flex items-center justify-center ${colorClass}` : ''}`}>
         {colorClass ? icon : icon}
       </div>
       <span className="text-xs font-medium text-slate-600 mb-2">{label}</span>
       
       {/* Hover QR Reveal */}
       {qr && (
         <div className="absolute inset-0 bg-white rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 border border-blue-100 shadow-xl p-2">
           <img src={qr} alt={label} className="w-full h-full object-contain rounded-md" />
         </div>
       )}
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {content}
      </a>
    );
  }

  return content;
}

function ServiceIcon({ name }: { name: string }) {
  const iconMap: Record<string, any> = {
    Server: Server,
    Video: Video,
    Mic: Mic,
    BookOpen: BookOpen,
    Wifi: Wifi,
    Activity: Activity
  };
  
  const IconComponent = iconMap[name] || Activity;
  return <IconComponent className="w-4 h-4" />;
}
