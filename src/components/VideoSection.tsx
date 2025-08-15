import React from 'react';
import videoFile from '@/assets/vid/this vid.mp4';

const VideoSection = () => {
  return (
    <section className="py-12 bg-gradient-to-b from-background to-muted/20">
      <div className="container-custom">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">
            Our Story
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch this video to learn more about Charis Impact Foundation and the incredible work we do.
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <video
              className="w-full h-auto max-h-96"
              controls
              preload="metadata"
              style={{ maxWidth: '100%', height: 'auto' }}
            >
              <source src={videoFile} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-sm text-muted-foreground">
              Learn about our mission, programs, and the impact we're making.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection; 