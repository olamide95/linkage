'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Heart, Lock, MapPin, Calendar, Pill, Users, ArrowRight, Mail, Globe, ShieldCheck } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function Home() {
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [isClinicPartner, setIsClinicPartner] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: waitlistEmail,
          isClinicPartner,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setWaitlistEmail('');
        setIsClinicPartner(false);
        setTimeout(() => setSubmitted(false), 3000);
      }
    } catch (error) {
      console.error('Waitlist signup error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-lg z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <Image
              src="/logo.png"
              alt="Linkage2Care"
              width={40}
              height={40}
              className="w-10 h-10"
            />
            <span className="font-bold text-xl hidden sm:inline">Linkage2Care</span>
          </motion.div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Join Waitlist
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-4">
              <motion.h1
                variants={itemVariants}
                className="text-5xl lg:text-6xl font-bold text-balance leading-tight"
              >
                Connecting You to Care, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Confidentially</span>
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl text-muted-foreground max-w-lg leading-relaxed"
              >
                Your private digital platform for accessing HIV care services, mental health support, medication information, and community resources.
              </motion.p>
            </div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Join the Waitlist
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-border"
              >
                Learn More
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 text-sm text-muted-foreground pt-4"
            >
              <Lock className="w-5 h-5 text-accent flex-shrink-0" />
              <span>Your privacy is our absolute priority</span>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            variants={itemVariants}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/hero-care.jpg"
                alt="Compassionate healthcare professionals providing care"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Problem Section with Image */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, margin: '-100px' }}
        className="py-20 px-6 bg-card/50 border-t border-border"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why People Need Us</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We understand the unique challenges People Living with HIV face in finding safe, confidential, and comprehensive care.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            <motion.div variants={itemVariants}>
              <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/connection.jpg"
                  alt="Digital network connecting people to healthcare support"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
            <div className="grid gap-4">
              {[
                { title: 'Stigma Barrier', desc: 'Finding trustworthy care without judgment' },
                { title: 'Medication Access', desc: 'Locating ARVs and treatment information' },
                { title: 'Mental Health', desc: 'Support for emotional wellbeing journeys' },
                { title: 'Aging with HIV', desc: 'Resources for long-term, holistic care' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Solution Section */}
      <motion.section
        id="solution"
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, margin: '-100px' }}
        className="py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How Linkage2Care Helps</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need for your HIV care journey, in one confidential platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: MapPin, title: 'Find Clinics', desc: 'Discover nearby healthcare providers specializing in HIV care' },
              { icon: Calendar, title: 'Book Confidentially', desc: 'Schedule appointments with complete privacy and control' },
              { icon: Pill, title: 'Medication Support', desc: 'Access information about ARVs and treatment options' },
              { icon: Users, title: 'Mental Health', desc: 'Connect with counselors and support groups' },
              { icon: Globe, title: 'Education Hub', desc: 'Learn about your health and treatment journey' },
              { icon: Heart, title: 'Community Support', desc: 'Build connections with others in your community' },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <item.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Support Image */}
          <motion.div variants={itemVariants} className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/support.jpg"
              alt="Healthcare professionals providing mental health and wellness support"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h3 className="text-3xl font-bold mb-2">Holistic Support</h3>
                <p className="text-lg">Physical, mental, and community health</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, margin: '-100px' }}
        className="py-20 px-6 bg-card/50 border-y border-border"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Three Simple Steps</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get started with Linkage2Care in minutes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { num: '1', title: 'Find Care', desc: 'Search for clinics and healthcare providers near you' },
              { num: '2', title: 'Book Confidentially', desc: 'Schedule your appointment with complete privacy' },
              { num: '3', title: 'Get Support', desc: 'Access resources and connect with your care team' },
            ].map((step, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="relative text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">
                  {step.num}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 -right-6 lg:-right-8 w-12 h-12">
                    <ArrowRight className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Elder Support Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, margin: '-100px' }}
        className="py-20 px-6 bg-card/50 border-y border-border"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Supporting Older Adults Living with HIV</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We recognize the unique needs of people aging with HIV and provide specialized support for long-term health management.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/30 rounded-2xl p-8 lg:p-12 space-y-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold">For Aging with Dignity</h3>
                  <ul className="space-y-3">
                    {['Geriatric-aware healthcare', 'Medication management', 'Chronic disease coordination', 'Quality of life support'].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold">Our Commitment</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Linkage2Care is built with the understanding that aging with HIV brings specific care needs. We connect you with providers trained in geriatric care, help you manage multiple medications safely, and ensure you receive compassionate, informed treatment.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/wellness.jpg"
                alt="Healthy lifestyle and wellness for people living with HIV"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Waitlist Section */}
      <motion.section
        id="waitlist"
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, margin: '-100px' }}
        className="py-20 px-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-y border-border"
      >
        <div className="max-w-2xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Join Our Early Access Waitlist</h2>
            <p className="text-muted-foreground text-lg">
              Be among the first to access Linkage2Care. Get early access and help shape the platform.
            </p>
          </motion.div>

          <motion.form
            variants={itemVariants}
            onSubmit={handleWaitlistSubmit}
            className="space-y-6"
          >
            <div>
              <Label htmlFor="email" className="text-base font-semibold mb-2 block">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                required
                className="h-12 bg-background border-border"
              />
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="clinic"
                checked={isClinicPartner}
                onCheckedChange={(checked) => setIsClinicPartner(checked as boolean)}
              />
              <Label htmlFor="clinic" className="text-sm font-medium cursor-pointer">
                I am a clinic or healthcare partner
              </Label>
            </div>

            <motion.div variants={itemVariants} className="p-4 bg-background/80 border border-border rounded-lg">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  Your privacy is our priority. We will never share your information. Your data is encrypted and secure.
                </p>
              </div>
            </motion.div>

            <Button
              type="submit"
              disabled={loading || !waitlistEmail}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              {loading ? 'Processing...' : submitted ? 'Thank you for joining!' : 'Get Early Access'}
            </Button>
          </motion.form>
        </div>
      </motion.section>

      {/* Community Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, margin: '-100px' }}
        className="py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl mb-16">
            <Image
              src="/community.jpg"
              alt="Diverse community support network for people living with HIV"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-end justify-center pb-12">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-3">Join a Supportive Community</h2>
                <p className="text-lg">Connect, share, and grow together</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Trust Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, margin: '-100px' }}
        className="py-20 px-6 bg-card/50 border-t border-border"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Built with Confidentiality at the Core</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Trust is everything. We've built Linkage2Care with security, privacy, and your wellbeing as our foundation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Lock, title: 'End-to-End Encryption', desc: 'All your data is encrypted and protected' },
              { icon: ShieldCheck, title: 'HIPAA Compliant', desc: 'We follow international health privacy standards' },
              { icon: Globe, title: 'NGO Partnerships', desc: 'Built in collaboration with trusted health organizations' },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-8 rounded-xl bg-background border border-border text-center hover:border-primary/50 transition-colors"
              >
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/logo.png"
                  alt="Linkage2Care"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
                <span className="font-bold">Linkage2Care</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting People Living with HIV to care, confidentially.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Data Protection</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Linkage2Care. Empowering lives, one connection at a time.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
