// src/app/login/page.tsx
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to LinkFolio</CardTitle>
          <p className="text-muted-foreground">
            Sign in to manage your links
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Google login commented out for now */}
          {/* <form action={async () => {
            "use server"
            await signIn("google")
          }}>
            <Button type="submit" className="w-full">
              Sign in with Google
            </Button>
          </form> */}
          
          <form action={async () => {
            "use server"
            await signIn("github")
          }}>
            <Button type="submit" className="w-full">
              Sign in with GitHub
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}