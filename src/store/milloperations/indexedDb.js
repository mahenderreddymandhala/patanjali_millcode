import { Notify } from "quasar";
import axios from "axios";
import ApiEndPoint from "src/boot/axios";

const actions = {
  initDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("millOperationsFormDataDB", 2);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains("sterFormData", 2)) {
          db.createObjectStore("sterFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }

        if (!db.objectStoreNames.contains("boilerFormData")) {
          db.createObjectStore("boilerFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }

        if (!db.objectStoreNames.contains("turbineFormData")) {
          db.createObjectStore("turbineFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }

        if (!db.objectStoreNames.contains("shiftFormData", 2)) {
          db.createObjectStore("shiftFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("pressStationFormData")) {
          db.createObjectStore("pressStationFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("clarificationFormData")) {
          db.createObjectStore("clarificationFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("thermicFluidFormData")) {
          db.createObjectStore("thermicFluidFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("sludgeDryerFormData")) {
          db.createObjectStore("sludgeDryerFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("kernelStationFormData")) {
          db.createObjectStore("kernelStationFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("dailyLogSheetROFormData")) {
          db.createObjectStore("dailyLogSheetROFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("dailyLogSheetROAndUFFormData")) {
          db.createObjectStore("dailyLogSheetROAndUFFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("expellerSectionFormData")) {
          db.createObjectStore("expellerSectionFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("logSheetOf3MWTurboFormData")) {
          db.createObjectStore("logSheetOf3MWTurboFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("unitOneDailyReadingFormData")) {
          db.createObjectStore("unitOneDailyReadingFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("unitTwoDailyReadingFormData")) {
          db.createObjectStore("unitTwoDailyReadingFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("efbSectionFormData")) {
          db.createObjectStore("efbSectionFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("ffbSectionFormData")) {
          db.createObjectStore("ffbSectionFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("boilerStationFormData")) {
          db.createObjectStore("boilerStationFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("dailyProcessControlFormData")) {
          db.createObjectStore("dailyProcessControlFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("analysisResultFormData")) {
          db.createObjectStore("analysisResultFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("fourEffectPlateFormData")) {
          db.createObjectStore("fourEffectPlateFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!db.objectStoreNames.contains("etpProcessingLogFormData")) {
          db.createObjectStore("etpProcessingLogFormData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
      };

      request.onsuccess = (event) => {
        resolve(event.target.result);
        // console.log("db",db)
      };

      request.onerror = (event) => {
        console.error("IndexedDB error:", event.target.error);
        reject(event.target.error);
      };
    });
  },

  // sync the data

  async syncSterilisationDataForm({ dispatch }) {
    const db = await dispatch("initDB");

    if (navigator.onLine) {
      const sterTransaction = db.transaction(["sterFormData"], "readonly");
      const objectStore = sterTransaction.objectStore("sterFormData");
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedSterilistaionData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });


        if (indexedSterilistaionData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/sterilizationStationLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedSterilistaionData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });

              await dispatch("clearSterIndexedDB", {
                db,
                filteredData: indexedSterilistaionData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "❌ Log Submission Failed",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: error.message || "Error while uploading",
              color: "negative",
              position: "top",
              timeout: 2000,
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },

  // clear indexedDB data
  async clearSterIndexedDB({ commit }, { db, filteredData }) {
    try {
      const sterTransaction = db.transaction(["sterFormData"], "readwrite");
      const objectStore = sterTransaction.objectStore("sterFormData");

      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },

  async syncTurbineFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionTurbine = db.transaction(
        ["turbineFormData"],
        "readonly"
      );
      const objectStore = transactionTurbine.objectStore("turbineFormData");
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let turbineData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (turbineData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/turbineLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(turbineData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });

              await dispatch("clearTurbineIndexedDB", {
                db,
                filteredData: turbineData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },

  async clearTurbineIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionTurbine = db.transaction(
        ["turbineFormData"],
        "readwrite"
      );
      const objectStore = transactionTurbine.objectStore("turbineFormData");
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },

  async syncBoilerFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionBoiler = db.transaction(["boilerFormData"], "readonly");
      const objectStore = transactionBoiler.objectStore("boilerFormData");
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedBoilerData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedBoilerData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/boilerLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedBoilerData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });

              await dispatch("clearBoilerIndexedDB", {
                db,
                filteredData: indexedBoilerData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
            // actions: [{ label: 'Dismiss', color: 'white', handler: () => {} }]
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },

  async clearBoilerIndexedDB({ dispatch }, { db, filteredData }) {
    const transactionBoiler = db.transaction(["boilerFormData"], "readwrite");
    const objectStore = transactionBoiler.objectStore("boilerFormData");
    for (let item of filteredData) {
      const deleteRequest = objectStore.delete(item.id);

      deleteRequest.onsuccess = () => {
        console.log("Clear operation successful");
      };

      deleteRequest.onerror = (event) => {
        console.error("Clear operation error:", event.target.error);
      };
    }
  },

  async syncShiftFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionShift = db.transaction(["shiftFormData"], "readonly");
      const objectStore = transactionShift.objectStore("shiftFormData");
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedShiftData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });
        if (indexedShiftData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/shiftLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedShiftData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearShiftIndexedDB", {
                db,
                filteredData: indexedShiftData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },

  async clearShiftIndexedDB({ dispatch }, { db, filteredData }) {
    const transactionShift = db.transaction(["shiftFormData"], "readwrite");
    const objectStore = transactionShift.objectStore("shiftFormData");
    for (let item of filteredData) {
      const deleteRequest = objectStore.delete(item.id);

      deleteRequest.onsuccess = () => {
        console.log("Clear operation successful");
      };

      deleteRequest.onerror = (event) => {
        console.error("Clear operation error:", event.target.error);
      };
    }
  },
  async syncPressStationFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionPressStation = db.transaction(
        ["pressStationFormData"],
        "readonly"
      );
      const objectStore = transactionPressStation.objectStore(
        "pressStationFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let pressStationData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (pressStationData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/pressStaionLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(pressStationData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearPressStationIndexedDB", {
                db,
                filteredData: pressStationData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearPressStationIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionPressStation = db.transaction(
        ["pressStationFormData"],
        "readwrite"
      );
      const objectStore = transactionPressStation.objectStore(
        "pressStationFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncClarificationFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionClarification = db.transaction(
        ["clarificationFormData"],
        "readonly"
      );
      const objectStore = transactionClarification.objectStore(
        "clarificationFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let clarificationData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (clarificationData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/clarificationLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(clarificationData),
              }
            );

            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearClarificationIndexedDB", {
                db,
                filteredData: clarificationData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearClarificationIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionClarification = db.transaction(
        ["clarificationFormData"],
        "readwrite"
      );
      const objectStore = transactionClarification.objectStore(
        "clarificationFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncThermicFluidFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionThermicFluid = db.transaction(
        ["thermicFluidFormData"],
        "readonly"
      );
      const objectStore = transactionThermicFluid.objectStore(
        "thermicFluidFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let thermicFluidData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (thermicFluidData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/ThermicFluidHeaterLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(thermicFluidData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearThermicFluidIndexedDB", {
                db,
                filteredData: thermicFluidData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearThermicFluidIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionThermicFluid = db.transaction(
        ["thermicFluidFormData"],
        "readwrite"
      );
      const objectStore = transactionThermicFluid.objectStore(
        "thermicFluidFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncSludgeDryerFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionSludgeDryer = db.transaction(
        ["sludgeDryerFormData"],
        "readonly"
      );
      const objectStore = transactionSludgeDryer.objectStore(
        "sludgeDryerFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedSludgeDryerData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedSludgeDryerData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/sludgeDryerLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedSludgeDryerData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearSludgeIndexedDB", {
                db,
                filteredData: indexedSludgeDryerData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },

  async clearSludgeIndexedDB({dispatch},{db,filteredData}) {

    try{
    const transactionSludgeDryer = db.transaction(
      ["sludgeDryerFormData"],
      "readwrite"
    );
    const objectStore =
    transactionSludgeDryer.objectStore("sludgeDryerFormData");
      for (let item of filteredData){
        const deleteRequest = objectStore.delete(item.id);
    
        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };
    
        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
  }
  
  catch (error) {
    console.error("Error initializing DB or clearing data:", error);
  }
  },

  async clearShiftIndexedDB({ dispatch }, { db, filteredData }) {
    const transactionShift = db.transaction(["shiftFormData"], "readwrite");
    const objectStore = transactionShift.objectStore("shiftFormData");
    for (let item of filteredData) {
      const deleteRequest = objectStore.delete(item.id);

      deleteRequest.onsuccess = () => {
        console.log("Clear operation successful");
      };

      deleteRequest.onerror = (event) => {
        console.error("Clear operation error:", event.target.error);
      };
    }
  },

  async syncKernelStationFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionKernelStation = db.transaction(
        ["kernelStationFormData"],
        "readonly"
      );
      const objectStore = transactionKernelStation.objectStore(
        "kernelStationFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedKernelStationData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedKernelStationData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/kernelStationLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedKernelStationData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearKernelIndexedDB", {
                db,
                filteredData: indexedKernelStationData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearKernelIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionKernelStation = db.transaction(
        ["kernelStationFormData"],
        "readwrite"
      );
      const objectStore = transactionKernelStation.objectStore(
        "kernelStationFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncDailyLogSheetROFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionDailyLogSheetRO = db.transaction(
        ["dailyLogSheetROFormData"],
        "readonly"
      );
      const objectStore = transactionDailyLogSheetRO.objectStore(
        "dailyLogSheetROFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedDailyLogSheetROData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedDailyLogSheetROData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/dailyLogSheetForROPlantLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedDailyLogSheetROData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearDailyLogSheetRoIndexedDB", {
                db,
                filteredData: indexedDailyLogSheetROData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearDailyLogSheetRoIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionDailyLogSheetRO = db.transaction(
        ["dailyLogSheetROFormData"],
        "readwrite"
      );
      const objectStore = transactionDailyLogSheetRO.objectStore(
        "dailyLogSheetROFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncUFAndROFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionUFAndRO = db.transaction(
        ["dailyLogSheetROAndUFFormData"],
        "readonly"
      );
      const objectStore = transactionUFAndRO.objectStore(
        "dailyLogSheetROAndUFFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedUFAndROData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedUFAndROData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/UFAndROLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedUFAndROData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearUFAndROIndexedDB", {
                db,
                filteredData: indexedUFAndROData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearUFAndROIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionUFAndRO = db.transaction(
        ["dailyLogSheetROAndUFFormData"],
        "readwrite"
      );
      const objectStore = transactionUFAndRO.objectStore(
        "dailyLogSheetROAndUFFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },

  async syncExpellerSectionFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionExpeller = db.transaction(
        ["expellerSectionFormData"],
        "readonly"
      );
      const objectStore = transactionExpeller.objectStore(
        "expellerSectionFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedExpellerData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedExpellerData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/expellerSectionLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedExpellerData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearExpellerIndexedDB", {
                db,
                filteredData: indexedExpellerData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearExpellerIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionExpeller = db.transaction(
        ["expellerSectionFormData"],
        "readwrite"
      );
      const objectStore = transactionExpeller.objectStore(
        "expellerSectionFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncLogSheetOf3MWTurboFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionLogSheetOf3MWTurbo = db.transaction(
        ["logSheetOf3MWTurboFormData"],
        "readonly"
      );
      const objectStore = transactionLogSheetOf3MWTurbo.objectStore(
        "logSheetOf3MWTurboFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedLogSheetOf3MWTurboData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedLogSheetOf3MWTurboData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/3mwTurboLogSheetBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedLogSheetOf3MWTurboData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearThreeMWTurboIndexedDB", {
                db,
                filteredData: indexedLogSheetOf3MWTurboData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearThreeMWTurboIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionLogSheetOf3MWTurbo = db.transaction(
        ["logSheetOf3MWTurboFormData"],
        "readwrite"
      );
      const objectStore = transactionLogSheetOf3MWTurbo.objectStore(
        "logSheetOf3MWTurboFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncUnitOneDailyReadingFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionUnitOne = db.transaction(
        ["unitOneDailyReadingFormData"],
        "readonly"
      );
      const objectStore = transactionUnitOne.objectStore(
        "unitOneDailyReadingFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedUnitOneData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedUnitOneData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/unit1DailyReadingsLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedUnitOneData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearUnitOneIndexedDB", {
                db,
                filteredData: indexedUnitOneData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearUnitOneIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionUnitOne = db.transaction(
        ["unitOneDailyReadingFormData"],
        "readwrite"
      );
      const objectStore = transactionUnitOne.objectStore(
        "unitOneDailyReadingFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncUnitTwoFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionUnitTwo = db.transaction(
        ["unitTwoDailyReadingFormData"],
        "readonly"
      );
      const objectStore = transactionUnitTwo.objectStore(
        "unitTwoDailyReadingFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedUnitTwoData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedUnitTwoData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/unit2DailyReadingsLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedUnitTwoData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearUnitTwoIndexedDB", {
                db,
                filteredData: indexedUnitTwoData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearUnitTwoIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionUnitTwo = db.transaction(
        ["unitTwoDailyReadingFormData"],
        "readwrite"
      );
      const objectStore = transactionUnitTwo.objectStore(
        "unitTwoDailyReadingFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },

  async syncEfbSectionFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionEfbSection = db.transaction(
        ["efbSectionFormData"],
        "readonly"
      );
      const objectStore =
        transactionEfbSection.objectStore("efbSectionFormData");
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedEfbSectionData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedEfbSectionData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/efbSectionLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedEfbSectionData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearEfbSectionIndexedDB", {
                db,
                filteredData: indexedEfbSectionData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearEfbSectionIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionEfbSection = db.transaction(
        ["efbSectionFormData"],
        "readwrite"
      );
      const objectStore =
        transactionEfbSection.objectStore("efbSectionFormData");
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },

  async syncFfbSectionFormData({dispatch}) {
    console.log("indexedDB")
    const db= await dispatch('initDB');
   if (navigator.onLine) {
     const transactionFfbSection = db.transaction(
       ["ffbSectionFormData"],
       "readonly"
     );
     const objectStore =
     transactionFfbSection.objectStore("ffbSectionFormData");
     const request = objectStore.getAll();

     request.onsuccess = (async(event) => {
       const allData = event.target.result;

       let user=JSON.parse(localStorage.getItem('userDetails'))
       console.log("user",user)

       let indexedFfbSectionData = allData.filter((item)=>{
         if(item.plant_code === user.plant_code && item.state_code === user.state_code){
           return item
         }
       })

       if (indexedFfbSectionData.length > 0) {
         console.log("Efb Section",indexedFfbSectionData)

           try {
             const response = await fetch(
               "http://localhost/pflipalmpg/web-services/MillOperations/ffbGradingReportLogBulkEntry.php",
               {
                 method: "POST",
                 headers: {
                   "Content-Type": "application/json",
                 },
                 body: JSON.stringify(indexedFfbSectionData),
               }
             );

             // Manually parse the response as JSON
             console.log("Reddy",await response)
             const result = await response.json();
             console.log("Result",result)
             if (result.IsDataUploaded === true){
               Notify.create({
                 message: "Synced Data saved to the Database Successfully",
                 color: "positive",
                 timeout: 2000,
                 position: "top",
                 actions: [
                   { label: "Dismiss", color: "white", handler: () => {} },
                 ],
               });
               await dispatch('clearFfbSectionIndexedDB',{db,filteredData: ["ffbSectionFormData"],
               });

             }
             else if (result.IsDataUploaded === false) {
               Notify.create({
                 message: "Error while syncing the data to database",
                 color: "negative",
                 position: "top",
                 timeout: 2000,
                 actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
               });
           }
         }

           catch(error) {
             Notify.create({
               message: "Error occurred while syncing data",
               color: "negative",
               timeout: 2000,
               position: "top",
               actions: [
                 { label: "Dismiss", color: "white", handler: () => {} },
               ],
             });
           };
       } else {
         // alert("No data to sync.");
         Notify.create({
           message: "There is No data to sync",
           color: "warning",
           timeout: 2000,
           position: "top",
         });
       }
     });
     request.onerror = (event) => {
       console.error(
         "Error occurred while fetching data from IndexedDB:",
         event.target.error
       );
     };
   } else {
     Notify.create({
       message: "Sync when network is available",
       color: "warning",
       timeout: 2000,
       position: "top",
       actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
     });
   }
  },
  async clearFfbSectionIndexedDB({dispatch},{db,filteredData}) {

    try{
    const transactionPressStation = db.transaction(
      ["pressStationFormData"],
      "readwrite"
    );
    const objectStore =
    transactionPressStation.objectStore("pressStationFormData");
      for (let item of filteredData){
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
  }

  catch (error) {
    console.error("Error initializing DB or clearing data:", error);
  }
  },
  async syncBoilerStationFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionBoilerStation = db.transaction(
        ["boilerStationFormData"],
        "readonly"
      );
      const objectStore = transactionBoilerStation.objectStore(
        "boilerStationFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedBoilerStationData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedBoilerStationData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/boilerStationLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedBoilerStationData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearBoilerStationIndexedDB", {
                db,
                filteredData: indexedBoilerStationData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearBoilerStationIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionBoilerStation = db.transaction(
        ["boilerStationFormData"],
        "readwrite"
      );
      const objectStore = transactionBoilerStation.objectStore(
        "boilerStationFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },

  async syncDailyProcessControlFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionDailyProcessControl = db.transaction(
        ["dailyProcessControlFormData"],
        "readonly"
      );
      const objectStore = transactionDailyProcessControl.objectStore(
        "dailyProcessControlFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedDailyProcessControlData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedDailyProcessControlData.length > 0) {
         

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/dailyProcessControlBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedDailyProcessControlData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearDailyProcessControlIndexedDB", {
                db,
                filteredData: indexedDailyProcessControlData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearDailyProcessControlIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionDailyProcessControl = db.transaction(
        ["dailyProcessControlFormData"],
        "readwrite"
      );
      const objectStore = transactionDailyProcessControl.objectStore(
        "dailyProcessControlFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncAnalysisResultFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const transactionAnalysisResult = db.transaction(
        ["analysisResultFormData"],
        "readonly"
      );
      const objectStore = transactionAnalysisResult.objectStore(
        "analysisResultFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedAnalysisResultData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedAnalysisResultData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/analysisResultFormKernelLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedAnalysisResultData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearAnalysisIndexedDB", {
                db,
                filteredData: indexedAnalysisResultData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearAnalysisIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const transactionAnalysisResult = db.transaction(
        ["analysisResultFormData"],
        "readwrite"
      );
      const objectStore = transactionAnalysisResult.objectStore(
        "analysisResultFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
  async syncFourEffectPlateFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const fourEffectTransaction = db.transaction(
        ["fourEffectPlateFormData"],
        "readonly"
      );
      const objectStore = fourEffectTransaction.objectStore(
        "fourEffectPlateFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedFourEffectPlateData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        if (indexedFourEffectPlateData.length > 0) {
          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/4EffectPlateEvaporatorLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedFourEffectPlateData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearFourEffectPlateIndexedDB", {
                db,
                filteredData: indexedFourEffectPlateData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearFourEffectPlateIndexedDB({ dispatch }, { db, filteredData }) {
    const fourEffectTransaction = db.transaction(
      ["fourEffectPlateFormData"],
      "readwrite"
    );
    const objectStore = fourEffectTransaction.objectStore(
      "fourEffectPlateFormData"
    );
    for (let item of filteredData) {
      const deleteRequest = objectStore.delete(item.id);
      deleteRequest.onsuccess = () => {
        console.log("Clear operation successful");
      };
      deleteRequest.onerror = (event) => {
        console.error("Clear operation error:", event.target.error);
      };
    }
  },

  async syncEtpProcessingFormData({ dispatch }) {
    const db = await dispatch("initDB");
    if (navigator.onLine) {
      const etpProcessingTransaction = db.transaction(
        ["etpProcessingLogFormData"],
        "readonly"
      );
      const objectStore = etpProcessingTransaction.objectStore(
        "etpProcessingLogFormData"
      );
      const request = objectStore.getAll();

      request.onsuccess = async (event) => {
        const allData = event.target.result;

        let user = JSON.parse(localStorage.getItem("userDetails"));

        let indexedEtpProcessingData = allData.filter((item) => {
          if (
            item.plant_code === user.plant_code &&
            item.state_code === user.state_code
          ) {
            return item;
          }
        });

        console.log("indexedEtpProcessingData",indexedEtpProcessingData)
        if (indexedEtpProcessingData.length > 0) {

          try {
            const response = await fetch(
              "http://localhost/pflipalmpg/web-services/MillOperations/etpProcessingLogBulkEntry.php",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(indexedEtpProcessingData),
              }
            );

            // Manually parse the response as JSON
            const result = await response.json();
            if (result.IsDataUploaded === true) {
              Notify.create({
                message: "Synced Data saved to the Database Successfully",
                color: "positive",
                timeout: 2000,
                position: "top",
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
              await dispatch("clearEtpProcessingIndexedDB", {
                db,
                filteredData: indexedEtpProcessingData,
              });
            } else if (result.IsDataUploaded === false) {
              Notify.create({
                message: "Error while syncing the data to database",
                color: "negative",
                position: "top",
                timeout: 2000,
                actions: [
                  { label: "Dismiss", color: "white", handler: () => {} },
                ],
              });
            }
          } catch (error) {
            Notify.create({
              message: "Error occurred while syncing data",
              color: "negative",
              timeout: 2000,
              position: "top",
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
          }
        } else {
          // alert("No data to sync.");
          Notify.create({
            message: "There is No data to sync",
            color: "warning",
            timeout: 2000,
            position: "top",
          });
        }
      };
      request.onerror = (event) => {
        console.error(
          "Error occurred while fetching data from IndexedDB:",
          event.target.error
        );
      };
    } else {
      Notify.create({
        message: "Sync when network is available",
        color: "warning",
        timeout: 2000,
        position: "top",
        actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
      });
    }
  },
  async clearEtpProcessingIndexedDB({ dispatch }, { db, filteredData }) {
    try {
      const etpProcessingTransaction = db.transaction(
        ["etpProcessingLogFormData"],
        "readwrite"
      );
      const objectStore = etpProcessingTransaction.objectStore(
        "etpProcessingLogFormData"
      );
      for (let item of filteredData) {
        const deleteRequest = objectStore.delete(item.id);

        deleteRequest.onsuccess = () => {
          console.log("Clear operation successful");
        };

        deleteRequest.onerror = (event) => {
          console.error("Clear operation error:", event.target.error);
        };
      }
    } catch (error) {
      console.error("Error initializing DB or clearing data:", error);
    }
  },
};

export const indexedDb = {
  namespaced: true,
  actions,
};
