import { Filters } from './Filters';
import { fetchListings } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import Image from 'next/image';

import { Shield } from 'lucide-react';
import { cookies } from 'next/headers';

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  let listings: any[] = [];
  const resolvedParams = await searchParams;
  
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get('admin_mode')?.value === 'true';
  
  const normalizedParams: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(resolvedParams)) {
    if (typeof value === 'string') {
      normalizedParams[key] = value;
    } else if (Array.isArray(value) && value.length > 0) {
      normalizedParams[key] = value[0];
    }
  }

  try {
    const res = await fetchListings(normalizedParams, isAdmin);
    listings = res.data;
  } catch (err) {
    console.error(err);
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 px-4 py-8">
      {/* Eye-catching premium header */}
      <div className="container max-w-7xl mx-auto mb-10 mt-6 relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 shadow-xl">
        <div className="absolute inset-0 bg-white/10 [mask-image:linear-gradient(to_bottom,white,transparent)] z-0 mix-blend-overlay"></div>
        <div className="relative z-10 px-8 py-14 flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md pb-2 animate-fade-in-up">Discover Your Perfect Home</h1>
          <p className="text-blue-100 max-w-2xl text-lg mt-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Browse the most exclusive and beautiful properties around you.</p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4">
          <div className="sticky top-24 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-card-foreground shadow-sm p-6 transform transition-all duration-300 hover:shadow-md animate-fade-in-left">
            <h2 className="font-bold text-xl mb-6 text-indigo-600 dark:text-indigo-400">Refine Search</h2>
            <Filters />
          </div>
        </aside>

        <main className="w-full md:w-3/4">
          <div className="mb-6 flex justify-between items-center animate-fade-in">
            <h2 className="text-2xl font-bold tracking-tight">Available Properties</h2>
            <span className="text-sm font-medium px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded-full">{listings.length} results found</span>
          </div>

          {listings.length === 0 ? (
            <div className="text-center py-24 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm animate-fade-in">
              <p className="text-muted-foreground text-lg">No properties found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((prop, idx) => (
                <Link key={prop.id} href={`/listings/${prop.id}`}>
                  <Card className="group overflow-hidden rounded-2xl bg-white dark:bg-neutral-900 border-none shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up h-full flex flex-col" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="aspect-[4/3] w-full relative overflow-hidden flex items-center justify-center bg-neutral-200 dark:bg-neutral-800">
                      <Image 
                        src="/house_front.png" 
                        alt="Property placeholder" 
                        width={400} 
                        height={300} 
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute top-3 right-3 shadow-lg">
                        <Badge className={`${prop.status === 'Active' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-amber-500 hover:bg-amber-600'} border-none text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider`}>
                          {prop.status}
                        </Badge>
                      </div>
                      <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 text-white">
                        <p className="font-bold text-2xl drop-shadow-md">${prop.price.toLocaleString()}</p>
                      </div>
                    </div>
                    <CardHeader className="px-5 pt-5 pb-2">
                      <CardTitle className="line-clamp-1 text-lg font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{prop.title}</CardTitle>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium flex items-center mt-1">
                        <svg className="w-4 h-4 mr-1 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {prop.suburb}
                      </p>
                    </CardHeader>
                    <CardContent className="flex-1 px-5 pb-5 pt-0">
                      <div className="grid grid-cols-3 gap-2 mt-4 text-center divide-x divide-neutral-200 dark:divide-neutral-800 border-t border-neutral-100 dark:border-neutral-800 pt-3">
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-neutral-800 dark:text-neutral-200">{prop.beds}</span>
                          <span className="text-xs text-neutral-500 uppercase tracking-widest mt-1">Beds</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-neutral-800 dark:text-neutral-200">{prop.baths}</span>
                          <span className="text-xs text-neutral-500 uppercase tracking-widest mt-1">Baths</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="font-bold text-neutral-800 dark:text-neutral-200 truncate w-full px-1">{prop.propertyType}</span>
                          <span className="text-xs text-neutral-500 uppercase tracking-widest mt-1">Type</span>
                        </div>
                      </div>
                      
                      {prop.internalNotes && (
                        <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg">
                          <p className="text-xs font-bold text-amber-800 dark:text-amber-500 uppercase mb-1 flex items-center"><Shield className="w-3 h-3 mr-1"/> Internal Notes</p>
                          <p className="text-sm text-amber-700 dark:text-amber-400 line-clamp-2">{prop.internalNotes}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
