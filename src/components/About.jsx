import { Card, CardContent } from "./ui/card";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const About = () => {
  return (
    <section
      id="about"
      className="bg-black text-white py-20 px-6"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-center text-purple-500 mb-12"
      >
        Why ExamMate?
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {/* Card 1 */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="bg-gray-900 border border-gray-800 
            hover:border-purple-500 hover:-translate-y-3
            transition-all duration-300">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-purple-400">
                Smart Preparation
              </h3>
              <p className="text-gray-400">
                Learn important concepts faster with structured content.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="bg-gray-900 border border-gray-800 
            hover:border-purple-500 hover:-translate-y-3
            transition-all duration-300">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-purple-400">
                Student Friendly
              </h3>
              <p className="text-gray-400">
                Simple UI designed specially for students.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="bg-gray-900 border border-gray-800 
            hover:border-purple-500 hover:-translate-y-3
            transition-all duration-300">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3 text-purple-400">
                Exam Focused
              </h3>
              <p className="text-gray-400">
                No distractions, only exam-relevant content.
              </p>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
