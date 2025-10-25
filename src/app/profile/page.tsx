'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth-provider';
import ProfileForm from '@/components/profile-form';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    // You can add a loading spinner here
    return (
        <div className="flex items-center justify-center h-screen">
            <p>Loading...</p>
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 md:py-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">My Profile</h1>
        <p className="text-muted-foreground mt-2">View and update your personal details.</p>
      </header>
      <ProfileForm user={user} />
    </div>
  );
}
