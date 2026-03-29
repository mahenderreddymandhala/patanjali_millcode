<template>
  <q-page class="SterPage" >
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        Sterilisation Station Log Sheet
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
          @click="syncSterilisationData()"
        />
      </h4>
    </div>

    <q-item-section class="text-dark absolute-top-right q-mt-xl">
      <q-btn
        icon="las la-eye"
        flat
        size="md"
        color="accent"
        @click="showDocument()"
      >
        <q-tooltip>View</q-tooltip>
      </q-btn>
    </q-item-section>

    <div class="container q-mt-lg container-sm">
      <q-form class="ster-form" ref="sterForm">
        <div class="input-feilds">
          <span class="input-text">Batch No : </span>
          <div style="width: 40%" class="q-mb-md">
            <q-input
              dense
              outlined
              label="Batch No"
              v-model="BatchNo"
              type="text"
              :rules="[required('Batch No')]"
            />
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].batch_no
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].batch_no }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].batch_no
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].batch_no }}
            </div>
          </div>
        </div>
        <!-- {{  this.sterilisationDayDetails }} -->

        <div class="input-feilds">
          <span class="input-text">Date : </span
          ><q-input
            style="width: 40%"
            dense
            outlined
            v-model="FromDate"
            mask="date"
            :rules="[required('Date')]"
          >
            <template v-slot:append>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy
                  cover
                  transition-show="scale"
                  transition-hide="scale"
                >
                  <q-date v-model="FromDate">
                    <div class="row items-center justify-end">
                      <q-btn v-close-popup label="Close" color="primary" flat />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </div>
        <div class="input-feilds">
          <span class="input-text">Shift : </span>
          <div style="width: 40%" class="q-mb-md">
            <q-input
              outlined
              dense
              v-model="shift"
              label="Shift"
              readonly
            />

            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].shift
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].shift }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].shift
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].shift }}
            </div>
          </div>
        </div>
        <div class="input-feilds">
          <span class="input-text">Sterilizer no : </span>
          <div style="width: 40%" class="q-mb-md">
            <q-select
              outlined
              dense
              v-model="sterilizerno"
              :options="SterOptions"
              label="Sterilizer no"
              :rules="[required('Sterilizer No')]"
            />
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].sterilizer_no
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].sterilizer_no }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].sterilizer_no
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].sterilizer_no }}
            </div>
          </div>
        </div>
     <!-- 1st Peak Section -->
