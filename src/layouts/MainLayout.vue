<template>
  <q-layout view="lHh Lpr lFf">
    <q-header>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />
        <q-toolbar-title class="text-bold"> Mill operations </q-toolbar-title>
        <q-toolbar-title class="text-right text-bold"
          >{{ userDetails.plant_name }}
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      :width="280"
      :breakpoint="600"
      class="no-scroll"
      
    >
      <q-scroll-area
      
        style="
          height:calc(100vh - 170px);
          margin-top: 170px;
          border-right: 1px solid #ddd;
          overflow-x: hidden;
        "
      >
        <!-- Manager Menu -->
        <q-list v-show="this.userDetails.user_role === 'manager'">
          <q-item
            v-for="(item, index) in managerMenuItems"
            :key="index"
            clickable
            v-ripple
            :to="item.to"
            @click="CloseDrawer"
            class="custom-q-item text-weight-bold"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" color="accent text-bold" />
            </q-item-section>
            <q-item-section>{{ item.title }}</q-item-section>
          </q-item>
          <q-item clickable v-ripple             class="custom-q-item"
      >
            <q-item-section avatar>
              <q-icon name="logout" color="red" class="text-bold" />
            </q-item-section>
            <q-item-section @click="OnLogout"> Logout </q-item-section>
          </q-item>  
        </q-list>

        <!-- Sterilisation User Menu -->
        <q-list v-show="this.userDetails.user_role === 'sterlisation_user'">
          <q-item
            v-for="(item, index) in sterilisationUserMenuItems"
            :key="index"
            clickable
            v-ripple
            :to="item.to"
            @click="CloseDrawer"
            class="custom-q-item"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" color="primary" />
            </q-item-section>
            <q-item-section>{{ item.title }}</q-item-section>
          </q-item>

          <q-item clickable v-ripple             class="custom-q-item"
      >
            <q-item-section avatar>
              <q-icon name="logout" color="red" class="text-bold" />
            </q-item-section>
            <q-item-section @click="OnLogout"> Logout </q-item-section>
          </q-item>  
        </q-list>

        <!-- Boiler User Menu -->
        <q-list v-show="this.userDetails.user_role === 'boiler_user'">
          <q-item
            v-for="(item, index) in boilerUserMenuItems"
            :key="index"
            clickable
            v-ripple
            :to="item.to"
            @click="CloseDrawer"
            class="custom-q-item"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" color="primary" />
            </q-item-section>
            <q-item-section>{{ item.title }}</q-item-section>
          </q-item>

          <q-item clickable v-ripple             class="custom-q-item"
      >
            <q-item-section avatar>
              <q-icon name="logout" color="red" class="text-bold" />
            </q-item-section>
            <q-item-section @click="OnLogout"> Logout </q-item-section>
          </q-item>  
        </q-list>

        <!-- Turbine User Menu -->
        <q-list v-show="this.userDetails.user_role === 'turbine_user'">
          <q-item
            v-for="(item, index) in turbineUserMenuItems"
            :key="index"
            clickable
            v-ripple
            :to="item.to"
            @click="CloseDrawer"
            class="custom-q-item"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" color="primary" />
            </q-item-section>
            <q-item-section>{{ item.title }}</q-item-section>
          </q-item>
          <q-item clickable v-ripple             class="custom-q-item"
      >
            <q-item-section avatar>
              <q-icon name="logout" color="red" class="text-bold" />
            </q-item-section>
            <q-item-section @click="OnLogout"> Logout </q-item-section>
          </q-item>  
        </q-list>

        <!-- Shift User Menu -->
        <q-list v-show="this.userDetails.user_role === 'shift_user'">
          <q-item
            v-for="(item, index) in shiftUserMenuItems"
            :key="index"
            clickable
            v-ripple
            :to="item.to"
            @click="CloseDrawer"
            class="custom-q-item"
          >
            <q-item-section avatar>
              <q-icon :name="item.icon" color="primary" />
            </q-item-section>
            <q-item-section>{{ item.title }}</q-item-section>
          </q-item>

          <q-item clickable v-ripple             class="custom-q-item"
      >
            <q-item-section avatar>
              <q-icon name="logout" color="red" class="text-bold" />
            </q-item-section>
            <q-item-section @click="OnLogout"> Logout </q-item-section>
          </q-item>  
        </q-list>
      </q-scroll-area>
      <div class="absolute-top bg-transparent" style="margin-top: 8px">
        <q-img src="../assets/images/logo.png" style="width:70%"></q-img>
        <q-item>
          <q-item-section>
            <span >
              Login AS :  <span class="text-bold text-red" style="font-size: 18px">Sedots Admin</span></span
            >
          </q-item-section>
        </q-item>

        <hr />
      </div>

   
    </q-drawer>

    <q-page-container>
      <keep-alive>
        <router-view />
      </keep-alive>
    </q-page-container>
  </q-layout>
