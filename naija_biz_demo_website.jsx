import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, Bot, Package, Megaphone } from "lucide-react";
import { motion } from "framer-motion";

export default function NaijaBizDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 text-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Run Your Business. <br /> Smarter. Faster. Nigerian.
        </motion.h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-white/90">
          NaijaBiz is an AI-powered business automation suite built for Nigerian SMEs to manage sales, money, inventory, and marketing from one dashboard.
        </p>
        <div className="flex justify-center gap-4">
          <Button className="rounded-2xl px-8 py-6 text-lg">Request Demo</Button>
          <Button variant="outline" className="rounded-2xl px-8 py-6 text-lg text-white border-white">
            Join Waitlist
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white text-gray-900 py-20 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Our Solution</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="rounded-2xl shadow-xl">
              <CardContent className="p-6 text-center">
                <Bot className="w-10 h-10 mx-auto mb-4 text-purple-600" />
                <h3 className="font-semibold text-lg mb-2">Smart Sales & CRM</h3>
                <p className="text-sm text-gray-600">AI-powered CRM and chatbot that speaks local languages and personalizes customer engagement.</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-xl">
              <CardContent className="p-6 text-center">
                <BarChart3 className="w-10 h-10 mx-auto mb-4 text-purple-600" />
                <h3 className="font-semibold text-lg mb-2">Automated Bookkeeping</h3>
                <p className="text-sm text-gray-600">OCR receipt scanning, expense categorization, cashflow forecasting, and tax alerts.</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-xl">
              <CardContent className="p-6 text-center">
                <Package className="w-10 h-10 mx-auto mb-4 text-purple-600" />
                <h3 className="font-semibold text-lg mb-2">Smart Inventory</h3>
                <p className="text-sm text-gray-600">Real-time stock tracking with automated supplier alerts and insights.</p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-xl">
              <CardContent className="p-6 text-center">
                <Megaphone className="w-10 h-10 mx-auto mb-4 text-purple-600" />
                <h3 className="font-semibold text-lg mb-2">Marketing Engine</h3>
                <p className="text-sm text-gray-600">Mobile-first campaigns optimized for WhatsApp, Instagram, and SMS.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for Nigerian Businesses</h2>
        <p className="max-w-xl mx-auto mb-8 text-white/90">
          Whether you run a shop, restaurant, online business, or service company, NaijaBiz helps you save time, reduce losses, and grow profitably.
        </p>
        <Button className="rounded-2xl px-10 py-6 text-lg">Get Early Access</Button>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 py-8 text-center text-sm text-white/70">
        © {new Date().getFullYear()} NaijaBiz. Built in Nigeria, for Nigeria.
      </footer>
    </div>
  );
}
