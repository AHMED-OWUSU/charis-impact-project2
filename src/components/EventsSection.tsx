import { Calendar, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const EventsSection = () => {
  const events = [
    {
      title: "Back-to-School Drive",
      date: "September 15, 2024",
      time: "9:00 AM - 4:00 PM",
      location: "Community Center Downtown",
      description: "Help us collect school supplies and backpacks for children in need. Volunteers needed for sorting and distribution.",
      type: "Donation Drive",
      color: "bg-primary"
    },
    {
      title: "Annual Charity Gala",
      date: "October 20, 2024",
      time: "6:00 PM - 11:00 PM",
      location: "Grand Ballroom, City Hotel",
      description: "Join us for an elegant evening of dining, entertainment, and fundraising to support our programs.",
      type: "Fundraiser",
      color: "bg-secondary"
    },
    {
      title: "Holiday Gift Drive",
      date: "December 10, 2024",
      time: "10:00 AM - 6:00 PM",
      location: "Multiple Locations",
      description: "Bring joy to children during the holiday season. We're collecting toys, books, and warm clothing.",
      type: "Community Event",
      color: "bg-accent"
    },
    {
      title: "Youth Mentorship Fair",
      date: "January 18, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Local High School",
      description: "Connect with young people in our mentorship program. Opportunities for new mentors to get involved.",
      type: "Volunteer Event",
      color: "bg-brand-charcoal"
    }
  ];

  return (
    <section id="events" className="section-padding bg-gradient-section">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Upcoming Events
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join us at our upcoming events and be part of the positive change 
            we're creating in children's lives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div key={index} className="program-card">
              <div className="flex items-start justify-between mb-4">
                <div className={`px-3 py-1 ${event.color} text-white text-sm font-medium rounded-full`}>
                  {event.type}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{event.title}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-muted-foreground">
                  <Calendar size={16} className="mr-2" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Clock size={16} className="mr-2" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <MapPin size={16} className="mr-2" />
                  <span>{event.location}</span>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {event.description}
              </p>
              
              <div className="flex space-x-3">
                <Button className="flex-1">Join Event</Button>
                <Button variant="outline" className="flex-1">Learn More</Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="btn-hero">
            View All Events
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;