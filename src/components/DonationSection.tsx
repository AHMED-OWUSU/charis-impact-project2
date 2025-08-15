import { Heart, Users, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DonationSection = () => {
  const donationOptions = [
    {
      amount: "$25",
      impact: "Provides school supplies for 1 child",
      popular: false
    },
    {
      amount: "$50",
      impact: "Feeds 5 children nutritious meals for a week",
      popular: true
    },
    {
      amount: "$100",
      impact: "Sponsors health checkup for 10 children",
      popular: false
    },
    {
      amount: "$250",
      impact: "Supports a mentorship program for 1 month",
      popular: false
    }
  ];

  const volunteerOpportunities = [
    {
      title: "Education Support",
      description: "Help with tutoring and educational activities",
      commitment: "2-4 hours/week"
    },
    {
      title: "Event Coordination",
      description: "Assist with organizing fundraising events",
      commitment: "Flexible schedule"
    },
    {
      title: "Mentorship",
      description: "Guide and inspire young people",
      commitment: "1-2 hours/week"
    }
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Make a Difference Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your support directly impacts children's lives. Choose how you'd like 
            to contribute to our mission of hope, growth, and opportunity.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Donation Section */}
          <div className="program-card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                <Heart className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Make a Donation</h3>
            </div>

            <p className="text-muted-foreground mb-6">
              Every dollar makes a difference. Choose an amount that fits your budget 
              and see the immediate impact of your generosity.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {donationOptions.map((option, index) => (
                <div
                  key={index}
                  className={`relative border-2 rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    option.popular 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {option.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">{option.amount}</div>
                    <div className="text-sm text-muted-foreground">{option.impact}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Button className="w-full btn-hero">
                Donate Now
              </Button>
              <Button variant="outline" className="w-full">
                Set Up Monthly Giving
              </Button>
            </div>

            <div className="flex items-center justify-center mt-4 text-sm text-muted-foreground">
              <Shield size={16} className="mr-2" />
              Secure donation processing with 256-bit encryption
            </div>
          </div>

          {/* Volunteer Section */}
          <div className="program-card">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mr-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Become a Volunteer</h3>
            </div>

            <p className="text-muted-foreground mb-6">
              Share your time, skills, and passion to directly impact children's lives 
              in your community and beyond.
            </p>

            <div className="space-y-4 mb-6">
              {volunteerOpportunities.map((opportunity, index) => (
                <div key={index} className="border border-border rounded-xl p-4">
                  <h4 className="font-bold mb-2">{opportunity.title}</h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    {opportunity.description}
                  </p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock size={12} className="mr-1" />
                    {opportunity.commitment}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Button className="w-full" variant="secondary">
                Apply to Volunteer
              </Button>
              <Button variant="outline" className="w-full">
                Learn More About Volunteering
              </Button>
            </div>
          </div>
        </div>

        {/* Impact Counter */}
        <div className="mt-16 bg-gradient-card rounded-3xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-6">Your Impact This Year</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold gradient-text">$285,000</div>
              <div className="text-muted-foreground">Total Raised</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">1,250</div>
              <div className="text-muted-foreground">Children Helped</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">45</div>
              <div className="text-muted-foreground">Programs Funded</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text">92%</div>
              <div className="text-muted-foreground">Funds to Programs</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationSection;