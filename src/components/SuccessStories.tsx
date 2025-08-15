import { Quote } from 'lucide-react';

const SuccessStories = () => {
  const stories = [
    {
      name: "Maria Rodriguez",
      age: 16,
      story: "Thanks to the mentorship program, I discovered my passion for coding. My mentor helped me apply for a computer science scholarship, and I'm now the first in my family to attend university.",
      achievement: "Full scholarship to university",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "James Thompson",
      age: 14,
      story: "The nutrition program at school changed everything for me. I can focus better in class now, and my grades improved from C's to A's. I want to become a doctor to help other kids like me.",
      achievement: "Honor roll student",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Aisha Patel",
      age: 17,
      story: "When I received school supplies through the back-to-school drive, I felt like someone believed in my education. Now I'm graduating as valedictorian and planning to study engineering.",
      achievement: "Class valedictorian",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
    }
  ];

  return (
    <section className="section-padding bg-gradient-section">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real stories from the children whose lives have been transformed 
            through your generous support and our programs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <div key={index} className="program-card text-center group">
              <div className="relative mb-6">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-primary/20 group-hover:border-primary/40 transition-all duration-300"
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Quote size={14} className="text-white" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-2">{story.name}</h3>
              <p className="text-accent font-medium mb-4">{story.achievement}</p>
              
              <blockquote className="text-muted-foreground italic leading-relaxed mb-4">
                "{story.story}"
              </blockquote>
              
              <div className="text-sm text-muted-foreground">
                Age: {story.age}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 p-8 bg-gradient-card rounded-3xl">
          <h3 className="text-2xl font-bold mb-4">Be Part of Their Story</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Your support creates these success stories. Every donation, every volunteer hour, 
            every act of kindness contributes to changing a child's life forever.
          </p>
          <button className="btn-hero">
            Start Making a Difference
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;