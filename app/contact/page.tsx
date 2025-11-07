'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import { InteractiveMap } from '@/components/InteractiveMap'
import { 
  FadeIn, 
  SlideInLeft, 
  SlideInRight, 
  StaggerContainer, 
  StaggerItem,
  HoverScale,
  Floating
} from '@/components/animations'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/5 to-secondary pt-14 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              Contact Us
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4 sm:px-0">
              Have questions? We're here to help! Get in touch with our team and we'll 
              get back to you as soon as possible.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <SlideInLeft>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">
                  Get Started Today
                </h2>
                <div className="relative">
                  {/* Decorative background elements */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 sm:w-24 sm:h-24 bg-primary/10 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-20 h-20 sm:w-32 sm:h-32 bg-accent/10 rounded-full blur-xl"></div>
                  
                  <form onSubmit={handleSubmit} className="relative bg-card/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-border shadow-2xl">
                    <div className="space-y-4 sm:space-y-6">
                      {/* Name and Email in one row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative group">
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-3 sm:px-4 sm:py-4 bg-background/50 border-2 border-border rounded-2xl focus:border-primary focus:bg-background transition-all duration-300 text-foreground placeholder-transparent peer text-sm sm:text-base"
                            placeholder="Your Name"
                          />
                          <label 
                            htmlFor="name" 
                            className="absolute left-3 sm:left-4 -top-2 bg-background px-2 text-xs sm:text-sm font-medium text-primary transition-all duration-300 peer-placeholder-shown:text-muted-foreground peer-placeholder-shown:top-3 sm:peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs sm:peer-focus:text-sm"
                          >
                            Full Name *
                          </label>
                        </div>
                        
                        <div className="relative group">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-3 sm:px-4 sm:py-4 bg-background/50 border-2 border-border rounded-2xl focus:border-primary focus:bg-background transition-all duration-300 text-foreground placeholder-transparent peer text-sm sm:text-base"
                            placeholder="your@email.com"
                          />
                          <label 
                            htmlFor="email" 
                            className="absolute left-3 sm:left-4 -top-2 bg-background px-2 text-xs sm:text-sm font-medium text-primary transition-all duration-300 peer-placeholder-shown:text-muted-foreground peer-placeholder-shown:top-3 sm:peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs sm:peer-focus:text-sm"
                          >
                            Email Address *
                          </label>
                        </div>
                      </div>

                      {/* Message */}
                      <div className="relative group">
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={4}
                          className="w-full px-3 py-3 sm:px-4 sm:py-4 bg-background/50 border-2 border-border rounded-2xl focus:border-primary focus:bg-background transition-all duration-300 text-foreground placeholder-transparent peer resize-none text-sm sm:text-base"
                          placeholder="Tell us about your fitness goals..."
                        />
                        <label 
                          htmlFor="message" 
                          className="absolute left-3 sm:left-4 -top-2 bg-background px-2 text-xs sm:text-sm font-medium text-primary transition-all duration-300 peer-placeholder-shown:text-muted-foreground peer-placeholder-shown:top-3 sm:peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm sm:peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-primary peer-focus:text-xs sm:peer-focus:text-sm"
                        >
                          Your Message *
                        </label>
                      </div>

                      {/* Submit Button */}
                      <HoverScale>
                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground py-3 sm:py-4 px-6 sm:px-8 rounded-2xl font-semibold text-sm sm:text-base hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <Send className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
                          <span className="relative z-10">Start Your Journey</span>
                        </button>
                      </HoverScale>
                    </div>
                  </form>
                </div>

                {/* Contact Information - moved under form */}
                <div className="mt-8 sm:mt-12">
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">
                    Get in Touch
                  </h2>
                  
                  <div className="space-y-6 sm:space-y-8">
                    {/* Visit Our Gym */}
                    <StaggerContainer>
                      <StaggerItem>
                        <HoverScale>
                          <div className="group bg-gradient-to-br from-card to-card/80 rounded-2xl p-5 sm:p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-28 sm:h-32 flex flex-col justify-between">
                            <div className="flex items-start">
                              <div className="bg-gradient-to-br from-primary/20 to-primary/10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mr-4 sm:mr-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                              </div>
                              <div className="flex-1 flex flex-col justify-between">
                                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-1 sm:mb-2 group-hover:text-primary transition-colors duration-300">
                                  Visit Our Gym
                                </h3>
                                <div className="space-y-0.5">
                                  <p className="text-xs sm:text-sm text-foreground font-medium">123 Fitness Street</p>
                                  <p className="text-xs sm:text-sm text-muted-foreground">Toronto, ON</p>
                                  <p className="text-xs sm:text-sm text-muted-foreground">M5H 2N2</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </HoverScale>
                      </StaggerItem>

                      {/* Call Us */}
                      <StaggerItem>
                        <HoverScale>
                          <div className="group bg-gradient-to-br from-card to-card/80 rounded-2xl p-5 sm:p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-28 sm:h-32 flex flex-col justify-between">
                            <div className="flex items-start">
                              <div className="bg-gradient-to-br from-accent/20 to-accent/10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mr-4 sm:mr-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                              </div>
                              <div className="flex-1 flex flex-col justify-between">
                                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-1 sm:mb-2 group-hover:text-accent transition-colors duration-300">
                                  Call Us
                                </h3>
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"></div>
                                    <p className="text-xs sm:text-sm text-foreground font-medium">Main: (555) 123-4567</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accent rounded-full"></div>
                                    <p className="text-xs sm:text-sm text-muted-foreground">Support: (555) 123-4568</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </HoverScale>
                      </StaggerItem>

                      {/* Email Us */}
                      <StaggerItem>
                        <HoverScale>
                          <div className="group bg-gradient-to-br from-card to-card/80 rounded-2xl p-5 sm:p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-28 sm:h-32 flex flex-col justify-between">
                            <div className="flex items-start">
                              <div className="bg-gradient-to-br from-primary/20 to-accent/20 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mr-4 sm:mr-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                <Mail className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                              </div>
                              <div className="flex-1 flex flex-col justify-between">
                                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-1 sm:mb-2 group-hover:text-primary transition-colors duration-300">
                                  Email Us
                                </h3>
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"></div>
                                    <p className="text-xs sm:text-sm text-foreground font-medium">info@corefit.com</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accent rounded-full"></div>
                                    <p className="text-xs sm:text-sm text-muted-foreground">support@corefit.com</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </HoverScale>
                      </StaggerItem>

                      {/* Hours of Operation */}
                      <StaggerItem>
                        <HoverScale>
                          <div className="group bg-gradient-to-br from-card to-card/80 rounded-2xl p-5 sm:p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-36 sm:h-40 flex flex-col justify-between">
                            <div className="flex items-start">
                              <div className="bg-gradient-to-br from-accent/20 to-primary/20 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mr-4 sm:mr-5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                              </div>
                              <div className="flex-1 flex flex-col justify-between">
                                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-1 sm:mb-2 group-hover:text-accent transition-colors duration-300">
                                  Hours of Operation
                                </h3>
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full"></div>
                                    <p className="text-xs sm:text-sm text-foreground font-medium">Monday - Friday: 5:00 AM - 11:00 PM</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-accent rounded-full"></div>
                                    <p className="text-xs sm:text-sm text-muted-foreground">Saturday - Sunday: 6:00 AM - 10:00 PM</p>
                                  </div>
                                  <div className="mt-1 p-1 sm:p-1.5 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                                    <p className="text-xs text-primary font-semibold">
                                      ✨ 24/7 access for Premium & Elite members
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </HoverScale>
                      </StaggerItem>
                    </StaggerContainer>
                  </div>
                </div>
              </div>
            </SlideInLeft>

            {/* Interactive Map - moved to right side */}
            <SlideInRight>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Find Us on the Map
                </h2>
                <InteractiveMap />
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Quick answers to common questions about CoreFit.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                How quickly will I see results?
              </h3>
              <p className="text-muted-foreground">
                Most members start seeing improvements in energy and strength within 2-3 weeks. 
                Visible body changes typically occur within 4-6 weeks with consistent training.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Do I need to be in shape to join?
              </h3>
              <p className="text-muted-foreground">
                Not at all! CoreFit welcomes people of all fitness levels. Our trainers will 
                create a program that's right for your current fitness level and goals.
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                What should I bring to my first visit?
              </h3>
              <p className="text-muted-foreground">
                Just bring a water bottle, towel, and comfortable workout clothes. We provide 
                all equipment, lockers, and shower facilities. Don't forget your ID for check-in!
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}



