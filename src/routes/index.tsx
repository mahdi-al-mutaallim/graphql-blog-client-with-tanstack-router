import { Button } from '@/components/ui/button'
import { createFileRoute, Link } from '@tanstack/react-router'

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col gap-6 items-center justify-center">
      <h1 className="text-4xl font-bold">Welcome to the Home Page</h1>
      <p className="mt-4 text-lg">This is the main landing page of our application.</p>
      <div className="mt-8 flex gap-4 ">
      <Button asChild>
          <Link to="/signin">
          Sign in
        </Link>
      </Button>
      <Button asChild>
        <Link to="/signup">
          Sign up
        </Link>
      </Button>
    </div>
  </div>
  )
}

export const Route = createFileRoute('/')({ component: Index })

export default Index
