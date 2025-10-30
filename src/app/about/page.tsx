import { FileArchive, Users, Code, Heart } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const team = [
    {
      name: 'John Doe',
      role: 'Founder & Developer',
      bio: 'Passionate about building tools that make file management easier for everyone.'
    },
    {
      name: 'Jane Smith',
      role: 'UI/UX Designer',
      bio: 'Creating beautiful and intuitive user experiences that just work.'
    },
    {
      name: 'Mike Johnson',
      role: 'Backend Engineer',
      bio: 'Ensuring everything runs smoothly behind the scenes.'
    },
  ];

  return (
    <div className="container py-12 space-y-16">
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About Red Pencil Box</h1>
        <p className="text-lg text-muted-foreground mb-8">
          We're on a mission to simplify file extraction and management for users worldwide. 
          Our web-based Red Pencil Box makes it easy to access your files anytime, anywhere, 
          without the need for additional software.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full">
            <Users className="h-5 w-5" />
            <span>User-First Approach</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full">
            <Code className="h-5 w-5" />
            <span>Modern Technology</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full">
            <Heart className="h-5 w-5" />
            <span>Built with ❤️</span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center p-6 rounded-lg border bg-card">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-primary mb-3">{member.role}</p>
              <p className="text-muted-foreground">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="text-center max-w-3xl mx-auto py-12 border-t">
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="text-muted-foreground mb-8">
          We believe that file management should be simple, secure, and accessible to everyone. 
          Our goal is to provide the best online extraction experience without compromising on 
          privacy or performance.
        </p>
        <Link 
          href="/contact" 
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
        >
          Get In Touch
        </Link>
      </section>
    </div>
  );
}