<div class="input-feilds">
  <span class="input-text">1st Peak :</span>
  <div style="width: 22%" class="q-mb-md">
    <q-input
      class="ThirdPeakInpt"
      dense
      label="Time in"
      outlined
      v-model="firstpeaktimein"
      mask="time"
      :rules="[required('field')]"
      @click="showTimePickerAlert(1)"
    >
      <template v-slot:append>
        <q-icon name="access_time" class="cursor-pointer">
          <q-popup-proxy
            cover
            ref="timePopup1"
            transition-show="scale"
            transition-hide="scale"
          >
            <q-time v-model="firstpeaktimein" @input="onTimeChange">
              <div class="row items-center justify-end">
                <q-btn
                  v-close-popup
                  label="Close"
                  color="primary"
                  flat
                />
              </div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
    <div
      v-if="
        sterilisationDayDetails.length > 0 &&
        sterilisationDayDetails[0].peak_1st_time_in
      "
      class="text-orange"
    >
      {{ this.sterilisationDayDetails[0].peak_1st_time_in }}
    </div>
    <div
      v-if="
        sterilisationDayDetails.length > 1 &&
        sterilisationDayDetails[1].peak_1st_time_in
      "
      class="text-blue"
    >
      {{ this.sterilisationDayDetails[1].peak_1st_time_in }}
    </div>
  </div>

  <div style="margin-left: 8px; width: 25%" class="q-mb-md">
    <q-input
      class="ThirdPeakInpt"
      dense
      label="40 kg/cm2"
      outlined
      v-model="firstPeakFortyPsi"
      mask="time"
      :rules="[required('field')]"
      @click="showTimePickerAlert(2)"
    >
      <template v-slot:append>
        <q-icon name="access_time" class="cursor-pointer">
          <q-popup-proxy
            ref="timePopup2"
            cover
            transition-show="scale"
            transition-hide="scale"
          >
            <q-time v-model="firstPeakFortyPsi">
              <div class="row items-center justify-end">
                <q-btn
                  v-close-popup
                  label="Close"
                  color="primary"
                  flat
                />
              </div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
    <div
      v-if="
        sterilisationDayDetails.length > 0 &&
        sterilisationDayDetails[0].peak_1st_40psi_time
      "
      class="text-orange"
    >
      {{ this.sterilisationDayDetails[0].peak_1st_40psi_time }}
    </div>
    <div
      v-if="
        sterilisationDayDetails.length > 1 &&
        sterilisationDayDetails[1].peak_1st_40psi_time
      "
      class="text-blue"
    >
      {{ this.sterilisationDayDetails[1].peak_1st_40psi_time }}
    </div>
  </div>

  <div
    style="margin-left: 8px; width: 22%; position: relative; margin-right: 6px;"
    class="q-mb-md"
  >
    <q-input
      class="ThirdPeakInpt"
      dense
      label="Time out"
      outlined
      v-model="firstpeaktimeout"
      mask="time"
      :rules="[required('field')]"
      @click="showTimePickerAlert(3)"
    >
      <template v-slot:append>
        <q-icon name="access_time" class="cursor-pointer">
          <q-popup-proxy
            ref="timePopup3"
            cover
            transition-show="scale"
            transition-hide="scale"
          >
            <q-time v-model="firstpeaktimeout" @input="onTimeChange">
              <div class="row items-center justify-end">
                <q-btn
                  v-close-popup
                  label="Close"
                  color="primary"
                  flat
                />
              </div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
    <span
      class="str_error_msg"
      v-if="errorMessages[`str_error_msg1`]"
      >{{ errorMessages[`str_error_msg1`] }}</span
    >
    <div
      v-if="
        sterilisationDayDetails.length > 0 &&
        sterilisationDayDetails[0].peak_1st_time_out
      "
      class="text-orange"
    >
      {{ this.sterilisationDayDetails[0].peak_1st_time_out }}
    </div>
    <div
      v-if="
        sterilisationDayDetails.length > 1 &&
        sterilisationDayDetails[1].peak_1st_time_out
      "
      class="text-blue"
    >
      {{ this.sterilisationDayDetails[1].peak_1st_time_out }}
    </div>
  </div>
</div>

