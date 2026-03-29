<template>
    <q-layout class=" q-ma-lg">
      <q-page-container>
        <q-page class="flex flex-center column " style="min-height: 80vh">
          <!-- Main Content -->
          <div class="contact-container text-center q-pa-md">
       
            <div class="text-h3 text-blue text-bold q-mb-md">
              Contact Patanjali IT Team
            </div>
         
            <div class="contact-info-border q-mt-lg">
              <div class="contact-info">
                <div class="text-h6 q-mb-sm">For password reset assistance:</div>
                <div class="text-subtitle1 q-mb-xs">
                  <q-icon name="email" color="blue" />
                  <a href="#" @click.prevent="sendEmail" class="text-primary">
                    abc@gmail.com
                  </a>
                </div>
                <div class="text-subtitle1 q-mb-xs">
                  <q-icon name="phone" color="blue" />
                  <a href="tel:+918790245476" class="text-primary">+91 987654321</a>
                </div>
                <div class="text-subtitle1">
                  <q-icon name="schedule" color="blue" /> Mon-Sat: 9:30AM - 6:30PM
                </div>
              </div>
            </div>
          </div>
  
          <div class="q-mt-xl">
            <q-btn 
              to="/login" 
              color="purple" 
              class="text-bold" 
              label="Back to Login Page"
              style="padding: 10px 24px; font-size: 16px; border-radius: 50px;"
              icon="arrow_back"
            />
          </div>
        </q-page>
      </q-page-container>
    </q-layout>
  </template>
  
  <script>
  export default {
    name: "ContactIT",
    data() {
      return {
        name: "forgetPassword"
      }
    },
    methods: {
      sendEmail() {
        const email = '##########@gmail.com';
        const subject = 'Password Reset Request';
        const body = 'Please assist me with resetting my password.';
        
        const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        if (!this.isMailClientAvailable()) {
          const gmailLink =`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)};
          window.open(gmailLink, '_blank')`;
          return;
        }
        
        window.location.href = mailtoLink;
      },
      isMailClientAvailable() {
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        return isMobile || navigator.userAgent.includes('Outlook') || navigator.userAgent.includes('Thunderbird');
      }
    }
  }
  </script>
  
  <style scoped>
  .contact-container {
    max-width: 600px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    padding: 30px;
  }
  
  .contact-info-border {
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    padding: 0; 
  }
 
  .contact-info {
    background: #f5f9ff;
    border-radius: 8px;
    padding: 20px;
    /* border-left: 4px solid #5c6bc0; */
  }
  
  .text-h3 {
    font-size: 2.5rem;
    line-height: 1.2;
  }
  
  .text-subtitle1 {
    font-size: 1.1rem;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  
  a.text-primary {
    cursor: pointer;
    text-decoration: none;
    transition: color 0.3s;
    margin-left: 4px;
    color: #1976d2 !important;
  }
  
  a.text-primary:hover {
    text-decoration: underline;
    color: #1565c0 !important;
  }
  
  @media (max-width: 600px) {
    .text-h3 {
      font-size: 1.8rem;
    }
    
    .contact-container {
      width: 90%;
      padding: 20px;
    }
  }
  </style>