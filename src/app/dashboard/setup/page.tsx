// src/app/dashboard/setup/page.tsx
// This page is shown when a user doesn't have a username set
// It's protected by middleware and requires authentication

import { auth } from "@/lib/auth"  // Import auth function
import { redirect } from "next/navigation"  // For redirects
import { db } from "@/lib/db"  // Database connection
import { Button } from "@/components/ui/button"  // UI components
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Server Action to set username
async function setUsername(formData: FormData) {
  "use server"  // This tells Next.js this runs on the server
  
  // Get current session
  const session = await auth()
  
  // Check if user is authenticated
  if (!session?.user?.id) {
    throw new Error("Unauthorized")
  }
  
  // Extract username from form data
  const username = formData.get("username") as string
  
  // Validate username
  if (!username) {
    throw new Error("Username is required")
  }
  
  // Validate username format (alphanumeric and hyphens only)
  const usernameRegex = /^[a-zA-Z0-9-]+$/
  if (!usernameRegex.test(username)) {
    throw new Error("Username can only contain letters, numbers, and hyphens")
  }
  
  // Check username length
  if (username.length < 3 || username.length > 20) {
    throw new Error("Username must be between 3 and 20 characters")
  }
  
  try {
    // Update user with username
    await db.user.update({
      where: { id: session.user.id },
      data: { username: username.toLowerCase() },  // Store as lowercase
    })
    
    // Redirect to dashboard after successful setup
    redirect("/dashboard")
  } catch (error) {
    // Handle database errors
    if (error.code === "P2002") {  // Prisma unique constraint error
      throw new Error("Username is already taken")
    }
    console.error("Error setting username:", error)
    throw new Error("Failed to set username")
  }
}

export default async function SetupPage() {
  // Get current session
  const session = await auth()
  
  // Redirect if not authenticated
  if (!session?.user) {
    redirect("/login")
  }
  
  // Get user data
  const user = await db.user.findUnique({
    where: { id: session.user.id },
  })
  
  // If user already has username, redirect to dashboard
  if (user?.username) {
    redirect("/dashboard")
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Set Your Username</CardTitle>
          <p className="text-muted-foreground">
            Choose a unique username for your public profile
          </p>
        </CardHeader>
        <CardContent>
          <form action={setUsername} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                placeholder="your-username"
                required
                minLength={3}
                maxLength={20}
                pattern="[a-zA-Z0-9-]+"
                title="Only letters, numbers, and hyphens allowed"
              />
              <p className="text-xs text-muted-foreground">
                Your profile will be available at: linkfolio.com/your-username
              </p>
            </div>
            
            <Button type="submit" className="w-full">
              Create Profile
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}