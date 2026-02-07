

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, Calendar, PlusCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-indigo-600">Todo Dashboard</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            A modern, high-performance task management application to organize your life and boost productivity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg">
                View Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="lg" variant="outline" className="px-8 py-3 rounded-lg">
                Create Account
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Powerful Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CheckCircle className="h-10 w-10 text-green-500 mb-4" />
                <CardTitle>Task Management</CardTitle>
                <CardDescription>Easily create, update, and track your tasks</CardDescription>
              </CardHeader>
              <CardContent>
                Organize your tasks with categories, priorities, and due dates to stay on top of your responsibilities.
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <Calendar className="h-10 w-10 text-blue-500 mb-4" />
                <CardTitle>Due Dates</CardTitle>
                <CardDescription>Never miss a deadline with our calendar integration</CardDescription>
              </CardHeader>
              <CardContent>
                Set due dates for your tasks and receive timely reminders to ensure nothing slips through the cracks.
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <PlusCircle className="h-10 w-10 text-purple-500 mb-4" />
                <CardTitle>Productivity Boost</CardTitle>
                <CardDescription>Focus on what matters most</CardDescription>
              </CardHeader>
              <CardContent>
                Increase your productivity with intuitive task management tools designed to help you achieve your goals.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center bg-white rounded-xl shadow-md p-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to get organized?</h2>
          <p className="text-gray-600 mb-6">
            Join thousands of users who have transformed their productivity with our intuitive task management system.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg">
              Start Managing Tasks Today
            </Button>
          </Link>
        </section>
      </div>
    </main>
  );
}