</template>

<script>
import { mapActions } from "vuex";
import Cookies from "js-cookie";

export default {
  name: "MainLayout",
  data() {
    return {
      leftDrawerOpen: false,
      managerMenuItems: [
        { title: "Dashboard", to: "/Dashboard", icon: "dashboard" },
        { title: "Sterilisation Station Log", to: "SterilisationStationLog", icon: "biotech" },
        { title: "Turbine Log", to: "TurbineLog", icon: "bolt" },
        { title: "Boiler Log", to: "BoilerLog", icon: "whatshot" },
        { title: "Shift Report", to: "ShiftReport", icon: "schedule" },
        { title: "Clarification Log", to: "ClarificationLog", icon: "filter_alt" },
        { title: "Press Station Log", to: "PressStationLog", icon: "compress" },
        { title: "Thermic Fluid Heater Log", to: "ThermicFluidHeaterLog", icon: "local_fire_department" },
        { title: "Sludge Dryer Log", to: "SludgeDryerLog", icon: "dry_cleaning" },
        { title: "Kernel Station Log", to: "KernelStationLog", icon: "grass" },
        { title: "Daily Log Sheet For RO Plant Log", to: "DailyLogSheetForROPlantLog", icon: "water_drop" },
        { title: "UF AND RO Log", to: "UFandROLog", icon: "waves" },
        { title: "Expeller Section Log", to: "ExpellerSectionLog", icon: "oil_barrel" },
        { title: "Log Sheet Of 3MW Turbo", to: "LogSheetOfThreeMWTurbo", icon: "electric_bolt" },
        { title: "Unit One Daily Readings", to: "UnitOneDailyReadings", icon: "speed" },
        { title: "Unit Two Daily Readings", to: "UnitTwoDailyReadings", icon: "speed" },
        { title: "EFB Section Log", to: "EFBSectionLog", icon: "recycling" },
        { title: "FFB Grading Report", to: "FFBGradingReport", icon: "assignment" },
        { title: "Boiler Station Log", to: "BoilerStationLog", icon: "heat_pump" },
        { title: "Daily Process Control Report", to: "DailyProcessControlReport", icon: "monitor" },
        { title: "Analysis Result From Kernel Recovery Log", to: "AnalysisResultFromKernalRecPlant", icon: "science" },
        { title: "4 Effect Plate Evaporator Log", to: "FourEffectPlateEvaporatorLogSheet", icon: "eco" },
        { title: "ETP Processing Log", to: "EtpProcessingLogSheet", icon: "water" },
        { title: "View/Edit Entry Reports", to: "ViewReports", icon: "description" },
        { title: "Sync", to: "Sync", icon: "sync" },
        // { title: "About App", to: "About", icon: "info" },
        { title: "Settings", to: "Settings", icon: "settings" },
      ],
      sterilisationUserMenuItems: [
        { title: "Dashboard", to: "/Dashboard", icon: "dashboard" },
        { title: "Sterilisation Station Log", to: "SterilisationStationLog", icon: "biotech" },
        { title: "View Report", to: "ViewReportOfSterilisation", icon: "description" },
        { title: "Sync Sterilisation Log", to: "SyncSterilisationLog", icon: "sync" },
        { title: "About App", to: "About", icon: "info" },
        { title: "Settings", to: "Settings", icon: "settings" },
      ],
      boilerUserMenuItems: [
        { title: "Dashboard", to: "/Dashboard", icon: "dashboard" },
        { title: "Boiler Log", to: "BoilerLog", icon: "whatshot" },
        { title: "Boiler Log Report", to: "ViewReportOfBoiler", icon: "description" },
        { title: "Sync Boiler Log", to: "SyncBoilerLog", icon: "sync" },
        { title: "About App", to: "About", icon: "info" },
        { title: "Settings", to: "Settings", icon: "settings" },
      ],
      turbineUserMenuItems: [
        { title: "Dashboard", to: "/Dashboard", icon: "dashboard" },
        { title: "Turbine Log", to: "TurbineLog", icon: "bolt" },
        { title: "Turbine Log Report", to: "ViewReportOfTurbine", icon: "description" },
        { title: "Sync Turbine Log", to: "SyncTurbineLog", icon: "sync" },
        { title: "About App", to: "About", icon: "info" },
        { title: "Settings", to: "Settings", icon: "settings" },
      ],
      shiftUserMenuItems: [
        { title: "Dashboard", to: "/Dashboard", icon: "dashboard" },
        { title: "Shift Log", to: "ShiftReport", icon: "schedule" },
        { title: "Shift Log Report", to: "ViewReportOfShift", icon: "description" },
        { title: "Sync Shift Log", to: "SyncShiftLog", icon: "sync" },
        { title: "About App", to: "About", icon: "info" },
        { title: "Settings", to: "Settings", icon: "settings" },
      ],
    };
  },
  computed: {
    userDetails() {
      return JSON.parse(localStorage.getItem("userDetails")) || {};
    },
  },
  methods: {
    ...mapActions("milloperations", ["UpdateLoginState"]),
    async OnLogout() {
      let userData = localStorage.getItem("userDetails");
      const response = await fetch(
        `http://sedotsgroup.com/pflipalmdev/web-services/MillOperations/logout.php?user_name=${userData.user_name}&password=guest`,
        { method: "GET" }
      );
      const result = await response.json();

      if (result == "101") {
        if (Cookies.get("isUserLoggedIn") === "true") {
          Cookies.set("isUserLoggedIn", false);
        }
        this.$router.push("/login");
      } else {
        this.$q.notify({
          message: "Error while getting Logout",
          color: "negative",
          position: "top",
          timeout: 2000,
          actions: [{ label: "Dismiss", color: "white" }],
        });
      }
    },
    CloseDrawer() {
      this.leftDrawerOpen = !this.leftDrawerOpen;
    },
  },
};
</script>

<style scoped>



.q-list {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
}

.custom-q-item {
  transition: background-color 0.3s ease, transform 0.2s ease;
  border-radius: 8px;
  margin: 4px 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  white-space: normal; 
  word-break: break-word; 
  overflow: hidden; 
}

.custom-q-item:hover {
  background-color: #e0e0e0;
  transform: translateX(5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.custom-q-item.router-link-active {
  background-color: #1976d2;
  color: white;
}

.custom-q-item.router-link-active .q-icon {
  color: white;
}

.q-item__section--avatar {
  min-width: 24px;
  padding-right: 4px;
}

.q-item__section--main {
  padding-left: 4px;
}

.q-drawer {
  height: 100%;
  overflow: hidden;
}

.q-img {
  max-width: 100%;
  height: auto;
}
.q-scroll-area {
  overflow-x: hidden !important;
  height: 100%;  /* Ensure the scroll area fills the height of its parent */
  overflow-y: auto;  /* Allow vertical scrolling */
}

.q-drawer {
  height: 100%;
  overflow: hidden;
}

.q-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.q-page-container {
  height: 100%;
}

</style>