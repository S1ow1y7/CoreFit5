import { Star, Quote } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  FadeIn, 
  StaggerContainer, 
  StaggerItem,
  HoverScale,
  SlideInLeft,
  SlideInRight
} from '@/components/animations'

export default function Reviews() {
  const reviews = [
    {
      name: 'Sarah Mitchell',
      rating: 5,
      text: 'CoreFit completely changed my life! I\'ve been going for 6 months and I\'ve never felt stronger or more confident. The trainers are amazing and the community is so supportive.',
      image: 'SM'
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: 'The 24/7 access is perfect for my schedule. I can work out whenever I want, and the equipment is always clean and well-maintained. Best gym I\'ve ever joined!',
      image: 'MC'
    },
    {
      name: 'Emily Rodriguez',
      rating: 5,
      text: 'I was intimidated by gyms before joining CoreFit. The staff made me feel welcome from day one, and now I actually look forward to my workouts. Highly recommend!',
      image: 'ER'
    },
    {
      name: 'David Thompson',
      rating: 5,
      text: 'At 65, I thought it was too late to get in shape. The trainers at CoreFit proved me wrong. I feel stronger and healthier than I have in years. Thank you!',
      image: 'DT'
    },
    {
      name: 'Lisa Park',
      rating: 5,
      text: 'The group classes are fantastic! Great energy and motivation. I\'ve made so many friends here while getting fit. The instructors really know their stuff.',
      image: 'LP'
    },
    {
      name: 'James Wilson',
      rating: 5,
      text: 'CoreFit has everything I need. The equipment is top-notch, the trainers are knowledgeable, and the atmosphere is motivating. Worth every penny!',
      image: 'JW'
    },
    {
    }
  ]

  const stats = [
    { number: '4.9', label: 'Average Rating', description: 'Based on 1,200+ reviews' },
    { number: '98%', label: 'Member Satisfaction', description: 'Would recommend to friends' },
    { number: '5,000+', label: 'Happy Members', description: 'And growing every day' },
    { number: '10+', label: 'Years Experience', description: 'Serving our community' }
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/5 to-accent/5 pt-14 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left side - Text content */}
            <SlideInLeft>
              <div className="text-center lg:text-left">
                <FadeIn>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
                    What Our Members Say
                  </h1>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 px-4 sm:px-0">
                    Don't just take our word for it. Hear from real members who have transformed 
                    their lives with CoreFit. Their success stories inspire us every day.
                  </p>
                </FadeIn>
              </div>
            </SlideInLeft>

            {/* Right side - Happy clients photo */}
            <SlideInRight>
              <div className="relative">
                <div className="relative h-64 sm:h-80 md:h-96 lg:h-[32rem] rounded-3xl overflow-hidden shadow-xl border border-border">
                  <Image
                    src="/images/happyclients.webp"
                    alt="Happy CoreFit members showing thumbs up"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                {/* Floating testimonial quote */}
                <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-card rounded-2xl p-4 sm:p-6 shadow-2xl border border-border max-w-xs">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-card-foreground italic">
                    "CoreFit changed my life completely!"
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">- Lisa Park</p>
                </div>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <StaggerItem key={index}>
                <div className="text-center bg-card rounded-xl p-5 sm:p-6 hover:shadow-lg transition-all duration-300 h-40 sm:h-48 flex flex-col justify-center">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-lg sm:text-xl font-semibold text-foreground mb-1">{stat.label}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.description}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 sm:py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-card-foreground mb-3 sm:mb-4">
                Member Reviews
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
                Real stories from real people who have achieved their fitness goals with CoreFit.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {reviews.slice(0, 6).map((review, index) => (
              <StaggerItem key={index}>
                <HoverScale>
                  <div className="bg-background rounded-xl p-5 sm:p-6 shadow-lg border border-border hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center mb-4">
                      <div className="bg-primary/10 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mr-3 sm:mr-4">
                        <span className="text-sm sm:text-lg font-bold text-primary">{review.image}</span>
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground">{review.name}</h3>
                      </div>
                    </div>

                    <div className="flex items-center mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    <div className="relative">
                      <Quote className="absolute -top-2 -left-2 w-6 h-6 sm:w-8 sm:h-8 text-primary/20" />
                      <p className="text-sm sm:text-base text-foreground italic pl-4 sm:pl-6">
                        "{review.text}"
                      </p>
                    </div>
                  </div>
                </HoverScale>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 sm:mb-6">
              Ready to Start Your Success Story?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-6 sm:mb-8">
              Join thousands of satisfied members who have achieved their fitness goals with CoreFit.
            </p>
            <HoverScale>
              <Link href="/contact" className="px-6 py-3 sm:px-8 sm:py-4 bg-background text-primary rounded-full font-semibold text-base sm:text-lg hover:bg-card transition-colors duration-300">
                Start Your Free Trial
              </Link>
            </HoverScale>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}



