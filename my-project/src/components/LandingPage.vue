<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
    <!-- Header -->
    <Header>
      <template #actions>
        <Button variant="outline" size="sm" @click="handleLogin">
          Sign In
        </Button>
      </template>
    </Header>

    <!-- Hero Section -->
    <HeroSection
      title="Coding Gita"
      subtitle="Smart, simple, and reliable attendance for modern classrooms."
      cta-text="Login"
      @cta-click="handleLogin"
    >
      <template #features>
        <FeatureCard
          icon="👥"
          title="Role-based dashboards"
          description="Admin, Mentor, and Student experiences tailored to their needs."
        />
        <FeatureCard
          icon="🔒"
          title="Fast and secure access"
          description="Encrypted sessions and streamlined navigation."
        />
      </template>
    </HeroSection>

    <!-- Additional Features Section -->
    <section id="features" class="bg-gray-800 py-16 px-4">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-4xl font-bold text-white text-center mb-12">
          Why Choose Coding Gita?
        </h2>
        <div class="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon="⚡"
            title="Lightning Fast"
            description="Optimized performance for real-time attendance tracking and instant notifications."
          />
          <FeatureCard
            icon="📊"
            title="Analytics"
            description="Comprehensive reports and insights into attendance patterns and trends."
          />
          <FeatureCard
            icon="🔧"
            title="Easy Integration"
            description="Seamlessly integrate with your existing educational systems."
          />
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 border-t border-gray-800 py-8 px-4">
      <div class="max-w-6xl mx-auto text-center text-gray-400">
        <p>&copy; 2024 Coding Gita. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Header from './Header.vue'
import HeroSection from './HeroSection.vue'
import FeatureCard from './FeatureCard.vue'
import Button from './Button.vue'

const handleLogin = () => {
  console.log('Login clicked')
  // Add navigation to login page here
  // router.push('/login')
}
</script>
