import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Wallet,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  IndianRupee,
  Calendar,
  BookOpen,
  Receipt,
} from "lucide-react";

export interface StudentPayment {
  _id?: string;
  amount: number;
  paymentMode: string;
  paymentDate: string;
  note?: string;
  receivedBy?: string;
}

export interface StudentFeeRecord {
  _id: string;
  rollNo: string;
  name: string;
  phone: string;
  email?: string;
  course: string;
  totalFee: number;
  paidAmount: number;
  restAmount: number;
  status: "Paid" | "Partial" | "Unpaid";
  admissionDate?: string;
  dueDate?: string;
  remarks?: string;
  payments?: StudentPayment[];
}

const formatCurrency = (val: number) =>
  `₹${Number(val || 0).toLocaleString("en-IN")}`;

const formatDate = (dateStr?: string) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const FeeStatusLookupCard = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState<StudentFeeRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearchFee = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim();
    if (!clean) {
      setErrorMsg("Please enter your Roll Number or Registered Phone Number.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setStudent(null);

    try {
      const apiUrl =
        import.meta.env.VITE_API_URL ||
        "https://premium-computer-classes-dashboard.onrender.com/api";

      const res = await fetch(
        `${apiUrl}/student/fee-status/${encodeURIComponent(clean)}`
      );
      const data = await res.json();

      if (data && data.success && data.student) {
        setStudent(data.student);
      } else {
        setErrorMsg(
          data?.message ||
            `No fee record found for "${clean}". Please verify your Roll Number or Phone Number.`
        );
      }
    } catch (err) {
      console.error("Error fetching fee status:", err);
      setErrorMsg(
        "Unable to connect to student fee portal. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  const paidPercent =
    student && student.totalFee > 0
      ? Math.min(100, Math.round((student.paidAmount / student.totalFee) * 100))
      : 0;

  return (
    <div>
      {/* Search Form */}
      <div className="mx-auto max-w-lg mb-8">
        <form
          onSubmit={handleSearchFee}
          className="flex flex-col sm:flex-row items-stretch gap-2.5 p-2 rounded-2xl bg-card border border-border card-shadow"
        >
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Enter Roll No (e.g. PCC/2026/002) or Phone No"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="h-12 px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-95 active:scale-95 transition shadow-md disabled:opacity-50 cursor-pointer shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Check Fee Status
              </>
            )}
          </button>
        </form>

        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-xs text-red-600 text-left"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </motion.div>
        )}
      </div>

      {/* Fee Details Card */}
      {student && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-2xl text-left rounded-3xl border border-primary/20 bg-card p-6 md:p-8 card-shadow mb-6 relative overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 mb-5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Registered Student Record
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                Roll: {student.rollNo}
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  student.status === "Paid"
                    ? "bg-emerald-100 text-emerald-700"
                    : student.status === "Partial"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {student.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-0.5">
                Student Name
              </p>
              <p className="text-lg font-bold text-foreground">{student.name}</p>
            </div>

            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-0.5 flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" /> Enrolled Course
              </p>
              <p className="text-sm font-semibold text-foreground">
                {student.course}
              </p>
            </div>
          </div>

          {/* 3 Amount Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            <div className="rounded-2xl border border-border bg-background p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Total Course Fee
              </p>
              <p className="text-xl font-bold text-foreground flex items-center gap-1">
                <IndianRupee className="h-4 w-4" />
                {Number(student.totalFee || 0).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 mb-1">
                Amount Paid
              </p>
              <p className="text-xl font-bold text-emerald-700 flex items-center gap-1">
                <IndianRupee className="h-4 w-4" />
                {Number(student.paidAmount || 0).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 mb-1">
                Rest Amount (Due)
              </p>
              <p className="text-xl font-bold text-amber-700 flex items-center gap-1">
                <IndianRupee className="h-4 w-4" />
                {Number(student.restAmount || 0).toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs font-medium text-muted-foreground mb-1.5">
              <span>Fee Completion</span>
              <span>{paidPercent}% Paid</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${paidPercent}%` }}
              />
            </div>
            {student.dueDate && student.restAmount > 0 && (
              <p className="mt-2 text-xs text-amber-700 font-medium flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                Next Installment Due Date: {formatDate(student.dueDate)}
              </p>
            )}
          </div>

          {/* Payment History */}
          {student.payments && student.payments.length > 0 && (
            <div className="border-t border-border pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                <Receipt className="h-3.5 w-3.5" />
                Payment History ({student.payments.length})
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {student.payments.map((p, idx) => (
                  <div
                    key={p._id || idx}
                    className="flex items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <span className="font-bold text-foreground">
                        {formatCurrency(p.amount)}
                      </span>
                      <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        {p.paymentMode || "Cash"}
                      </span>
                      {p.note && (
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {p.note}
                        </p>
                      )}
                    </div>
                    <span className="text-muted-foreground font-medium">
                      {formatDate(p.paymentDate)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

const FeeStatusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="fee-status"
      className="section-padding bg-card/40 border-y border-border/50 relative overflow-hidden"
      ref={ref}
    >
      <div className="mx-auto max-w-4xl text-center relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 shadow-inner">
            <Wallet className="h-10 w-10 text-primary" />
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Student Fee Portal
          </p>

          <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-5xl">
            Check Your <span className="text-gradient">Course Fee Status</span>
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-base md:text-lg text-muted-foreground">
            Registered at PCC? Enter your Roll Number or registered Phone Number to view your course fee, amount paid, and remaining balance.
          </p>

          <FeeStatusLookupCard />

          <div className="pt-2 text-xs text-muted-foreground">
            Need help with fee receipts or installments? Call{" "}
            <a
              href="tel:+919583778772"
              className="text-primary font-semibold hover:underline"
            >
              +91 9583778772
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeeStatusSection;
