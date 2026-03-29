<template>
  <q-page class="flex flex-center gradient-background">
    <div class="text-center">
      <img
        alt="Patanjali Logo"
        src="~assets/images/logo.png"
        class="logo animate__animated animate__fadeIn"
      >
      <h1 class="text-h4 text-white q-mt-md">Welcome to Mill Operations</h1>
      <p class="text-subtitle1 text-white q-mt-sm">Your journey starts here.</p>
      <q-btn
        color="amber-4"
        text-color="dark"
        label="Get Started"
        class="q-mt-md"
        size="lg"
        @click="$router.push('/dashboard')"
      />
    </div>
  </q-page>
</template>

<script>
export default {
  name: 'PageIndex',
}
</script>

<style scoped>
.gradient-background {
  background: linear-gradient(135deg, #11998e, #38ef7d); /* Green gradient */
  min-height: 100vh;
  background-attachment: fixed;
}

.logo {
  width: 180px;
  height: auto;
  transition: all 0.3s ease;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2));
}

.logo:hover {
  transform: scale(1.05);
  filter: drop-shadow(0 6px 12px rgba(0,0,0,0.3));
}

.text-h4 {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  text-shadow: 0 2px 4px rgba(0,0,0,0.2);
  letter-spacing: 0.5px;
}

.text-subtitle1 {
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  letter-spacing: 0.3px;
  opacity: 0.9;
}

/* Button enhancements */
.q-btn {
  border-radius: 8px;
  padding: 10px 24px;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.q-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.15);
}

/* Animation for the welcome message */
.animate__fadeIn {
  animation-delay: 0.3s;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .logo {
    width: 140px;
  }
  
  .text-h4 {
    font-size: 1.5rem;
  }
  
  .text-subtitle1 {
    font-size: 1rem;
  }
}
</style>