<!-- 2nd Peak Section -->
<div class="input-feilds">
  <span class="input-text">2nd Peak :</span>
  <div style="width: 22%" class="q-mb-md">
    <q-input
      class="ThirdPeakInpt"
      dense
      label="Time in"
      outlined
      v-model="secondpeaktimein"
      mask="time"
      :rules="[required('field')]"
      @click="showTimePickerAlert(4)"
    >
      <template v-slot:append>
        <q-icon name="access_time" class="cursor-pointer">
          <q-popup-proxy
            ref="timePopup4"
            cover
            transition-show="scale"
            transition-hide="scale"
          >
            <q-time v-model="secondpeaktimein" @input="onTimeChange">
              <div class="row items-center justify-end">
                <q-btn
                  v-close-popup
                  label="Close"
                  color="primary"
                  flat
                />
              </div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
    <div
      v-if="
        sterilisationDayDetails.length > 0 &&
        sterilisationDayDetails[0].peak_2nd_time_in
      "
      class="text-orange"
    >
      {{ this.sterilisationDayDetails[0].peak_2nd_time_in }}
    </div>
    <div
      v-if="
        sterilisationDayDetails.length > 1 &&
        sterilisationDayDetails[1].peak_2nd_time_in
      "
      class="text-blue"
    >
      {{ this.sterilisationDayDetails[1].peak_2nd_time_in }}
    </div>
  </div>

  <div style="margin-left: 8px; width: 25%" class="q-mb-md">
    <q-input
      class="ThirdPeakInpt"
      dense
      label="40 kg/cm2"
      outlined
      v-model="secondPeakFortyPsi"
      mask="time"
      :rules="[required('field')]"
      @click="showTimePickerAlert(5)"
    >
      <template v-slot:append>
        <q-icon name="access_time" class="cursor-pointer">
          <q-popup-proxy
            ref="timePopup5"
            cover
            transition-show="scale"
            transition-hide="scale"
          >
            <q-time v-model="secondPeakFortyPsi">
              <div class="row items-center justify-end">
                <q-btn
                  v-close-popup
                  label="Close"
                  color="primary"
                  flat
                />
              </div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
    <div
      v-if="
        sterilisationDayDetails.length > 0 &&
        sterilisationDayDetails[0].peak_2nd_40psi_time
      "
      class="text-orange"
    >
      {{ this.sterilisationDayDetails[0].peak_2nd_40psi_time }}
    </div>
    <div
      v-if="
        sterilisationDayDetails.length > 1 &&
        sterilisationDayDetails[1].peak_2nd_40psi_time
      "
      class="text-blue"
    >
      {{ this.sterilisationDayDetails[1].peak_2nd_40psi_time }}
    </div>
  </div>

  <div
    style="margin-left: 8px; width: 22%; position: relative; margin-right: 6px;"
    class="q-mb-md"
  >
    <q-input
      class="ThirdPeakInpt"
      dense
      label="Time out"
      outlined
      v-model="secondpeaktimeout"
      mask="time"
      :rules="[required('field')]"
      @click="showTimePickerAlert(6)"
    >
      <template v-slot:append>
        <q-icon name="access_time" class="cursor-pointer">
          <q-popup-proxy
            ref="timePopup6"
            cover
            transition-show="scale"
            transition-hide="scale"
          >
            <q-time v-model="secondpeaktimeout" @input="onTimeChange">
              <div class="row items-center justify-end">
                <q-btn
                  v-close-popup
                  label="Close"
                  color="primary"
                  flat
                />
              </div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
    <span
      class="str_error_msg"
      v-if="errorMessages[`str_error_msg2`]"
      >{{ errorMessages[`str_error_msg2`] }}</span
    >
    <div
      v-if="
        sterilisationDayDetails.length > 0 &&
        sterilisationDayDetails[0].peak_2nd_time_out
      "
      class="text-orange"
    >
      {{ this.sterilisationDayDetails[0].peak_2nd_time_out }}
    </div>
    <div
      v-if="
        sterilisationDayDetails.length > 1 &&
        sterilisationDayDetails[1].peak_2nd_time_out
      "
      class="text-blue"
    >
      {{ this.sterilisationDayDetails[1].peak_2nd_time_out }}
    </div>
  </div>
