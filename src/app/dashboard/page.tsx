// src/app/dashboard/page.tsx
// This is a Server Component that runs on the server
// It can access the database directly and is protected by middleware

import { auth } from "@/lib/auth"  // Import auth function to get session
import { redirect } from "next/navigation"  // For redirecting users
import { db } from "@/lib/db"  // Database connection
import { Button } from "@/components/ui/button"  // UI components
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function DashboardPage() {
  // Get the current user session
  // This runs on the server, so it's secure
  const session = await auth()
  
  // If no session found, redirect to login
  // This is a backup check (middleware should handle this, but good to be safe)
  if (!session?.user) {
    redirect("/login")
  }
  
  // Fetch user data from database
  // Include the user's links in the query
  const user = await db.user.findUnique({
    where: { id: session.user.id },  // Find user by their ID
    include: { links: true },  // Also fetch their links
  })
  
  // If user doesn't have a username, redirect to setup
  // This ensures every user has a public username
  if (!user?.username) {
    redirect("/dashboard/setup")
  }
  
  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">
            Manage your links and customize your profile
          </p>
        </div>
        
        {/* Stats Cards - Show user statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Links Card */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Links</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{user.links.length}</div>
              <p className="text-xs text-muted-foreground">
                {user.links.length === 0 ? "No links yet" : "Links created"}
              </p>
            </CardContent>
          </Card>
          
          {/* Profile Views Card */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Profile Views</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Coming soon</p>
            </CardContent>
          </Card>
          
          {/* Public URL Card */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Public URL</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-mono">
                linkfolio.com/{user.username}
              </div>
              <p className="text-xs text-muted-foreground">Your public profile</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Links Section */}
        <Card>
          <CardHeader>
            <CardTitle>Your Links</CardTitle>
          </CardHeader>
          <CardContent>
            {user.links.length === 0 ? (
              // Empty state - when user has no links
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  You haven't added any links yet
                </p>
                <Button>Add Your First Link</Button>
              </div>
            ) : (
              // Show existing links
              <div className="space-y-4">
                {user.links.map((link) => (
                  <div key={link.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{link.title}</h3>
                      <p className="text-sm text-muted-foreground">{link.url}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="destructive" size="sm">Delete</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}