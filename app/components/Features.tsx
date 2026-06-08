export default function Features() {
  const list = [
    {
      title: "Invoicing",
      description: "Create, customize, and send invoices with automated follow-ups.",
      icon: "🧾",
    },
    {
      title: "Fast Payments",
      description: "Get paid instantly via multiple global payment options.",
      icon: "⚡",
    },
    {
      title: "Expense Tracking",
      description: "Automatically log and categorize business expenses.",
      icon: "📊",
    },
  ];

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <span className="text-[#2563EB] font-bold text-xs uppercase tracking-wider block mb-2">
          Features
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#1B2559] tracking-tight mb-4">
          All-in-one financial tool
        </h2>
        <p className="text-[#6B7280] text-base md:text-lg max-w-xl mx-auto mb-16">
          Everything freelancers and creators need to run their business smoothly and keep track of cash flow.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {list.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-2xl border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50/50 transition-all duration-300 hover:-translate-y-1 text-left bg-white"
            >
              <div className="text-4xl mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold text-[#1B2559] mb-2">{item.title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
