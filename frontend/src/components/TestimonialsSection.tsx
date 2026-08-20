import { Star, Quote } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

interface Testimonial {
  text: string;
  name: string;
  location: string;
  stars: number;
}

interface TestimonialsSectionProps {
  data?: any;
}

export default function TestimonialsSection({ data }: TestimonialsSectionProps) {
  const fallbackTestimonials = [
    {
      text: "Faraz helped me find the perfect unit in Creek Palace. Very professional, transparent and always available.",
      name: "Adeel Khan",
      location: "Lahore, Pakistan",
      stars: 5,
    },
    {
      text: "Best experience compared to other agents. He knows the market inside out.",
      name: "Sarah Malik",
      location: "Karachi, Pakistan",
      stars: 5,
    },
    {
      text: "Closed my deal in 2 days! Highly recommended for anyone looking in Creek Harbour.",
      name: "Usman Tariq",
      location: "Islamabad, Pakistan",
      stars: 5,
    }
  ];

  const testimonialsList = data?.testimonials_list?.length > 0 ? data.testimonials_list : fallbackTestimonials;
  const tagline = data?.testimonials_tagline || "What Our Clients Say";
  const heading = data?.testimonials_heading || ""; // Keep it empty by default if they don't want a heading

  return (
    <section className="py-16 bg-[#F8F6F2] overflow-hidden">
      <div className="w-full px-[5%]">
        <FadeIn direction="up">
          <div className="text-center mb-10 space-y-2">
            <p className="text-[#BFA16A] font-bold text-[10px] uppercase tracking-widest">{tagline}</p>
            {heading && (
              <h2 className="text-3xl md:text-4xl font-bold text-[#171717]">{heading}</h2>
            )}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsList.map((testimonial: Testimonial, index: number) => (
            <FadeIn key={index} direction="up" delay={index * 0.1}>
              <div className="bg-white rounded-[6px] p-8 relative flex flex-col justify-between min-h-[220px] shadow-lg">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-[#ecd4a1] opacity-50">
                  <Quote size={40} fill="currentColor" stroke="none" className="rotate-180" />
                </div>

                <div>
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(Number(testimonial.stars) || 5)].map((_, i) => (
                      <Star key={i} size={14} fill="#BFA16A" stroke="none" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-[#333333] text-[13px] font-medium leading-relaxed mb-6 pr-8">
                    {testimonial.text}
                  </p>
                </div>

                {/* Author */}
                <div>
                  <p className="text-black font-bold text-[12px]">— {testimonial.name}</p>
                  <p className="text-gray-500 text-[11px] font-medium mt-0.5">{testimonial.location}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
