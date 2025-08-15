import { Heart, Target, Users } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-gradient-section">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            About Charis Impact Foundation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Dedicated to creating lasting change in children's lives through education, 
            nutrition, health, and mentorship programs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              At Charis Impact Foundation, we believe every child deserves access to the 
              fundamental resources needed to thrive. Our mission is to provide hope, 
              foster growth, and create opportunities for children in underserved communities.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Through comprehensive programs in education, nutrition, healthcare, and 
              mentorship, we work to break the cycle of poverty and empower the next 
              generation to reach their full potential.
            </p>
          </div>
          <div className="relative">
            <div className="bg-gradient-card rounded-3xl p-8 shadow-lg">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">10,000+</div>
                <p className="text-muted-foreground mb-4">Children Impacted</p>
                <div className="text-4xl font-bold gradient-text mb-2">50+</div>
                <p className="text-muted-foreground mb-4">Communities Served</p>
                <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                <p className="text-muted-foreground">Volunteers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center group">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Heart className="text-white" size={32} />
            </div>
            <h4 className="text-xl font-bold mb-3">Hope</h4>
            <p className="text-muted-foreground">
              We instill hope in children by providing them with the support and 
              resources they need to believe in their future.
            </p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Target className="text-white" size={32} />
            </div>
            <h4 className="text-xl font-bold mb-3">Growth</h4>
            <p className="text-muted-foreground">
              We foster growth through education, skill development, and 
              mentorship opportunities that build confidence and capability.
            </p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Users className="text-white" size={32} />
            </div>
            <h4 className="text-xl font-bold mb-3">Opportunity</h4>
            <p className="text-muted-foreground">
              We create opportunities by connecting children with resources, 
              education, and pathways to a brighter future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;