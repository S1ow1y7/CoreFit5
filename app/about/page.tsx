import { Heart, Target, Zap, Shield } from 'lucide-react'
import Image from 'next/image'
import { 
  FadeIn, 
  SlideInLeft, 
  SlideInRight, 
  ScaleIn, 
  StaggerContainer, 
  StaggerItem,
  HoverScale,
  Floating
} from '@/components/animations'

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/5 to-secondary pt-14 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
              About CoreFit
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4 sm:px-0">
              We are passionate about helping people achieve their fitness goals through innovative training methods, 
              expert guidance, and a supportive community environment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <SlideInLeft>
              <div className="text-center lg:text-left">
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 sm:mb-6">
                  Our Mission
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6">
                  At CoreFit, we believe that fitness is not just about physical transformation, 
                  but about building confidence, discipline, and a healthier lifestyle. Our mission 
                  is to empower individuals to reach their full potential through personalized training 
                  programs and unwavering support.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground">
                  We've been serving our community for over 10 years, helping thousands of people 
                  transform their lives and achieve goals they never thought possible.
                </p>

                {/* Stats moved under text (left column) - unified card */}
                <div className="mt-6 sm:mt-8">
                  <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-xl border border-border">
                    <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-6">
                      <StaggerItem>
                        <ScaleIn>
                          <div className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">10+</div>
                            <div className="text-sm sm:text-base text-card-foreground">Years Experience</div>
                          </div>
                        </ScaleIn>
                      </StaggerItem>
                      <StaggerItem>
                        <ScaleIn>
                          <div className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">5000+</div>
                            <div className="text-sm sm:text-base text-card-foreground">Happy Members</div>
                          </div>
                        </ScaleIn>
                      </StaggerItem>
                      <StaggerItem>
                        <ScaleIn>
                          <div className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">50+</div>
                            <div className="text-sm sm:text-base text-card-foreground">Expert Trainers</div>
                          </div>
                        </ScaleIn>
                      </StaggerItem>
                      <StaggerItem>
                        <ScaleIn>
                          <div className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">24/7</div>
                            <div className="text-sm sm:text-base text-card-foreground">Access</div>
                          </div>
                        </ScaleIn>
                      </StaggerItem>
                    </StaggerContainer>
                  </div>
                </div>
              </div>
            </SlideInLeft>
            
            <SlideInRight>
              <div className="relative">
                <div className="relative h-64 sm:h-80 md:h-96 lg:h-[32rem] rounded-3xl overflow-hidden shadow-xl border border-border">
                  <Image
                    src="/images/about.webp"
                    alt="Beautiful CoreFit trainer"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-card-foreground mb-3 sm:mb-4">
                Our Core Values
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
                These values guide everything we do and shape our community culture.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <StaggerItem>
              <div className="text-center p-5 sm:p-6 bg-background rounded-xl hover:shadow-lg transition-all duration-300 h-48 sm:h-56 flex flex-col justify-between">
                <div>
                  <div className="bg-primary/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-2">
                    Passion
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  We are passionate about fitness and helping others achieve their goals.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="text-center p-5 sm:p-6 bg-background rounded-xl hover:shadow-lg transition-all duration-300 h-48 sm:h-56 flex flex-col justify-between">
                <div>
                  <div className="bg-primary/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Target className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-2">
                    Excellence
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  We strive for excellence in everything we do, from training to service.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="text-center p-5 sm:p-6 bg-background rounded-xl hover:shadow-lg transition-all duration-300 h-48 sm:h-56 flex flex-col justify-between">
                <div>
                  <div className="bg-primary/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-2">
                    Innovation
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  We continuously innovate our programs and methods to deliver better results.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="text-center p-5 sm:p-6 bg-background rounded-xl hover:shadow-lg transition-all duration-300 h-48 sm:h-56 flex flex-col justify-between">
                <div>
                  <div className="bg-primary/10 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-card-foreground mb-2">
                    Integrity
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">
                  We maintain the highest standards of integrity and transparency.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Meet Our Team
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
                Our certified trainers and staff are here to support you every step of the way.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <StaggerItem>
              <HoverScale>
                <div className="text-center bg-card rounded-2xl p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4">
                    <Image
                      src="/images/John.webp"
                      alt="John Smith - Head Trainer"
                      width={128}
                      height={128}
                      className="rounded-full object-cover w-full h-full"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                    John Smith
                  </h3>
                  <p className="text-sm sm:text-base text-primary mb-2">Head Trainer</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Certified personal trainer with 15+ years of experience in strength training and nutrition.
                  </p>
                </div>
              </HoverScale>
            </StaggerItem>

            <StaggerItem>
              <HoverScale>
                <div className="text-center bg-card rounded-2xl p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4">
                    <Image
                      src="/images/Maria.webp"
                      alt="Maria Johnson - Yoga Instructor"
                      width={128}
                      height={128}
                      className="rounded-full object-cover w-full h-full"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                    Maria Johnson
                  </h3>
                  <p className="text-sm sm:text-base text-primary mb-2">Yoga Instructor</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Specialized in yoga, pilates, and mindfulness practices for holistic wellness.
                  </p>
                </div>
              </HoverScale>
            </StaggerItem>

            <StaggerItem>
              <HoverScale>
                <div className="text-center bg-card rounded-2xl p-6 sm:p-8 hover:shadow-xl transition-all duration-300">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4">
                    <Image
                      src="/images/David.webp"
                      alt="David Wilson - Cardio Specialist"
                      width={128}
                      height={128}
                      className="rounded-full object-cover w-full h-full"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                    David Wilson
                  </h3>
                  <p className="text-sm sm:text-base text-primary mb-2">Cardio Specialist</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Expert in cardiovascular training, HIIT, and endurance sports conditioning.
                  </p>
                </div>
              </HoverScale>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </main>
  )
}



