import { fetchListingById } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { notFound } from 'next/navigation';
import { ChevronLeft, MapPin, Bed, Bath, Home, Phone, Mail, User } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { Shield } from 'lucide-react';
import { cookies } from 'next/headers';

export default async function ListingDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const { id } = resolvedParams;
  let listing = null;
  
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get('admin_mode')?.value === 'true';

  try {
    listing = await fetchListingById(id, isAdmin);
  } catch (err) {
    console.error(err);
  }

  if (!listing) return notFound();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <Link href="/listings" className="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-8 animate-fade-in">
          <ChevronLeft className="mr-1 h-5 w-5" /> Back to Discover
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8 animate-fade-in-up">
            <div className="aspect-[16/9] w-full relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-neutral-200 dark:ring-neutral-800">
              <Image 
                src="/house_front.png" 
                alt={listing.title} 
                className="object-cover"
                fill
                priority
              />
              <div className="absolute top-4 left-4">
                <Badge className={`${listing.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'} text-white border-none py-1.5 px-4 text-sm tracking-widest uppercase font-bold shadow-md`}>
                  {listing.status}
                </Badge>
              </div>
            </div>

            <div className="bg-white dark:bg-neutral-900 p-8 rounded-3xl shadow-sm border border-neutral-100 dark:border-neutral-800 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
                <div>
                  <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-neutral-900 dark:text-white">{listing.title}</h1>
                  <p className="flex items-center text-lg text-neutral-500 dark:text-neutral-400 font-medium">
                    <MapPin className="mr-2 h-5 w-5 text-indigo-500" />
                    {listing.suburb}
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter">
                    ${listing.price.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 py-8 border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 rounded-2xl mb-8 -mx-4 px-4 sm:mx-0 sm:px-8">
                <div className="flex flex-col items-center justify-center p-2 text-center">
                  <Bed className="h-8 w-8 text-indigo-500 mb-2" />
                  <p className="font-bold text-2xl">{listing.beds}</p>
                  <p className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Bedrooms</p>
                </div>
                <div className="flex flex-col items-center justify-center p-2 text-center border-x border-neutral-200 dark:border-neutral-800">
                  <Bath className="h-8 w-8 text-indigo-500 mb-2" />
                  <p className="font-bold text-2xl">{listing.baths}</p>
                  <p className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Bathrooms</p>
                </div>
                <div className="flex flex-col items-center justify-center p-2 text-center">
                  <Home className="h-8 w-8 text-indigo-500 mb-2" />
                  <p className="font-bold text-2xl truncate w-full px-2">{listing.propertyType}</p>
                  <p className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Type</p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-white">About this property</h2>
                <div className="prose dark:prose-invert max-w-none text-neutral-600 dark:text-neutral-300 leading-relaxed text-lg">
                  <p className="whitespace-pre-line">{listing.description}</p>
                </div>
              </div>

              {listing.internalNotes && (
                <div className="mt-8 p-6 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-2xl animate-fade-in">
                  <h3 className="text-sm font-bold text-amber-800 dark:text-amber-500 uppercase flex items-center tracking-widest mb-3">
                    <Shield className="w-4 h-4 mr-2"/>
                    Admin Internal Notes
                  </h3>
                  <p className="text-amber-700 dark:text-amber-400 leading-relaxed font-medium">
                    {listing.internalNotes}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="animate-fade-in-left" style={{ animationDelay: '0.2s' }}>
            <Card className="sticky top-24 rounded-3xl overflow-hidden border-none shadow-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950 dark:to-slate-900 ring-1 ring-indigo-100 dark:ring-indigo-900">
              <CardHeader className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border-b border-indigo-100 dark:border-indigo-900 pb-6 pt-8">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <User className="h-6 w-6 text-indigo-500" />
                  Contact Your Agent
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8 relative z-10">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm uppercase tracking-widest text-neutral-500 dark:text-neutral-400 font-semibold mb-1">Name</p>
                    <p className="font-bold text-2xl text-neutral-900 dark:text-white">{listing.agent.name}</p>
                  </div>
                  
                  <div className="flex items-center p-4 bg-white dark:bg-neutral-900 rounded-xl shadow-sm ring-1 ring-neutral-100 dark:ring-neutral-800">
                    <Mail className="h-5 w-5 text-indigo-500 mr-4" />
                    <div>
                      <p className="text-xs text-neutral-500 font-semibold mb-0.5">Email Directly</p>
                      <p className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">{listing.agent.email}</p>
                    </div>
                  </div>
                  
                  {listing.agent.phone && (
                    <div className="flex items-center p-4 bg-white dark:bg-neutral-900 rounded-xl shadow-sm ring-1 ring-neutral-100 dark:ring-neutral-800">
                      <Phone className="h-5 w-5 text-indigo-500 mr-4" />
                      <div>
                        <p className="text-xs text-neutral-500 font-semibold mb-0.5">Call or Text</p>
                        <p className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">{listing.agent.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900 rounded-2xl h-14 text-lg font-bold transition-all duration-300 transform hover:-translate-y-1">
                  Enquire Now
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
