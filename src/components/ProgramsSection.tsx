import { BookOpen, Utensils, Heart, Users } from 'lucide-react';

const ProgramsSection = () => {
  const programs = [
    {
      icon: BookOpen,
      title: "Education",
      description: "Providing quality educational resources, tutoring, and school supplies to help children excel academically and unlock their potential.",
      color: "bg-primary"
    },
    {
      icon: Utensils,
      title: "Nutrition",
      description: "Ensuring children have access to nutritious meals and clean water, addressing food insecurity and promoting healthy development.",
      color: "bg-secondary"
    },
    {
      icon: Heart,
      title: "Health",
      description: "Delivering essential healthcare services, medical checkups, and health education to keep children healthy and thriving.",
      color: "bg-accent"
    },
    {
      icon: Users,
      title: "Mentorship",
      description: "Connecting children with caring mentors who provide guidance, support, and inspiration for personal and academic growth.",
      color: "bg-brand-charcoal"
    }
  ];

  return (
    <section id="programs" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Our Programs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive programs designed to address the core needs of children 
            and create lasting positive impact in their lives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="program-card group">
              <div className={`w-16 h-16 ${program.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300`}>
                <program.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {program.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-hero">
            Learn More About Our Programs
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;