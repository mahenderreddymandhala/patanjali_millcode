<template>
  <q-page class="profile-page">
    <div class="profile-header">
      <q-btn 
        flat 
        round 
        dense 
        icon="arrow_back" 
        color="white"
        @click="$router.go(-1)" 
      />
      <h4 class="text-h4 text-center text-white q-mx-auto text-bold">PROFILE DETAILS</h4>
      <div style="width: 48px"></div> <!-- Spacer for alignment -->
    </div>
    <div class="container">
      <div class="userInfo">
       
        <div class="UserInfoItem">
          <span class="QItem">Employee Name</span>
          <span class="AItem">{{ userDetails.emp_name || 'N/A' }}</span>
        </div>
        <div class="UserInfoItem">
          <span class="QItem">Employee Code</span>
          <span class="AItem">{{ userDetails.emp_code || 'N/A' }}</span>
        </div>
        <div class="UserInfoItem">
          <span class="QItem">Username</span>
          <span class="AItem">{{ userDetails.user_name || 'N/A' }}</span>
        </div>
        <div class="UserInfoItem">
          <span class="QItem">App Type</span>
          <span class="AItem">{{ userDetails.app_type|| 'N/A' }}</span>
        </div>
        <div class="UserInfoItem">
          <span class="QItem">State Name </span>
          <span class="AItem">{{ userDetails.state_name|| 'N/A' }}</span>
        </div>
        <div class="UserInfoItem">
          <span class="QItem">State Code</span>
          <span class="AItem">{{ userDetails.state_code|| 'N/A' }}</span>
        </div>
        <div class="UserInfoItem">
          <span class="QItem"> Plant Name</span>
          <span class="AItem">{{ userDetails.plant_name|| 'N/A' }}</span>
        </div>
        <div class="UserInfoItem">
          <span class="QItem">Plant Code</span>
          <span class="AItem">{{ userDetails.plant_code || 'N/A' }}</span>
        </div>

      </div>
    </div>
  </q-page>
</template>

<script>
import { mapState } from "vuex";

export default {
  name: "AboutApp",
  data() {
    return {
      userDetails: {},
    };
  },
  computed: {
    ...mapState("milloperations", [
      "IsLoggedIn",
      "emp_code",
      "emp_name",
      "user_name",
      "app_type",
      "state_name",
      "state_code",
      "plant_code",
      "plant_name",
      "cluster_code",
      "cluster_name",
    ]),
  },
  mounted() {
    const storedDetails = localStorage.getItem('userDetails');
    if (storedDetails) {
      this.userDetails = JSON.parse(storedDetails);
    }
  },
};
</script>

<style scoped>
.profile-page {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}
.profile-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
.container {
  width: 90%; 
  max-width: 800px; 
  margin: 0 auto;
  padding: 0 20px; 

}

.userInfo {
  background-color: white; 
  border-radius: 12px; 
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1); 
  padding: 20px;
  margin-top: 20px;
}

.UserInfoHeader {
  font-size: 24px; 
  font-weight: 700;
  text-align: center;
  background-color: #4CAF50;
  color: white;
  padding: 15px;
  border-radius: 8px; 
  margin-bottom: 20px; 
}

.UserInfoItem {
  display: flex;
  justify-content: space-between;
  background-color: #ffffff; 
  padding: 16px 24px; 
  border-radius: 8px;
  margin-top: 12px;
  font-size: 18px; 
  color: #333; 
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05); 
  flex-wrap: wrap; /* Allow wrapping */
}

.UserInfoItem:hover {
  background-color: #f0f0f0;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

.QItem {
  font-weight: 600;
  color: rgb(95, 89, 89); 
  width: 40%; 
  word-wrap: break-word; /* Prevent overflow */
}

.AItem {
  width: 55%; 
  text-align: right;
  font-weight: 500;
  color: rgb(13, 154, 13);
  padding-left: 20px;
  word-wrap: break-word; /* Prevent overflow */
}

@media (max-width: 768px) {
    
  
    .UserInfoItem {
      font-size: 16px; 
      padding:10px; 
    }
  
    .QItem, .AItem {
      width: 48%;
      
    }
  }
</style>