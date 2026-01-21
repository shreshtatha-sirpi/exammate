import { motion } from "framer-motion";

const features = [
  {
    title: "Smart Study Flow",
    desc: "Learn what matters most with exam-focused content."
  },
  {
    title: "Daily Motivation",
    desc: "Short motivational quotes to keep you consistent."
  },
  {
    title: "Mobile First Design",
    desc: "Perfect experience on mobile, tablet, and desktop."
  },
  {
    title: "Simple & Clean UI",
    desc: "No clutter. No confusion. Just learning."
  }
];

const Features = () => {
  return (
    <section className="bg-slate-900 py-24 px-6">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-center text-purple-400 mb-16"
      >
        What Makes ExamMate Different?
      </motion.h2>

      <div className="max-w-5xl mx-auto space-y-10">
        {features.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start gap-6"
          >
            {/* Number */}
            <div className="text-purple-500 text-4xl font-bold">
              0{index + 1}
            </div>

            {/* Content */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-gray-400 max-w-xl">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
