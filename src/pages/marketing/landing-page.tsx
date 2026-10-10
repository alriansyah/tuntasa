import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  KanbanSquare, 
  ShieldCheck, 
  Users, 
  LayoutDashboard, 
  Bell, 
  ArrowRight,
  GripVertical
} from 'lucide-react';
import { cn } from '../../shared/utils/cn';
import { Link } from 'react-router';

// Components
const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' }>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center px-6 py-3 rounded-md font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal cursor-pointer",
          variant === 'primary' && "text-white bg-brand-teal hover:bg-brand-teal-hover",
          variant === 'outline' && "text-primary bg-transparent border border-border-subtle hover:bg-surface",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

const FadeIn = ({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [activeCol, setActiveCol] = useState<string | null>(null);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 64; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const [board, setBoard] = useState({
    todo: [
      { id: 'WEB-123', title: 'Design Login & Onboarding', assignee: 'Andi', priority: 'High', due: '20 Okt' },
      { id: 'WEB-127', title: 'Setup CI/CD Pipeline', assignee: 'Citra', priority: 'Medium', due: '22 Okt' },
    ],
    inProgress: [
      { id: 'WEB-124', title: 'Integrasi REST API', assignee: 'Budi', priority: 'High', due: '20 Okt' }
    ],
    done: [
      { id: 'WEB-125', title: 'Setup Workspace Project', assignee: 'Citra', priority: 'Low', due: '18 Okt' }
    ]
  });

  const handleDragStart = (id: string) => setDraggedItem(id);
  
  const handleDragOver = (e: React.DragEvent, col: string) => {
    e.preventDefault();
    setActiveCol(col);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setActiveCol(null);
  };
  
  const handleDrop = (e: React.DragEvent, targetColumn: keyof typeof board) => {
    e.preventDefault();
    setActiveCol(null);
    if (!draggedItem) return;

    let sourceColumn: keyof typeof board | null = null;
    let itemToMove: (typeof board.todo)[0] | null = null;

    Object.entries(board).forEach(([col, items]) => {
      const found = items.find((item) => item.id === draggedItem);
      if (found) {
        sourceColumn = col as keyof typeof board;
        itemToMove = found;
      }
    });

    if (sourceColumn && itemToMove && sourceColumn !== targetColumn) {
      setBoard((prev) => ({
        ...prev,
        [sourceColumn as string]: prev[sourceColumn as keyof typeof board].filter((i) => i.id !== draggedItem),
        [targetColumn]: [...prev[targetColumn], itemToMove]
      }));
    }
    setDraggedItem(null);
  };

  const features = [
    { icon: <KanbanSquare className="w-6 h-6" />, title: "Kanban & List Views", desc: "Satu sumber data task dengan dua tampilan operasional yang terhubung secara realtime." },
    { icon: <Users className="w-6 h-6" />, title: "Multi-Tenant Workspace", desc: "Kelola berbagai klien dan proyek internal dalam satu akun tanpa data yang tercampur." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Role-Based Access", desc: "Kontrol akses ketat untuk Owner, Admin, Manager, Member, hingga Guest." },
    { icon: <LayoutDashboard className="w-6 h-6" />, title: "Operational Dashboard", desc: "Laporan kemajuan proyek otomatis berdasarkan task yang diselesaikan." },
    { icon: <Bell className="w-6 h-6" />, title: "Real-time Notifications", desc: "Tetap terhubung dengan pembaruan tugas secara langsung di dalam aplikasi." },
    { icon: <CheckCircle2 className="w-6 h-6" />, title: "Task & Subtask", desc: "Pecah pekerjaan kompleks menjadi langkah-langkah yang mudah dilacak." },
  ];

  const steps = [
    { number: "01", title: "Buat Workspace", desc: "Satu ruang kerja pusat untuk perusahaan atau departemen Anda." },
    { number: "02", title: "Undang Tim & Klien", desc: "Tambahkan anggota dengan izin peran yang sangat spesifik." },
    { number: "03", title: "Eksekusi Proyek", desc: "Tugaskan pekerjaan, tetapkan tenggat waktu, dan capai target." }
  ];

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-brand-teal selection:text-white">
      {/* Header */}
      <header className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-slate-950/95 backdrop-blur-xl border-b border-white/10 shadow-lg" 
          : "bg-transparent border-b border-transparent pt-4"
      )}>
        <nav aria-label="Main Navigation" className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-brand-teal" />
            ProjectHub
          </Link>
          <div className="flex gap-3 sm:gap-4 lg:gap-8 items-center">
            <div className="hidden lg:flex gap-8 items-center">
              <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-slate-300 font-medium hover:text-white transition-colors">Fitur</a>
              <a href="#demo" onClick={(e) => scrollToSection(e, 'demo')} className="text-slate-300 font-medium hover:text-white transition-colors">Preview</a>
              <a href="#security" onClick={(e) => scrollToSection(e, 'security')} className="text-slate-300 font-medium hover:text-white transition-colors">Keamanan</a>
              <div className="h-4 w-px bg-white/10" />
            </div>
            <Link to="/login" className="hidden sm:block text-slate-300 font-medium hover:text-white transition-colors text-sm">Masuk</Link>
            <Link to="/register">
              <Button className="px-3 sm:px-4 py-1.5 sm:py-2 h-8 sm:h-9 text-xs sm:text-sm">Mulai Sekarang</Button>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-24 lg:pt-32 pb-32 md:pb-48 text-center overflow-hidden bg-slate-950">
          {/* Base gradient to add depth instead of flat color */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950 pointer-events-none" />
          
          {/* SVG Grid Pattern (Opacity 0.15 for better visibility) */}
          <div className="absolute inset-0 -z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik00MCA0MFYwSDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjE1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] [mask-image:linear-gradient(to_bottom,white_40%,transparent_100%)] pointer-events-none" />
          
          {/* Vibrant Glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-teal/30 rounded-full blur-[120px] -z-0 pointer-events-none" />

          <div className="w-full max-w-4xl mx-auto px-6 relative z-10">
            <FadeIn>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
                Kelola proyek tim dalam <br className="hidden md:block"/> satu ruang kerja.
              </h1>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                ProjectHub memangkas kebisingan dari percakapan chat dan spreadsheet yang tersebar. Satu sumber kebenaran untuk mengetahui siapa mengerjakan apa, kapan tenggat waktunya, dan apa yang sudah selesai.
              </p>
            </FadeIn>
            <FadeIn delay={0.2} className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto px-4 sm:px-0">
              <Link to="/register" className="w-full sm:w-auto">
                <Button className="w-full gap-2 group bg-brand-teal hover:bg-teal-500 text-white border border-teal-400/30 shadow-[0_0_40px_-10px_rgba(13,148,136,0.5)] hover:shadow-[0_0_60px_-15px_rgba(13,148,136,0.7)] transition-all">
                  Mulai Sekarang
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button className="w-full sm:w-auto text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
                Lihat Cara Kerja
              </Button>
            </FadeIn>
          </div>
        </section>

        {/* Interactive Kanban Demo */}
        <section id="demo" className="relative -mt-24 pb-24 z-20">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
            <FadeIn delay={0.3} className="w-full">
              <article className="bg-white rounded-xl shadow-2xl border border-border-subtle overflow-hidden flex flex-col ring-1 ring-black/5 w-full">
                {/* App Window Header */}
                <div className="h-12 bg-surface border-b border-border-subtle flex items-center px-4 relative">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs font-medium text-secondary bg-white px-3 py-1.5 rounded-md border border-border-subtle shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-teal" />
                    projecthub.app
                  </div>
                </div>
                
                {/* App Content */}
                <div className="p-4 sm:p-8 bg-surface/30">
                  <div className="mb-6 sm:mb-8 flex justify-between items-end">
                    <div>
                      <h2 className="text-2xl font-bold text-primary mb-1">Website Redesign</h2>
                      <p className="text-secondary text-sm">Tarik dan lepaskan task untuk mengubah statusnya.</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-nowrap lg:grid lg:grid-cols-3 gap-6 overflow-x-auto pb-6 snap-x snap-mandatory lg:snap-none">
                    {Object.entries(board).map(([colKey, tasks]) => {
                      const title = colKey === 'todo' ? 'To Do' : colKey === 'inProgress' ? 'In Progress' : 'Done';
                      return (
                        <section 
                          key={colKey}
                          className={cn(
                            "rounded-xl p-4 w-[85vw] md:w-[42vw] lg:w-auto shrink-0 lg:shrink flex flex-col h-full shadow-inner transition-colors duration-200 border snap-center lg:snap-align-none",
                            activeCol === colKey ? "bg-slate-100/80 border-brand-teal/50" : "bg-slate-50/80 border-slate-200"
                          )}
                          onDrop={(e) => handleDrop(e, colKey as keyof typeof board)}
                          onDragOver={(e) => handleDragOver(e, colKey)}
                          onDragLeave={handleDragLeave}
                        >
                      <header className="flex justify-between items-center mb-4 px-1">
                        <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">{title}</h3>
                        <span className="bg-surface text-secondary text-xs font-medium px-2 py-1 rounded-full">{tasks.length}</span>
                      </header>
                      <div className="flex-1 space-y-3">
                        {tasks.map((task) => (
                          <motion.article 
                            layout
                            layoutId={task.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ 
                              opacity: draggedItem === task.id ? 0.4 : 1,
                              scale: draggedItem === task.id ? 0.95 : 1,
                              y: 0
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            key={task.id} 
                            className="bg-white border border-slate-200 rounded-lg p-4 cursor-grab active:cursor-grabbing hover:border-brand-teal hover:shadow-md transition-shadow group shadow-sm relative z-10"
                            draggable
                            onDragStart={(e) => {
                              handleDragStart(task.id);
                              e.dataTransfer.effectAllowed = "move";
                            }}
                            onDragEnd={() => {
                              setDraggedItem(null);
                              setActiveCol(null);
                            }}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <span className="text-xs font-medium text-secondary">{task.id}</span>
                              <GripVertical className="w-4 h-4 text-border-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="text-sm font-semibold text-primary mb-4 leading-snug">{task.title}</div>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center text-xs font-bold">
                                  {task.assignee.charAt(0)}
                                </div>
                                <span className="text-xs text-secondary font-medium">{task.assignee}</span>
                              </div>
                              <span className={cn(
                                "text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm border",
                                task.priority === 'High' ? "border-red-200 text-red-700 bg-red-50" : 
                                task.priority === 'Medium' ? "border-amber-200 text-amber-700 bg-amber-50" :
                                "border-slate-200 text-slate-700 bg-slate-50"
                              )}>
                                {task.due}
                              </span>
                            </div>
                          </motion.article>
                        ))}
                      </div>
                    </section>
                  )
                })}
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>

        {/* Core Features */}
        <section id="features" className="py-16 md:py-24 bg-slate-50 border-t border-border-subtle">
          <div className="w-full max-w-7xl mx-auto px-6">
            <FadeIn className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-primary mb-4 tracking-tight">Dirancang untuk Profesional</h2>
              <p className="text-secondary text-lg max-w-2xl mx-auto">Kami tidak membuat mainan. ProjectHub dibangun dengan arsitektur tangguh untuk menangani beban kerja nyata tim Anda.</p>
            </FadeIn>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <article className="p-8 rounded-2xl border border-border-subtle bg-white hover:border-brand-teal/50 hover:shadow-xl hover:shadow-brand-teal/5 transition-all duration-300 h-full group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-brand-teal/5 rounded-full blur-[80px] -z-10 group-hover:bg-brand-teal/10 transition-colors" aria-hidden="true" />
                    <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-brand-teal mb-6 group-hover:scale-110 group-hover:bg-brand-teal/10 transition-all duration-300" aria-hidden="true">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-3">{feature.title}</h3>
                    <p className="text-secondary leading-relaxed">{feature.desc}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24 bg-white border-y border-border-subtle">
          <div className="w-full max-w-7xl mx-auto px-6">
            <FadeIn className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-primary mb-4 tracking-tight">Cara Kerja Sederhana</h2>
              <p className="text-secondary text-lg">Tidak perlu proses orientasi berhari-hari. Tim Anda bisa langsung produktif.</p>
            </FadeIn>
            
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 relative list-none p-0">
              <li className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px bg-border-subtle" aria-hidden="true" />
              {steps.map((step, i) => (
                <li key={i} className="relative z-10 text-center">
                  <FadeIn delay={i * 0.1}>
                    <div className="w-24 h-24 mx-auto bg-white border-2 border-brand-teal text-brand-teal rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-sm" aria-hidden="true">
                      {step.number}
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-3">{step.title}</h3>
                    <p className="text-secondary leading-relaxed">{step.desc}</p>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Security & Permissions */}
        <section id="security" className="py-16 md:py-24 bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-brand-teal/10 rounded-full blur-[120px] -z-10" />
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative z-10">
            <FadeIn className="flex-1 w-full">
              <div className="aspect-square max-w-md mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-center gap-6 relative backdrop-blur-sm">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-4 p-4 bg-white/10 border border-white/10 rounded-lg shadow-lg backdrop-blur-md"
                >
                  <ShieldCheck className="w-8 h-8 text-brand-teal" />
                  <div>
                    <div className="font-semibold text-white">HttpOnly Sessions</div>
                    <div className="text-xs text-slate-400">Token aman dari XSS</div>
                  </div>
                </motion.div>
                
                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-4 p-4 bg-white/10 border border-white/10 rounded-lg shadow-lg backdrop-blur-md ml-4 sm:ml-8"
                >
                  <Users className="w-8 h-8 text-brand-teal" />
                  <div>
                    <div className="font-semibold text-white">Strict RBAC</div>
                    <div className="text-xs text-slate-400">Akses berbasis peran</div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="flex items-center gap-4 p-4 bg-white/10 border border-white/10 rounded-lg shadow-lg backdrop-blur-md"
                >
                  <LayoutDashboard className="w-8 h-8 text-brand-teal" />
                  <div>
                    <div className="font-semibold text-white">Tenant Isolation</div>
                    <div className="text-xs text-slate-400">Data workspace terpisah</div>
                  </div>
                </motion.div>
              </div>
            </FadeIn>
            <FadeIn className="flex-1" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6 tracking-tight">Keamanan Tingkat Enterprise</h2>
              <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                Aplikasi B2B menuntut privasi absolut. ProjectHub menggunakan manajemen sesi berbasis cookie <code className="text-white bg-white/10 px-1.5 py-0.5 rounded">HttpOnly</code> untuk mencegah serangan sisi klien, dikombinasikan dengan token CSRF.
              </p>
              <ul className="space-y-4 mb-8">
                {['Isolasi data antar Workspace', 'Role-Based Access Control (RBAC) granular', 'Koneksi API tervalidasi Origin'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                    <span className="text-slate-200 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="bg-white/10 text-white hover:bg-white/20 border-white/10 border backdrop-blur-sm">Pelajari Infrastruktur Kami</Button>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 bg-surface border-t border-border-subtle">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-80 transition-opacity">
              <LayoutDashboard className="w-6 h-6 text-brand-teal" />
              ProjectHub
            </Link>
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-8" aria-label="Footer Navigation">
              <a href="#" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Produk</a>
              <a href="#" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Harga</a>
              <a href="#" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Privacy Policy</a>
            </nav>
          </div>
          <div className="mt-8 pt-8 border-t border-border-subtle text-center text-sm text-secondary">
            &copy; {new Date().getFullYear()} ProjectHub. Didesain untuk manajemen proyek yang nyata.
          </div>
        </div>
      </footer>
    </div>
  );
}
