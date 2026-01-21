import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const quotes = [
  "Success is the sum of small efforts repeated daily.",
  "Don’t stop until you’re proud.",
  "Exams test memory, not intelligence.",
  "Work hard now, relax later.",
  "Your future is created by what you do today."
];

const Quote = () => {
  const [quote, setQuote] = useState(quotes[0]);

  const newQuote = () => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  };

  return (
    <section className="bg-black py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold text-purple-500 mb-8">
          Daily Motivation
        </h2>

        <Card className="bg-gray-900 border border-gray-800">
          <CardContent className="p-8">
            <motion.p
              key={quote}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="text-xl text-gray-300 mb-6"
            >
              “{quote}”
            </motion.p>

            <Button
              onClick={newQuote}
              className="bg-purple-600 hover:bg-purple-500"
            >
              New Quote ✨
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default Quote;
