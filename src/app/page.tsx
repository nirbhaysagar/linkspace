// src/app/page.tsx
// This is the home page - the first thing users see
// It's a Server Component that can check authentication status

import { auth } from "@/lib/auth"  // Import auth function
import { Button } from "@/components/ui/button"  // UI components
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"  // Next.js Link component for navigation

export default async function Home() {
  // Get current session to check if user is logged in
  const session = await auth()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Welcome to{" "}
              <span className="text-blue-600">LinkFolio</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Create a beautiful, personalized link-in-bio page to share all your important links in one place.
            </p>
            
            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {session ? (
                // If user is logged in, show dashboard link
                <Link href="/dashboard">
                  <Button size="lg" className="w-full sm:w-auto">
                    Go to Dashboard
                  </Button>
                </Link>
              ) : (
                // If user is not logged in, show login link
                <Link href="/login">
                  <Button size="lg" className="w-full sm:w-auto">
                    Get Started
                  </Button>
                </Link>
              )}
            </div>
          </div>
          
          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Feature 1 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Easy Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Sign in with GitHub and create your personalized link page in minutes.
                </p>
              </CardContent>
            </Card>
            
            {/* Feature 2 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Customizable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Add your social media links, portfolio, and any other important URLs.
                </p>
              </CardContent>
            </Card>
            
            {/* Feature 3 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Share Anywhere</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Share your single link on social media, business cards, and more.
                </p>
              </CardContent>
            </Card>
          </div>
          
          {/* Example Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your LinkFolio Will Look Like This:
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 max-w-md mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="font-semibold text-gray-900">Your Name</h3>
                <p className="text-sm text-gray-600 mb-4">Your bio or description</p>
                <div className="space-y-2">
                  <div className="bg-blue-500 text-white py-2 px-4 rounded">GitHub</div>
                  <div className="bg-blue-400 text-white py-2 px-4 rounded">Portfolio</div>
                  <div className="bg-gray-600 text-white py-2 px-4 rounded">Contact</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
