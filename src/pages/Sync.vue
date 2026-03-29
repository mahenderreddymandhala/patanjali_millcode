<template>
  <q-page>
    <div class="q-pa-md">
      <div class="text-h4 text-center text-green text-bold">Sync Data View</div>

      <div class="q-mt-md">
        <table  flat style="width:100%" >
          <thead>
            <tr style="width:100%">
              <th
                class="text-left text-weight-bold text-white"
              >
                Report Type
              </th>
              <th
                class="text-center text-white text-bold"
              >
                Flush Records Count
              </th>
              <th
                class="text-center text-white text-bold"
              >
                Sync
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="text-left">Sterilisation Station Report</td>
              <td class="text-center text-red text-bold">
                {{ sterFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncSterilisationData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>

            <tr>
              <td class="text-left">Turbine Log Report</td>
              <td class="text-center text-red text-bold">
                {{ turbineFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncTurbineData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>

            <tr>
              <td class="text-left">Boiler Log Report</td>
              <td class="text-center text-red text-bold">
                {{ boilerFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncBoilerData"
                  class="cursor-pointer"
                />
              </td>
            </tr>

            <tr>
              <td class="text-left">Shift Report</td>
              <td class="text-center text-red text-bold">
                {{ shiftFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncShiftData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">PressStation Report</td>
              <td class="text-center text-red text-bold">
                {{ pressStationFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncPressStationData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Clarification Report</td>
              <td class="text-center text-red text-bold">
                {{ clarificationFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncClarificationData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Thermic Fluid Heater Log Report</td>
              <td class="text-center text-red text-bold">
                {{ thermicFluidFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncThermicFluidData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Sludge Dryer Log Report</td>
              <td class="text-center text-red text-bold">
                {{ sludgeDryerFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncSludgeDryerData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Kernel Station Log Report</td>
              <td class="text-center text-red text-bold">
                {{ kernelStationFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncKernelStationData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Daily Log Sheet Of RO Plant Log Report</td>
              <td class="text-center text-red text-bold">
                {{ dailyLogSheetROFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncDailyLogSheetForROData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Daily Log Sheet For UF And RO Log Report</td>
              <td class="text-center text-red text-bold">
                {{ dailyLogSheetROAndUFFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncUFAndROData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">EFB Section Log Report</td>
              <td class="text-center text-red text-bold">
                {{ efbSectionFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncEfbSectionData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Log Sheet Of 3MW Turbo Log Report</td>
              <td class="text-center text-red text-bold">
                {{ logSheetOf3MWTurboFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncLogSheetOf3MWTurboData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Expeller Section Log Report</td>
              <td class="text-center text-red text-bold">
                {{ expellerSectionFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncExpellerSectionData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <!-- <tr>
              <td class="text-left">Log Sheet Of 3MW Turbo Log Report</td>
              <td class="text-center text-red text-bold">
                {{ logSheetOf3MWTurboFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncLogSheetOf3MWTurboData()"
                  class="cursor-pointer"
                />
              </td>
            </tr> -->
            <!-- <tr>
              <td class="text-left">Log Sheet Of 3MW Turbo Log Report</td>
              <td class="text-center text-red text-bold">
                {{ logSheetOf3MWTurboFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncLogSheetOf3MWTurboData()"
                  class="cursor-pointer"
                />
              </td>
            </tr> -->
            <tr>
              <td class="text-left">Daily process Control Log Report</td>
              <td class="text-center text-red text-bold">
                {{ dailyProcessControlFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncDailyProcessControlReportData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Analysis Result From Kernel Recovery Plant Log Report</td>
              <td class="text-center text-red text-bold">
                {{ analysisResultFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncAnalysisResultData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">4Effect Plate Evaporator Log Report</td>
              <td class="text-center text-red text-bold">
                {{ fourEffectPlateFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncFoureffectPlateData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Etp Processing Log Report</td>
              <td class="text-center text-red text-bold">
                {{ etpProcessingLogFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncEtpProcessingData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Unit One Log Report</td>
              <td class="text-center text-red text-bold">
                {{ unitOneDailyReadingFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncUnitOneData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Unit Two Log Report</td>
              <td class="text-center text-red text-bold">
                {{ unitTwoDailyReadingFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncUnitTwoData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
            <tr>
              <td class="text-left">Boiler Station Log Report</td>
              <td class="text-center text-red text-bold">
                {{ boilerStationFormData.length }}
              </td>
              <td class="text-center">
                <q-icon
                  name="sync"
                  size="md"
                  style="border: 1px solid green; background-color: #dafdba"
                  @click="syncBoilerStationData()"
                  class="cursor-pointer"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </q-page>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "Sync",
  data() {
    return {
      db: null,
      records: [],
      combinedData: [],
      sterFormData: [],
      turbineFormData: [],
      boilerFormData: [],
      shiftFormData: [],
      clarificationFormData:[],
      pressStationFormData:[],
      thermicFluidFormData:[],
      sludgeDryerFormData:[],
      kernelStationFormData:[],
      dailyLogSheetROFormData:[],
      dailyLogSheetROAndUFFormData:[],
      efbSectionFormData:[],
      // ffbGradingFormData:[],
      expellerSectionFormData:[],
      logSheetOf3MWTurboFormData:[],
      dailyProcessControlFormData:[],
      analysisResultFormData:[],
      fourEffectPlateFormData:[],
      etpProcessingLogFormData:[],
      unitOneDailyReadingFormData:[],
      unitTwoDailyReadingFormData:[],
      boilerStationFormData:[],


    };
  },

  async created() {
    try {
      this.initDB()
        .then(async (db) => {
          this.db = db;
          if (this.db) {
            const data = await this.fetchDataFromIndexedDB(this.db);

            this.sterFormData = data.sterFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });

            this.turbineFormData = data.turbineFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });

            this.boilerFormData = data.boilerFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });

            this.shiftFormData = data.shiftFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
             this.pressStationFormData = data.pressStationFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.clarificationFormData = data.clarificationFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.thermicFluidFormData = data.thermicFluidFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.sludgeDryerFormData = data.sludgeDryerFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.efbSectionFormData = data.efbSectionFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
           
            this.kernelStationFormData = data.kernelStationFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.dailyLogSheetROFormData = data.dailyLogSheetROFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });

            this.dailyLogSheetROAndUFFormData = data.dailyLogSheetROAndUFFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            // this.ffbGradingFormData = data.ffbGradingFormData.filter((each) => {
            //   if (
            //     each.plant_code === this.userDetails.plant_code &&
            //     each.state_code === this.userDetails.state_code
            //   ) {
            //     return each;
            //   }
            // });
            this.expellerSectionFormData = data.expellerSectionFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.logSheetOf3MWTurboFormData = data.logSheetOf3MWTurboFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.dailyProcessControlFormData = data.dailyProcessControlFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.analysisResultFormData = data.analysisResultFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.fourEffectPlateFormData = data.fourEffectPlateFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.etpProcessingLogFormData = data.etpProcessingLogFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.unitOneDailyReadingFormData = data.unitOneDailyReadingFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.unitTwoDailyReadingFormData = data.unitTwoDailyReadingFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
            this.boilerStationFormData = data.boilerStationFormData.filter((each) => {
              if (
                each.plant_code === this.userDetails.plant_code &&
                each.state_code === this.userDetails.state_code
              ) {
                return each;
              }
            });
          } else {
            console.error("Database initialization failed");
          }
        })
        .catch((error) => {
          console.error("Error initializing database:", error);
        });
    } catch (error) {
      console.error("Error fetching records:", error);
    }
  },
  computed: {
    userDetails() {
      let user = JSON.parse(localStorage.getItem("userDetails")) || {};
      return user;
    },
  },
  mounted() {},
  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncSterilisationDataForm"]),
    ...mapActions("indexedDb", ["syncTurbineFormData"]),
    ...mapActions("indexedDb", ["syncBoilerFormData"]),
    ...mapActions("indexedDb", ["syncShiftFormData"]),
    ...mapActions("indexedDb", ["syncClarificationFormData"]),
    ...mapActions("indexedDb", ["syncPressStationFormData"]),
    ...mapActions("indexedDb", ["syncThermicFluidFormData"]),
    ...mapActions("indexedDb", ["syncSludgeDryerFormData"]),
    ...mapActions("indexedDb", ["syncKernelStationFormData"]),
    ...mapActions("indexedDb", ["syncDailyLogSheetROFormData"]),
    ...mapActions("indexedDb", ["syncUFAndROFormData"]),
    ...mapActions("indexedDb", ["syncEfbSectionFormData"]),
    // ...mapActions("indexedDb", ["syncFfbSectionFormData"]),
    ...mapActions("indexedDb", ["syncExpellerSectionFormData"]),
    ...mapActions("indexedDb", ["syncLogSheetOf3MWTurboFormData"]),
    ...mapActions("indexedDb", ["syncDailyProcessControlFormData"]),
    ...mapActions("indexedDb", ["syncAnalysisResultFormData"]),
    ...mapActions("indexedDb", ["syncFourEffectPlateFormData"]),
    ...mapActions("indexedDb", ["syncEtpProcessingFormData"]),
    ...mapActions("indexedDb", ["syncUnitOneDailyReadingFormData"]),
    ...mapActions("indexedDb", ["syncUnitTwoFormData"]),
    ...mapActions("indexedDb", ["syncBoilerStationFormData"]),

    fetchDataFromIndexedDB(db) {
      const objectStores = [
        "sterFormData",
        "turbineFormData",
        "boilerFormData",
        "shiftFormData",
        "clarificationFormData",
        "pressStationFormData",
        "thermicFluidFormData",
        "sludgeDryerFormData",
        "kernelStationFormData",
        "dailyLogSheetROFormData",
         "dailyLogSheetROAndUFFormData",
         "efbSectionFormData",
        //  "ffbGradingFormData",
         "logSheetOf3MWTurboFormData",
         "expellerSectionFormData",
         "dailyProcessControlFormData",
         "analysisResultFormData",
         "fourEffectPlateFormData",
         "etpProcessingLogFormData",
         "unitOneDailyReadingFormData",
         "unitTwoDailyReadingFormData",
         "boilerStationFormData",
      ];

      const promises = objectStores.map((storeName) => {
        return new Promise((resolve, reject) => {
          const transaction = db.transaction([storeName], "readonly");
          const objectStore = transaction.objectStore(storeName);
          const request = objectStore.getAll();

          request.onsuccess = (event) => {
            resolve({ storeName, data: event.target.result }); // Return an object with storeName and data
          };
          request.onerror = (event) => {
            console.error(
              "Error fetching data from IndexedDB:",
              event.target.error
            );
            reject(event.target.error);
          };
        });
      });

      return Promise.all(promises)
        .then((results) => {
          // Combine the results into a single object
          const combinedData = {};
          results.forEach(({ storeName, data }) => {
            combinedData[storeName] = data;
          });
          return combinedData;
        })
        .catch((error) => {
          console.error("Error fetching data from IndexedDB:", error);
          throw error;
        });
    },

    async syncSterilisationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncSterilisationDataForm();
    },

    async syncTurbineData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncTurbineFormData();
    },

    async syncBoilerData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncBoilerFormData();
    },

    async syncShiftData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncShiftFormData();
    },

    async syncPressStationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncPressStationFormData();
    },
    async syncClarificationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncClarificationFormData();
    },
    async syncThermicFluidData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncThermicFluidFormData();
    },
    async syncSludgeDryerData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncSludgeDryerFormData();
    },
    async syncEfbSectionData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncEfbSectionFormData();
    },
    async syncKernelStationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncKernelStationFormData();
    },
    async syncDailyLogSheetForROData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncDailyLogSheetROFormData();
    },
    async syncUFAndROData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncUFAndROFormData();
    },
    // async syncFfbSectionData() {
    //   if (!this.db) {
    //     console.error("Database not initialized");
    //     await this.initDB();
    //   }
    //   this.syncFfbSectionFormData();
    // },
    async syncExpellerSectionData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncExpellerSectionFormData();
    },
    async syncLogSheetOf3MWTurboData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncLogSheetOf3MWTurboFormData();
    },
    async syncDailyProcessControlReportData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncDailyProcessControlFormData();
    },
    async syncAnalysisResultData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncAnalysisResultFormData();
    },
    async syncFoureffectPlateData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncFourEffectPlateFormData();
    },
    async syncEtpProcessingData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncEtpProcessingFormData();
    },
    async syncUnitOneData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncUnitOneDailyReadingFormData();
    },
    async syncUnitTwoData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncUnitTwoFormData();
    },
    
    async syncBoilerStationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncBoilerStationFormData();
    },
    
  },
  
};

</script>

<style scoped>
no-border,
q-markup-table,
q-table {
  border: none !important;
  border: 0px solid transparent !important;
}

th {
  font-size: 25px;
  font-weight: bold;
}
tr,
td {
  font-size: 20px !important;
}

q-markup-table,
td,
th,
tbody {
  border: none;
}

td {
  border-bottom: 1px solid blue;
}

th {
  border-bottom: 1px solid blue;
}



.q-page {
  background-color: #f5f7fa; 
  padding: 20px;
}

.text-h4 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.text-green {
  color: #27ae60; 
}

.text-red {
  color: #e74c3c; 
}

.text-bold {
  font-weight: bold;
}
table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); 
  border-radius: 8px;
  overflow: hidden; 
  background-color: white;
}

th {
  font-size: 18px;
  font-weight: bold;
  background-color: #3498db; 
  color: white; 
  padding: 15px;
  text-align: left;
}

td {
  font-size: 16px;
  padding: 12px;
  border-bottom: 1px solid #ddd;
}

td.text-left,
td.text-center.text-red.text-bold,
th.text-left.text-primary.text-weight-bold,
th.text-center.text-primary.text-bold {
  color: black !important; 
}

tr:nth-child(even) {
  background-color: #f9f9f9; 
}

tr:hover {
  background-color: #e6f7ff; 
  transition: background-color 0.3s ease;
}
.q-icon {
  border: 1px solid green;
  background-color: #dafdba;
  border-radius: 50%; 
  padding: 8px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.q-icon:hover {
  transform: scale(1.1); 
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); 
  cursor: pointer;
}

.cursor-pointer {
  cursor: pointer;
}


@media (max-width: 600px) {
  th {
    font-size: 16px; 
    padding: 10px;
  }

  td {
    font-size: 14px; 
    padding: 8px;
  }

  .q-icon {
    padding: 6px; 
    font-size: 14px; 
  }
}

.no-border,
.q-markup-table,
.q-table {
  border: none !important;
  border: 0px solid transparent !important;
}

.q-markup-table,
td,
th,
tbody {
  border: none;
}

td {
  border-bottom: 1px solid #ddd; 
}

th {
  border-bottom: 1px solid #3498db; 
}
</style>