</div>
        <div class="input-feilds">
          <span class="input-text ThirdPeakTxt" style="">3rd Peak : </span>
          <div style="width: 22%" class="q-mb-md">
            <q-input
              class="ThirdPeakInpt"
              dense
              label="Time in"
              outlined
              v-model="thirdpeaktimein"
              mask="time"
              :rules="[required('field')]"
              @click="showTimePickerAlert(7)"
            >
              <template v-slot:append>
                <q-icon name="access_time" class="cursor-pointer">
                  <q-popup-proxy
                    ref="timePopup7"
                    cover
                    transition-show="scale"
                    transition-hide="scale"
                  >
                    <q-time v-model="thirdpeaktimein" @input="onTimeChange">
                      <div class="row items-center justify-end">
                        <q-btn
                          v-close-popup
                          label="Close"
                          color="primary"
                          flat
                        />
                      </div>
                    </q-time>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].peak_3rd_time_in
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].peak_3rd_time_in }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].peak_3rd_time_in
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].peak_3rd_time_in }}
            </div>
          </div>
          <div style="margin-left: 8px; width: 25%" class="q-mb-md">
            <q-input
              class="ThirdPeakInpt"
              dense
              label="40 kg/cm2"
              outlined
              v-model="thirdPeakFortyPsi"
              mask="time"
              :rules="[required('field')]"
              @click="showTimePickerAlert(8)"
            >
              <template v-slot:append>
                <q-icon name="access_time" class="cursor-pointer">
                  <q-popup-proxy
                    ref="timePopup8"
                    cover
                    transition-show="scale"
                    transition-hide="scale"
                  >
                    <q-time v-model="thirdPeakFortyPsi">
                      <div class="row items-center justify-end">
                        <q-btn
                          v-close-popup
                          label="Close"
                          color="primary"
                          flat
                        />
                      </div>
                    </q-time>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].peak_3rd_40psi_time
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].peak_3rd_40psi_time }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].peak_3rd_40psi_time
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].peak_3rd_40psi_time }}
            </div>
          </div>
          <div
            style="
              margin-left: 8px;
              width: 22%;
              position: relative;
              margin-right: 6px;
            "
            class="q-mb-md"
          >
            <q-input
              class="ThirdPeakInpt"
              dense
              label="Time out"
              outlined
              v-model="thirdpeaktimeout"
              mask="time"
              :rules="[required('field')]"
              @click="showTimePickerAlert(9)"
            >
              <template v-slot:append>
                <q-icon name="access_time" class="cursor-pointer">
                  <q-popup-proxy
                    ref="timePopup9"
                    cover
                    transition-show="scale"
                    transition-hide="scale"
                  >
                    <q-time v-model="thirdpeaktimeout" @input="onTimeChange">
                      <div class="row items-center justify-end">
                        <q-btn
                          v-close-popup
                          label="Close"
                          color="primary"
                          flat
                        />
                      </div>
                    </q-time>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <span
              class="str_error_msg"
              v-if="errorMessages[`str_error_msg3`]"
              >{{ errorMessages[`str_error_msg3`] }}</span
            >
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].peak_3rd_time_out
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].peak_3rd_time_out }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].peak_3rd_time_out
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].peak_3rd_time_out }}
            </div>
          </div>
        </div>
          <div class="input-feilds">
          <span class="input-text">Holding Time : </span>
          <div style="width: 40%" class="q-mb-md">
            <q-input
              outlined
              dense
              type="text"
              v-model="holdingTime"
              label="HH:MM:SS"
              mask="##:##:##"
              :rules="[required('Holding Time')]"
            />
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].holding_time
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].holding_time }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].holding_time
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].holding_time }}
            </div>
          </div>
        </div>
        <div class="input-feilds">
          <span class="input-text">No.of Cages : </span>
          <div style="width: 40%" class="q-mb-md">
            <q-select
              outlined
              dense
              v-model="NoOfCages"
              :options="NoOfCagesOptions"
              label="No of Cages"
              :rules="[required('No of Cages')]"
            />
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].no_of_cages
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].no_of_cages }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].no_of_cages
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].no_of_cages }}
            </div>
          </div>
        </div>
        <div class="input-feilds">
          <span class="input-text">Remarks : </span>
          <div style="width: 70%; margin-left: 10px" class="q-mb-md">
            <q-input
              outlined
              dense
              v-model="remarks"
              type="textarea"
              float-label="Textarea"
              :max-height="10"
              :min-rows="2"
              class="remarks"
            />
            <div
              v-if="
                sterilisationDayDetails.length > 0 &&
                sterilisationDayDetails[0].remarks
              "
              class="text-orange"
            >
              {{ this.sterilisationDayDetails[0].remarks }}
            </div>
            <div
              v-if="
                sterilisationDayDetails.length > 1 &&
                sterilisationDayDetails[1].remarks
              "
              class="text-blue"
            >
              {{ this.sterilisationDayDetails[1].remarks }}
            </div>
          </div>
        </div>
        <div class="btns">
          <q-btn
            class="q-pa-sm q-ml-xl"
            color="primary"
            label="Submit"
            @click="FetchFormDetails"
          />
          <q-btn
            @click="ResetForm"
            class="q-pa-xsm"
            style="margin-left: 10px"
            color="secondary"
            label="Reset"
          />
        </div>
      </q-form>
    </div>

    <q-dialog
      v-model="small"
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
      persistent
    >
      <q-layout view="Lhh lpR fff" container class="bg-white">
        <q-header class="bg-primary q-mt-md">
          <q-bar class="bg-primary text-white">
            <q-icon name="feed" />

            <div class="text-h6">Manual Sterilistaion Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/sterilisationLog.pdf"
              class="wrapper"
              width="100%"
              height="700px"
              frameborder="1"
            ></iframe>
          </div>
        </q-card>
      </q-layout>
    </q-dialog>
  </q-page>
</template>
<script>
import { date } from "quasar";
import validations from "../helpers/validations";
import { Notify } from "quasar";
import axios from "axios";
import ApiEndPoint from "src/boot/axios";
import { mapActions } from "vuex";

