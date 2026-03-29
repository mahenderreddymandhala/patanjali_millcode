<template>
  <q-page class="settings-page">
    <!-- Navigation Header -->
    <div class="settings-header">
      <q-btn 
        flat 
        round 
        dense 
        icon="home" 
        color="white"
        @click="$router.push('Dashboard')" 
      />
      <h4 class="text-h4 text-center text-white q-mx-auto">
        {{ dialog2 ? 'Update Password' : 'Account Settings' }}
      </h4>
      <q-btn 
        flat 
        round 
        dense 
        icon="arrow_back" 
        color="white"
        v-if="dialog2" 
        @click="dialog2 = false; dialog1 = true" 
      />
    </div>

    <!-- Main Content -->
    <div class="settings-content">
      <!-- Settings Menu -->
      <div v-show="dialog1" class="settings-menu">
        <q-card class="setting-card" @click="onClickUser">
          <div class="setting-item">
            <q-icon name="person" size="md" color="primary" />
            <div class="setting-details">
              <div class="text-subtitle1 text-weight-bold">User Profile</div>
              <div class="text-caption text-grey-7">View your personal information</div>
            </div>
            <q-icon name="chevron_right" color="grey" />
          </div>
        </q-card>

        <q-card class="setting-card q-mt-md" @click="onClickReset">
          <div class="setting-item">
            <q-icon name="lock" size="md" color="primary" />
            <div class="setting-details">
              <div class="text-subtitle1 text-weight-bold">Password</div>
              <div class="text-caption text-grey-7">Change your account password</div>
            </div>
            <q-icon name="chevron_right" color="grey" />
          </div>
        </q-card>
      </div>

      <!-- Password Update Form -->
      <div v-show="dialog2" class="password-form">
        <q-form ref="resetFormPage" class="q-gutter-md">
          <q-input
            :type="isNewPasswordVisible ? 'text' : 'password'"
            outlined
            v-model="resetForm.newPassword"
            label="New Password"
            color="primary"
            :rules="[(val) => (val && val.length > 0) || 'New password is required']"

          >
            <template v-slot:prepend>
              <q-icon name="lock" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="isNewPasswordVisible ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isNewPasswordVisible = !isNewPasswordVisible"
              />
            </template>
          </q-input>

          <q-input
            :type="isConfirmPasswordVisible ? 'text' : 'password'"
            outlined
            v-model="resetForm.confirmPassword"
            label="Confirm Password"
            color="primary"
            :rules="[
    val => !!val || 'Confirm password is required',
    
    val => val === resetForm.newPassword || 'Passwords do not match'
  ]"
  lazy-rules
          >
            <template v-slot:prepend>
              <q-icon name="lock" />
            </template>
            <template v-slot:append>
              <q-icon
                :name="isConfirmPasswordVisible ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="isConfirmPasswordVisible = !isConfirmPasswordVisible"
              />
            </template>
          </q-input>

          <q-btn
            label="Update Password"
            color="primary"
            class="q-mt-lg full-width"
            size="lg"
            @click="onResetPassword"
            :loading="loading"
          />
        </q-form>
      </div>
    </div>
  </q-page>
</template>

<script>
import { mapActions } from "vuex";
import { Notify } from "quasar";

export default {
  name: "Settings",
  data() {
    return {
      dialog1: true,
      dialog2: false,
      loading: false,
      resetForm: {
        newPassword: "",
        confirmPassword: "",
      },
      isNewPasswordVisible: false,
      isConfirmPasswordVisible: false,
      
    };
  },
  methods: {
    ...mapActions("reports", ["updateUserPassword"]),

    onClickReset() {
      this.dialog2 = true;
      this.dialog1 = false;
    },

    onClickUser() {
      this.$router.push("/profileDetails");
    },

    async onResetPassword() {
  try {
    this.loading = true;
    const validation = await this.$refs.resetFormPage.validate();
    
    if (!validation) {
      throw new Error('Please fill the form properly');
    }

    if (this.resetForm.newPassword !== this.resetForm.confirmPassword) {
      throw new Error('Passwords do not match');
    }

    const user = JSON.parse(localStorage.getItem("userDetails"));
    

    this.$q.dialog({
      title: "Confirm",
      message: "Do you want to update your password?",
      cancel: true,
      persistent: true,
    }).onOk(async () => {
      try {
        // First update local password
        const updateDetails={ ...user, ...this.resetForm };
        
        // Then call the API to update password on server
        const response = await fetch(
          `http://localhost/pflipalmdev/web-services/MillOperations/updatePassword.php`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updateDetails),

          }
        );

        const result = await response.json();
console.log("result",result.IsDataUploaded)
        if (result.IsDataUploaded) {
          Notify.create({
            message: "Password updated successfully!",
            color: "positive",
            position: "top",
            timeout: 2000
          });

          this.resetForm.newPassword = "";
          this.resetForm.confirmPassword = "";
          this.dialog2 = false;
          this.dialog1 = true;
        } else {
          throw new Error(result.message || 'Failed to update password on server');
        }
      } catch (error) {
        Notify.create({
          message: error.message,
          color: "negative",
          position: "top",
          timeout: 2000
        });
      } finally {
        this.loading = false;
      }
    }).onCancel(() => {
      this.loading = false;
    });

  } catch (error) {
    Notify.create({
      message: error.message,
      color: "negative",
      position: "top",
      timeout: 2000
    });
    this.loading = false;
  }
}
  },
};
</script>

<style scoped>
.settings-page {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

.settings-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.settings-content {
  max-width: 500px;
  margin: 24px auto;
  padding: 0 16px;
}

.setting-card {
  border-radius: 12px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.setting-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 16px;
}

.setting-details {
  flex: 1;
  margin-left: 16px;
}

.password-form {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.q-field--outlined .q-field__control {
  border-radius: 8px;
}
</style>