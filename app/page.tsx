import { HeroGeometric } from '@/components/HeroGeometric'
import { 
  FadeIn, 
  SlideInLeft, 
  SlideInRight, 
  ScaleIn, 
  StaggerContainer, 
  StaggerItem,
  Floating,
  HoverScale,
  GradientText
} from '@/components/animations'
import { Dumbbell, Users, Award, Clock } from 'lucide-react'
import { RotatingImage } from '@/components/RotatingImage'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section with Enhanced Animations */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-14 sm:pt-16">
        <HeroGeometric />
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left side - Text content */}
            <div className="text-center lg:text-left">
            <FadeIn delay={0.2}>
              <div className="inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full bg-card/50 border border-border mb-6 sm:mb-8 backdrop-blur-sm">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-xs sm:text-sm text-muted-foreground tracking-wide font-medium">
                  Premium Fitness
                </span>
              </div>
            </FadeIn>

              <FadeIn delay={0.4}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 sm:mb-8 tracking-tight leading-tight">
                  <GradientText className="block mb-2 sm:mb-4 pb-1 sm:pb-2">
                    Transform Your Body
                  </GradientText>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary pb-1 sm:pb-2">
                    Achieve Your Goals
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.6}>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-4 sm:px-0">
                  Join thousands of people who have transformed their lives with our premium fitness programs and expert guidance.
                </p>
              </FadeIn>

              <FadeIn delay={0.8}>
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-6 justify-center lg:justify-start px-4 sm:px-0">
                  <HoverScale>
                    <Link href="/contact" className="w-full sm:w-auto px-8 py-3 sm:px-10 sm:py-4 bg-primary text-primary-foreground rounded-full font-semibold text-base sm:text-lg hover:bg-primary/90 transition-all duration-300 shadow-xl hover:shadow-2xl text-center mb-2 sm:mb-0">
                      Start Your Journey
                    </Link>
                  </HoverScale>
                  <HoverScale>
                    <Link href="/about" className="w-full sm:w-auto px-8 py-3 sm:px-10 sm:py-4 border-2 border-primary text-primary rounded-full font-semibold text-base sm:text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 backdrop-blur-sm text-center">
                      Learn More
                    </Link>
                  </HoverScale>
                </div>
              </FadeIn>
            </div>

            {/* Right side - Gym images */}
            <div className="relative mt-8 lg:mt-0">
              <FadeIn delay={0.4}>
                <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
                  {/* First gym image - top left */}
                  <div className="relative">
                    <RotatingImage
                      src="/images/index1.webp"
                      alt="Modern gym facility"
                      className="h-64 sm:h-80 md:h-96 lg:h-[28rem] w-full"
                      initialRotation={3}
                      priority
                    />
                  </div>
                  
                  {/* Second gym image - bottom right */}
                  <div className="relative mt-12 sm:mt-16 lg:mt-24">
                    <RotatingImage
                      src="/images/index2.webp"
                      alt="Fitness equipment"
                      className="h-64 sm:h-80 md:h-96 lg:h-[28rem] w-full"
                      initialRotation={-3}
                    />
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Popular Offer - embedded between content */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <FadeIn>
              <div className="text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Join Today. Start Strong.
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 max-w-prose mx-auto lg:mx-0">
                  No commitments. Cancel anytime. Unlock 24/7 access, premium equipment, and
                  expert coaching tailored to your goals. Get started in minutes.
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> Flexible membership options</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> Free first consultation</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> Community events and classes</li>
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="bg-background rounded-2xl p-6 sm:p-8 shadow-xl border border-border w-full max-w-lg mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">Monthly Plan</h3>
                  <div className="bg-primary text-primary-foreground px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs font-semibold">Most Popular</div>
                </div>
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-primary">$29</span>
                  <span className="text-muted-foreground mb-1">/month</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-8 text-sm sm:text-base">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> 24/7 Gym Access</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> Premium Equipment</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> Expert Trainers</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" /> Group Classes</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 sm:gap-3">
                  <HoverScale>
                    <Link href="/contact" className="w-full sm:flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-all text-center mb-2 sm:mb-0">
                      Get Started Now
                    </Link>
                  </HoverScale>
                  <HoverScale>
                    <Link href="/pricing" className="w-full sm:flex-1 px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all text-center">
                      View All Plans
                    </Link>
                  </HoverScale>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
                Why Choose CoreFit?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
                We provide everything you need to achieve your fitness goals with cutting-edge facilities and expert support.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <StaggerItem>
              <div className="bg-background rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-border h-56 sm:h-64 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <Dumbbell className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Premium Equipment</h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  State-of-the-art fitness equipment from leading brands for optimal results.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-background rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-border h-56 sm:h-64 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <Users className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Expert Trainers</h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Certified professionals dedicated to helping you reach your fitness goals.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-background rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-border h-56 sm:h-64 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Proven Results</h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Join thousands of members who have achieved their transformation goals.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-background rounded-2xl p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-border h-56 sm:h-64 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">24/7 Access</h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Work out on your schedule with round-the-clock access to our facilities.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StaggerItem>
              <ScaleIn>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">5000+</div>
                  <div className="text-lg text-muted-foreground">Happy Members</div>
                </div>
              </ScaleIn>
            </StaggerItem>
            
            <StaggerItem>
              <ScaleIn>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">50+</div>
                  <div className="text-lg text-muted-foreground">Expert Trainers</div>
                </div>
              </ScaleIn>
            </StaggerItem>
            
            <StaggerItem>
              <ScaleIn>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">10+</div>
                  <div className="text-lg text-muted-foreground">Years Experience</div>
                </div>
              </ScaleIn>
            </StaggerItem>
            
            <StaggerItem>
              <ScaleIn>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-lg text-muted-foreground">Access</div>
                </div>
              </ScaleIn>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-4 sm:mb-6">
              Ready to Start Your Transformation?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-8 sm:mb-12 max-w-2xl mx-auto px-4 sm:px-0">
              Join our community today and take the first step towards a healthier, stronger you.
            </p>
            <HoverScale>
              <Link href="/contact" className="px-8 py-3 sm:px-12 sm:py-4 bg-background text-primary rounded-full font-semibold text-base sm:text-lg hover:bg-card transition-all duration-300 shadow-xl">
                Get Started Today
              </Link>
            </HoverScale>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}