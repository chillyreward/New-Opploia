import React from "react";
import Image from "next/image";

interface ContactCardProps {
  name: string;
  role: string;
  phone: string;
  email: string;
  image?: string;
}

export function ContactCard({ name, role, phone, email, image }: ContactCardProps) {
  return (
    <div className="bg-white border border-neutral-100 p-8 flex flex-col md:flex-row items-center gap-8 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-oppolia-accent/5 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-110" />
      
      <div className="w-32 h-32 relative rounded-full overflow-hidden border-4 border-neutral-50 shrink-0">
        {image ? (
          <Image src={image} alt={name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-400 font-serif text-4xl">
            {name.charAt(0)}
          </div>
        )}
      </div>

      <div className="flex-grow text-center md:text-left relative z-10">
        <h3 className="text-2xl font-serif text-neutral-900 mb-1">{name}</h3>
        <p className="text-oppolia-accent uppercase tracking-widest text-xs font-medium mb-6">
          {role}
        </p>
        
        <div className="space-y-3">
          <a href={`tel:${phone.replace(/\s+/g, '')}`} className="flex items-center justify-center md:justify-start text-neutral-600 hover:text-oppolia-accent transition-colors">
            <span className="material-symbols-outlined mr-3 text-lg">call</span>
            <span className="font-light">{phone}</span>
          </a>
          <a href={`mailto:${email}`} className="flex items-center justify-center md:justify-start text-neutral-600 hover:text-oppolia-accent transition-colors">
            <span className="material-symbols-outlined mr-3 text-lg">mail</span>
            <span className="font-light">{email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