export default {
  name: "SterilisationStationLog",
  data() {
    return {
      ...validations,
      showMillDoc: false,
      date: "",
      maximizedToggle: true,
      visible: false,
      small: false,
      FromDate: date.formatDate(Date.now(), "YYYY/MM/DD"),
      BatchNo: "",
      sterilizerno: "",
      firstpeaktimein: "",
      firstpeaktimeout: "",
      secondpeaktimein: "",
      secondpeaktimeout: "",
      thirdpeaktimein: "",
      FortyPsi: "",
      thirdpeaktimeout: "",
      NoOfCages: "",
      remarks: "",
      NoOfCagesOption: "",
      firstPeakFortyPsi:"",
      secondPeakFortyPsi:"",
      thirdPeakFortyPsi:"",
      holdingTime:"",
      options: ["Shift A", "Shift B", "Shift C"],
      SterOptions: ["Sterilizer 1", "Sterilizer 2", "Sterilizer 3"],
      NoOfCagesOptions: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      UserInfo: {},
      sterilisationDayDetails: [],
      errorMessages: {
        str_error_msg1:"",
        str_error_msg2:"",
        str_error_msg3:"",
      },
    };
  },
  async created() {
    this.UserInfo = this.GetUserInfo();
    this.db = await this.initDB();
  },
  computed: {
    GetDate() {
      const timeStamp = Date.now();
      const formattedString = date.formatDate(timeStamp, "DD/MM/YYYY");
      return formattedString;
    },

    shift:{
      get(){
      return this.options[this.sterilisationDayDetails.length];
      },

      set(value) {
    }
    },
  },
  mounted() {
    this.getTodayCompletedShiftDetails();
  },
  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncSterilisationDataForm"]),
    ...mapActions("indexedDb", ["clearSterFormIndexedDB"]),                   
    onTimeChange() {
  const firstpeakStart = this.firstpeaktimein;
  const firstpeakStop = this.firstpeaktimeout;
  const secondpeakStart = this.secondpeaktimein;
  const secondpeakStop = this.secondpeaktimeout;
  const thirdpeakStart = this.thirdpeaktimein;
  const thirdpeakStop = this.thirdpeaktimeout;

  this.calculateTimeDifference(
    firstpeakStart,
    firstpeakStop,
    secondpeakStart,
    secondpeakStop,
    thirdpeakStart,
    thirdpeakStop
  );
},

calculateTimeDifference(
  firstpeakStart = null,
  firstpeakStop = null,
  secondpeakStart = null,
  secondpeakStop = null,
  thirdpeakStart = null,
  thirdpeakStop = null
) {
  // Reset all error messages at the beginning
  this.$set(this.errorMessages, "");
  this.$set(this.errorMessages, "");
  this.$set(this.errorMessages, "");

  if (firstpeakStart && firstpeakStop) {
    const start = this.parseTime(firstpeakStart);
    const stop = this.parseTime(firstpeakStop);

    if (stop < start) {
      this.$set(this.errorMessages, 'str_error_msg1', "time out must be greater than time in");
    }
    else{
      this.$set(this.errorMessages, 'str_error_msg1', "");
    }
  }

  if (secondpeakStart && secondpeakStop) {
    const start = this.parseTime(secondpeakStart);
    const stop = this.parseTime(secondpeakStop);

    if (stop < start) {
      this.$set(this.errorMessages, 'str_error_msg2', "time out must be greater than time in");
    }else{
      this.$set(this.errorMessages, 'str_error_msg2', "");
    }
  }

  if (thirdpeakStart && thirdpeakStop) {
    const start = this.parseTime(thirdpeakStart);
    const stop = this.parseTime(thirdpeakStop);

    if (stop < start) {
      this.$set(this.errorMessages, 'str_error_msg3', "time out must be greater than time in");
    }
    else{
      this.$set(this.errorMessages, 'str_error_msg3', "");
    }
  }
},

parseTime(timeString) {
  const [hours, minutes] = timeString.split(":").map(Number);
  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes);
  return date;
},

    showDocument() {
      this.visible = true;
      this.small = true;
      setTimeout(() => {
        this.showMillDoc = true;
        this.visible = false;

      }, 1000);
    },

    async getTodayCompletedShiftDetails() {

      let user = JSON.parse(localStorage.getItem("userDetails"));

     
      let response = await fetch(
        `http://localhost/pflipalmpg/web-services/MillOperations/sterilizationStationLogDataForTheDay.php?date=${this.FromDate}&plant_code=${user.plant_code}&state_code=${user.state_code}`,
        {
          method: "POST",
        }
      );

      const responseData = await response.json();
      this.sterilisationDayDetails = responseData;
    },

    showTimePickerAlert(ref){
      this.$refs[`timePopup${ref}`].show();
      console.log( this.$refs[`timePopup${ref}`].show())
    },

    async syncSterilisationData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncSterilisationDataForm();
    },

    async FetchFormDetails() {
      let userDetailsData = JSON.parse(localStorage.getItem("userDetails"));
      const Details = {
        BatchNo: this.BatchNo,
        formdate: this.FromDate,
        shift: this.shift,
        sterilizerno: this.sterilizerno,
        firstpeaktimein: this.firstpeaktimein,
        firstPeakFortyPsi : this.firstPeakFortyPsi,
        firstpeaktimeout: this.firstpeaktimeout,
        secondpeaktimein: this.secondpeaktimein,
        secondPeakFortyPsi : this.secondPeakFortyPsi,
        secondpeaktimeout: this.secondpeaktimeout,
        thirdpeaktimein: this.thirdpeaktimein,
        thirdPeakFortyPsi: this.thirdPeakFortyPsi,
        thirdpeaktimeout: this.thirdpeaktimeout,
        holdingTime : this.holdingTime,
        NoOfCages: this.NoOfCages,
        remarks: this.remarks,
      };

      const validate = await this.$refs.sterForm.validate();
      if (!validate) {
        Notify.create({
          message: "Please fill the form properly",
          color: "negative",
          timeout: 2000,
          position: "top",
        });
        return;
      }

      const SterFormDetails = { ...Details, ...userDetailsData };
      try {
        if (navigator.onLine) {
          const response = await fetch(
            // "http:///pflipalmdev/web-services/MillOperations/sterilizationStationLogEntry.php",
            "http://localhost/pflipalmpg/web-services/MillOperations/sterilizationStationLogEntry.php",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(SterFormDetails),
            }
          );

          const result = await response.json();

          if (result.IsDataUploaded === true) {
            Notify.create({
              message: "✔ Sterilisation Details Submitted",
              color: "positive",
              position: "top",
              timeout: 2000,
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });

             this.ResetForm();
            await this.getTodayCompletedShiftDetails();
          } else if (result.IsDataUploaded === false) {
            Notify.create({
              message: "❌ Sterilistaion Details Submission Failed",
              color: "negative",
              position: "top",
              timeout: 2000,
              actions: [
                { label: "Dismiss", color: "white", handler: () => {} },
              ],
            });
             this.ResetForm();
          }
        } else {
          // Save to IndexedDB if offline
          this.sterDataSaveToIndexedDB(SterFormDetails);
        }
      } catch (error) {
        Notify.create({
          message: error.message || "Error while uploading",
          color: "negative",
          position: "top",
          timeout: 2000,
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
         this.ResetForm();
      }
    },

    sterDataSaveToIndexedDB(data) {
      const sterTransaction = this.db.transaction(
        ["sterFormData"],
        "readwrite"
      );
      const objectStore = sterTransaction.objectStore("sterFormData");
      objectStore.add(data);

      sterTransaction.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      sterTransaction.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
        });
      };

      this.ResetForm();
    },
    ResetForm() {
      this.BatchNo = "";
      this.shift = "";
      this.sterilizerno = "";
      this.firstpeaktimein = "";
      this.firstpeaktimeout = "";
      this.firstPeakFortyPsi = "";
      this.secondpeaktimein = "";
      this.secondPeakFortyPsi = "";
      this.secondpeaktimeout = "";
      this.thirdpeaktimein = "";
      this.FortyPsi = "";
      this.thirdpeaktimeout = "";
      this.NoOfCages = "";
      this.remarks = "";
      this.$nextTick(()=>{
        this.$refs.sterForm.resetValidation();
      });
    },
  },
};
</script>
<style>
.str_error_msg {
  color: #c10015;
  position: absolute;
  top: 39px;
  left: 6px;
  font-size: 11px;
  display: inline-block;
  height: 20px;
  line-height: 1;
}
@media (max-width: 602px) {
  .remarks {
    width: 60% !important;
    margin-left: 0px !important;
  }
  .ThirdPeakInpt {
    width: 20% !important;
  }
  .ThirdPeakTxt {
    margin-right: 20px !important;
  }
  .TwoTimeInpts {
    width: 167px !important;
  }
  .ster-form {
    width: 550px !important;
  }
  .input-feilds {
    margin-top: -2px !important;
  }
  .btns {
    margin-top: 0px;
  }
  .container-sm {
    margin-top: 0px !important;
  }
}
</style>
