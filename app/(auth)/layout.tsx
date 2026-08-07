import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import AuthShell from '@/components/layout/AuthShell'

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()

  if (!session?.user) {
    redirect('/login')
  }

  return (
    <AuthShell
      user={{
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      }}
    >
      {children}
    </AuthShell>
  )
}