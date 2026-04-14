import { motion } from "framer-motion";
import { User, Mail, Phone, ArrowLeft, ShieldCheck, MapPin, Calendar } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

const Profile = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -left-[10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="glassmorphism-card rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            {/* Profile Header Banner */}
            <div className="h-32 md:h-48 bg-gradient-primary relative">
              <div className="absolute -bottom-16 left-8 md:left-12">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-secondary p-1.5 shadow-2xl">
                  <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center text-5xl md:text-6xl font-bold text-primary border border-white/5">
                    {user.firstName.charAt(0)}
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Content */}
            <div className="pt-20 pb-12 px-8 md:px-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold font-display text-foreground mb-2">
                    {user.firstName} {user.lastName}
                  </h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span className="flex items-center gap-1.5 text-sm">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      Verified Account
                    </span>
                    <span className="flex items-center gap-1.5 text-sm">
                      <MapPin className="w-4 h-4" />
                      New York, USA
                    </span>
                  </div>
                </div>
                <button className="bg-primary/10 hover:bg-primary/20 text-primary px-6 py-2.5 rounded-xl font-bold transition-all border border-primary/20">
                  Edit Profile
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    Personal Information
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/20 border border-white/5 group hover:border-primary/30 transition-all">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Full Name</p>
                        <p className="font-semibold">{user.firstName} {user.lastName}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/20 border border-white/5 group hover:border-primary/30 transition-all">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Email Address</p>
                        <p className="font-semibold">{user.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/20 border border-white/5 group hover:border-primary/30 transition-all">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Phone Number</p>
                        <p className="font-semibold">{user.phone || "Not provided"}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    Account Activity
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/20 border border-white/5 group hover:border-primary/30 transition-all">
                      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Member Since</p>
                        <p className="font-semibold">April 2024</p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 border border-white/5">
                      <h4 className="font-bold mb-3">Order Statistics</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-background/40 p-3 rounded-xl border border-white/5 text-center">
                          <p className="text-2xl font-bold text-primary">12</p>
                          <p className="text-[10px] text-muted-foreground uppercase">Orders</p>
                        </div>
                        <div className="bg-background/40 p-3 rounded-xl border border-white/5 text-center">
                          <p className="text-2xl font-bold text-accent">0</p>
                          <p className="text-[10px] text-muted-foreground uppercase">Favs</p>
                        </div>
                      </div>
                    </div>

                    <button className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold py-3 rounded-xl transition-all border border-red-500/20">
                      Deactivate Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
