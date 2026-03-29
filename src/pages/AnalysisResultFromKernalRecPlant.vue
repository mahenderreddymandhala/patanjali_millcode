<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative;font-size:22px">
        Analysis Result From Kernel Recovery Plant
        <q-icon
          name="sync"
          size="lg"
          class="absolute-right"
          style="border: 1px solid green; background-color: #dafdba"
           @click="syncAnalysisResultData()"
        />
      </h4>
    </div>
    <div style="margin-bottom: 50px">
      <q-item-section class="text-dark absolute-top-right q-mt-xl q-ml-xl">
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
    </div>
    <div class="container">
      <q-form class="BlFrm" ref="AnalysisForm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span
              ><q-input
                style="width: 55%"
                dense
                outlined
                v-model="analysisResultFromKernelRecPlantForm.date"
                :rules="[required('date')]"
              >
                <template v-slot:append>
                  <q-icon name="event" class="cursor-pointer">
                    <q-popup-proxy
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-date v-model="date">
                        <div class="row items-center justify-end">
                          <q-btn
                            v-close-popup
                            label="Close"
                            color="primary"
                            flat
                          />
                        </div>
                      </q-date>
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>
          </div>
        </div>

        <!-- Quality -->
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Quality</p>
        </div>
        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Sampling Point</th>
                  <th colspan="2">Dry Kernel</th>
                  <th colspan="2">Wet Kernel Ex-Hydro Cyclone</th>
                </tr>
                <tr>
                  <th></th>
                  <th>g</th>
                  <th>%</th>
                  <th>g</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                <!-- sampling weight  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Sampling Weight</p>
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_dry_kernel_g_per
                      "
                      :rules="[
                        requiredRange('sampling_weight_dry_kernel_g_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_wet_kernel_xhc_g_per
                      "
                      :rules="[
                        requiredRange(
                          'sampling_weight_wet_kernel_xhc_g_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- whole kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Whole Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_dry_kernel_g
                      "
                      :rules="[requiredRange('whole_kernel_dry_kernel_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_dry_kernel_per
                      "
                      :rules="[
                        requiredRange('whole_kernel_dry_kernel_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange('whole_kernel_wet_kernel_xhc_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'whole_kernel_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!-- Broken kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Broken Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_dry_kernel_g
                      "
                      :rules="[requiredRange('broken_kernel_dry_kernel_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_dry_kernel_per
                      "
                      :rules="[
                        requiredRange('broken_kernel_dry_kernel_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'broken_kernel_wet_kernel_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'broken_kernel_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!-- Uncreacked Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Uncraked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_dry_kernel_g
                      "
                      :rules="[requiredRange('uncrack_nut_dry_kernel_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_dry_kernel_per
                      "
                      :rules="[
                        requiredRange('uncrack_nut_dry_kernel_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'uncrack_nut_wet_kernel_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'uncrack_nut_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- 1/2 crack Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">1/2 Cracked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_dry_kernel_g
                      "
                      :rules="[requiredRange('hf_crack_nut_dry_kernel_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_dry_kernel_per
                      "
                      :rules="[
                        requiredRange('hf_crack_nut_dry_kernel_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_nut_wet_kernel_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_nut_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Kernel From 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Kernel From 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_dry_kernel_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_dry_kernel_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_dry_kernel_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_dry_kernel_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_wet_kernel_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Stone   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Stone</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_dry_kernel_g
                      "
                      :rules="[requiredRange('stone_dry_kernel_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_dry_kernel_per
                      "
                      :rules="[requiredRange('stone_dry_kernel_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange('stone_wet_kernel_xhc_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange('stone_wet_kernel_xhc_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Free Shell  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Free Shell</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_dry_kernel_g
                      "
                      :rules="[requiredRange('free_shell_dry_kernel_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_dry_kernel_per
                      "
                      :rules="[requiredRange('free_shell_dry_kernel_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange('free_shell_wet_kernel_xhc_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'free_shell_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!--Total Shell & D  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Total Shell and D</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_dry_kernel_g
                      "
                      :rules="[requiredRange('total_shell_and_d_dry_kernel_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_dry_kernel_per
                      "
                      :rules="[
                        requiredRange('total_shell_and_d_dry_kernel_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_wet_kernel_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!--Shell from 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Shell from 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_dry_kernel_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_dry_kernel_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_dry_kernel_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_dry_kernel_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_wet_kernel_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!--Cracking Efficiency -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Cracking Efficiency</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_dry_kernel_g
                      "
                      :rules="[
                        requiredRange('cracking_efficiency_dry_kernel_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_dry_kernel_per
                      "
                      :rules="[
                        requiredRange('cracking_efficiency_dry_kernel_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_wet_kernel_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'cracking_efficiency_wet_kernel_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_wet_kernel_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'cracking_efficiency_wet_kernel_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Sampling Point</th>
                  <th colspan="2">Nut Cracker No-1</th>
                  <th colspan="2">Nut Cracker No-2</th>
                  <th colspan="2">Nut Cracker No-3</th>
                </tr>
                <tr>
                  <th></th>
                  <th>g</th>
                  <th>%</th>
                  <th>g</th>
                  <th>%</th>
                  <th>g</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                <!-- sampling weight  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Sampling Wight</p>
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_nut_cracker_no1
                      "
                      :rules="[
                        requiredRange('sampling_weight_nut_cracker_no1'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_nut_cracker_no2
                      "
                      :rules="[
                        requiredRange('sampling_weight_nut_cracker_no2'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_nut_cracker_no3
                      "
                      :rules="[
                        requiredRange('sampling_weight_nut_cracker_no3'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- whole kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Whole Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_nut_cracker1_g
                      "
                      :rules="[requiredRange('whole_kernel_nut_cracker1_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange('whole_kernel_nut_cracker1_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_nut_cracker2_g
                      "
                      :rules="[requiredRange('whole_kernel_nut_cracker2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange('whole_kernel_nut_cracker2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange('whole_kernel_nut_cracker3_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange('whole_kernel_nut_cracker3_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>                
                </tr>

                <!-- Broken kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Broken Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_nut_cracker1_g
                      "
                      :rules="[
                        requiredRange('broken_kernel_nut_cracker1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange('broken_kernel_nut_cracker1_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_nut_cracker2_g
                      "
                      :rules="[
                        requiredRange('broken_kernel_nut_cracker2_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange('broken_kernel_nut_cracker2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange('broken_kernel_nut_cracker3_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange(
                          'broken_kernel_nut_cracker3_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>               
                 </tr>

                <!-- Uncreacked Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Uncraked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_nut_cracker1_g
                      "
                      :rules="[
                        requiredRange('uncrack_nut_nut_cracker1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange('uncrack_nut_nut_cracker1_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_nut_cracker2_g
                      "
                      :rules="[
                        requiredRange('uncrack_nut_nut_cracker2_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange('uncrack_nut_nut_cracker2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange('uncrack_nut_nut_cracker3_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange(
                          'uncrack_nut_nut_cracker3_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
</tr>
                <!-- 1/2 crack Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">1/2 Cracked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_nut_cracker1_g
                      "
                      :rules="[
                        requiredRange('hf_crack_nut_nut_cracker1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_nut_nut_cracker1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_nut_cracker2_g
                      "
                      :rules="[
                        requiredRange('hf_crack_nut_nut_cracker2_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_nut_nut_cracker2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange('hf_crack_nut_nut_cracker3_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_nut_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_nut_nut_cracker3_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>                </tr>
                <!-- Kernel From 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Kernel From 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_cracker1_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_cracker1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_cracker1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_cracker2_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_cracker2_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_cracker2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_cracker3_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_cracker3_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Stone   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Stone</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_nut_cracker1_g
                      "
                      :rules="[requiredRange('stone_nut_cracker1_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_nut_cracker1_per
                      "
                      :rules="[requiredRange('stone_nut_cracker1_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_nut_cracker2_g
                      "
                      :rules="[requiredRange('stone_nut_cracker2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_nut_cracker2_per
                      "
                      :rules="[requiredRange('stone_nut_cracker2_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_nut_cracker3_g
                      "
                      :rules="[requiredRange('stone_nut_cracker3_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange('stone_nut_cracker3_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>                </tr>
                <!-- Free Shell  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Free Shell</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_nut_cracker1_g
                      "
                      :rules="[requiredRange('free_shell_nut_cracker1_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange('free_shell_nut_cracker1_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_nut_cracker2_g
                      "
                      :rules="[requiredRange('free_shell_nut_cracker2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange('free_shell_nut_cracker2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_nut_cracker3_g
                      "
                      :rules="[requiredRange('free_shell_nut_cracker3_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange('free_shell_nut_cracker3_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>                
                </tr>
                <!--Total Shell & D  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Total Shell and D</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_nut_cracker1_g
                      "
                      :rules="[
                        requiredRange('total_shell_and_d_nut_cracker1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_nut_cracker1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_nut_cracker2_g
                      "
                      :rules="[
                        requiredRange('total_shell_and_d_nut_cracker2_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_nut_cracker2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange('total_shell_and_d_nut_cracker3_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_nut_cracker3_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>                
                </tr>
                <!--Shell from 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Shell from 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_cracker1_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_cracker1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_cracker1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_cracker2_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_cracker2_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_cracker2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_cracker3_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_cracker3_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!--Cracking Efficiency -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Cracking Efficiency</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_nut_cracker1_g
                      "
                      :rules="[
                        requiredRange('cracking_efficiency_nut_cracker1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_nut_cracker1_per
                      "
                      :rules="[
                        requiredRange(
                          'cracking_efficiency_nut_cracker1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_nut_cracker2_g
                      "
                      :rules="[
                        requiredRange('cracking_efficiency_nut_cracker2_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_nut_cracker2_per
                      "
                      :rules="[
                        requiredRange(
                          'cracking_efficiency_nut_cracker2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_nut_cracker3_g
                      "
                      :rules="[
                        requiredRange(
                          'cracking_efficiency_nut_cracker3_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.cracking_efficiency_nut_cracker3_per
                      "
                      :rules="[
                        requiredRange(
                          'cracking_efficiency_nut_cracker3_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Losses -->
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Losses</p>
        </div>

        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Sampling Point</th>
                  <th colspan="2">Fibre Cyclone</th>
                  <th colspan="2">Ex. L.T.D.S. No-1</th>
                </tr>
                <tr>
                  <th></th>
                  <th>g</th>
                  <th>%</th>
                  <th>g</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                <!-- sampling weight  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Sampling Wight</p>
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_fibre_cyclone_g_per
                      "
                      :rules="[
                        requiredRange('sampling_weight_fibre_cyclone_g_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_ex_ltds_no1_g_per
                      "
                      :rules="[
                        requiredRange(
                          'sampling_weight_ex_ltds_no1_g_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- whole kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Whole Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_fibre_g
                      "
                      :rules="[requiredRange('whole_kernel_fibre_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_fibre_per
                      "
                      :rules="[
                        requiredRange('whole_kernel_fibre_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange('whole_kernel_ex_ltds_no1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'whole_kernel_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!-- Broken kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Broken Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_fibre_g
                      "
                      :rules="[requiredRange('broken_kernel_fibre_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_fibre_per
                      "
                      :rules="[
                        requiredRange('broken_kernel_fibre_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange(
                          'broken_kernel_ex_ltds_no1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'broken_kernel_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!-- Uncreacked Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Uncraked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_fibre_g
                      "
                      :rules="[requiredRange('uncrack_nut_fibre_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_fibre_per
                      "
                      :rules="[
                        requiredRange('uncrack_nut_fibre_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange(
                          'uncrack_nut_ex_ltds_no1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'uncrack_nut_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- 1/2 crack Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">1/2 Cracked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_fibre_g
                      "
                      :rules="[requiredRange('hf_crack_fibre_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_fibre_per
                      "
                      :rules="[
                        requiredRange('hf_crack_fibre_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_ex_ltds_no1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Kernel From 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Kernel From 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_fibre_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_fibre_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_fibre_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_fibre_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Stone   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Stone</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_fibre_g
                      "
                      :rules="[requiredRange('stone_fibre_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_fibre_per
                      "
                      :rules="[requiredRange('stone_fibre_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange('stone_ex_ltds_no1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange('stone_ex_ltds_no1_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Free Shell  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Free Shell</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_fibre_g
                      "
                      :rules="[requiredRange('free_shell_fibre_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_fibre_per
                      "
                      :rules="[requiredRange('free_shell_fibre_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange('free_shell_ex_ltds_no1_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'free_shell_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!--Total Shell & D  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Total Shell and D</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_fibre_g
                      "
                      :rules="[requiredRange('total_shell_and_d_fibre_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_fibre_per
                      "
                      :rules="[
                        requiredRange('total_shell_and_d_fibre_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_ex_ltds_no1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!--Shell from 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Shell from 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_fibre_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_fibre_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_fibre_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_fibre_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_ex_ltds_no1_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_ex_ltds_no1_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_ex_ltds_no1_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_ex_ltds_no1_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Sampling Point</th>
                  <th colspan="2">Ex. L.T.D.S. No-2</th>
                  <th colspan="2">Wet Shell Ex-Hydrocyclone</th>
                </tr>
                <tr>
                  <th></th>
                  <th>g</th>
                  <th>%</th>
                  <th>g</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                <!-- sampling weight  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Sampling Wight</p>
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_ex_ltds_no2_g_per
                      "
                      :rules="[
                        requiredRange('sampling_weight_ex_ltds_no2_g_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td colspan="2">
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.sampling_weight_wet_shell_xhc_g_per
                      "
                      :rules="[
                        requiredRange(
                          'sampling_weight_wet_shell_xhc_g_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- whole kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Whole Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_ex_ltds_no2_g
                      "
                      :rules="[requiredRange('whole_kernel_ex_ltds_no2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange('whole_kernel_ex_ltds_no2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange('whole_kernel_wet_shell_xhc_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.whole_kernel_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'whole_kernel_wet_shell_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!-- Broken kernel   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Broken Kernel</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_ex_ltds_no2_g
                      "
                      :rules="[requiredRange('broken_kernel_ex_ltds_no2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange('broken_kernel_ex_ltds_no2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'broken_kernel_wet_shell_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.broken_kernel_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'broken_kernel_wet_shell_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>

                <!-- Uncreacked Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Uncraked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_ex_ltds_no2_g
                      "
                      :rules="[requiredRange('uncrack_nut_ex_ltds_no2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange('uncrack_nut_ex_ltds_no2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'uncrack_nut_wet_shell_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.uncrack_nut_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'uncrack_nut_wet_shell_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- 1/2 crack Nut   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">1/2 Cracked Nut</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_ex_ltds_no2_g
                      "
                      :rules="[requiredRange('hf_crack_ex_ltds_no2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange('hf_crack_ex_ltds_no2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_wet_shell_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.hf_crack_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'hf_crack_wet_shell_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Kernel From 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Kernel From 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Stone   -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Stone</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_ex_ltds_no2_g
                      "
                      :rules="[requiredRange('stone_ex_ltds_no2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_ex_ltds_no2_per
                      "
                      :rules="[requiredRange('stone_ex_ltds_no2_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange('stone_wet_shell_xhc_g'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.stone_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange('stone_wet_shell_xhc_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- Free Shell  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Free Shell</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_ex_ltds_no2_g
                      "
                      :rules="[requiredRange('free_shell_ex_ltds_no2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange(
                          'free_shell_ex_ltds_no2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_wet_shell_xhc_g
                      "
                      :rules="[requiredRange('free_shell_wet_shell_xhc_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.free_shell_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange('free_shell_wet_shell_xhc_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                 
                </tr>
                <!--Total Shell & D  -->
                <tr>
                  <td>
                    <p class="text-center fa-w">Total Shell and D</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_ex_ltds_no2_g
                      "
                      :rules="[requiredRange('total_shell_and_d_ex_ltds_no2_g')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange('total_shell_and_d_ex_ltds_no2_per'),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_wet_shell_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.total_shell_and_d_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'total_shell_and_d_wet_shell_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!--Shell from 1/2 Cracked -->
                <tr>
                  <td>
                    <p class="text-center fa-w">
                      Shell from 1/2 Cracked + Uncrack Nut
                    </p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_ex_ltds_no2_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_ex_ltds_no2_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_ex_ltds_no2_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_ex_ltds_no2_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_wet_shell_xhc_g
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_wet_shell_xhc_g'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="
                        analysisResultFromKernelRecPlantForm.shell_from_hf_pl_un_crack_nut_wet_shell_xhc_per
                      "
                      :rules="[
                        requiredRange(
                          'shell_from_hf_pl_un_crack_nut_wet_shell_xhc_per'
                        ),
                      ]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

  


        <!-- Perss Cake Analysis -->
        <div class="subtitle" style="margin-top: 20px">
          <p class="text-center q-mt-sm">Press Cake Analysis</p>
        </div>

        <div class="flex flex-center">
          <div class="input-feilds q-ml-sm q-mt-md q-mr-sm">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>Press Cake Analysis</th>
                  <th>Sample Weight</th>
                  <th>Nut(gm)</th>
                  <th>%</th>
                  <th>Fibre</th>
                  <th>%</th>
                  <th>Broken</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                <!-- screw press one -->
                <tr>
                    <td>
                    <p class="text-center fa-w">Screw Press No.1</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no1_sample_weight"
                      :rules="[requiredRange('screw_press_no1_sample_weight')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no1_nut_gm"
                      :rules="[requiredRange('screw_press_no1_nut_gm')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no1_nut_per"
                      :rules="[requiredRange('screw_press_no1_nut_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no1_fibre"
                      :rules="[requiredRange('screw_press_no1_fibre')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no1_fibre_per"
                      :rules="[requiredRange('screw_press_no1_fibre_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no1_broken"
                      :rules="[requiredRange('screw_press_no1_broken')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no1_broken_per"
                      :rules="[requiredRange('screw_press_no1_broken_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- screw press two -->
                <tr>
                    <td>
                    <p class="text-center fa-w">Screw Press No.2</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no2_sample_weight"
                      :rules="[requiredRange('screw_press_no2_sample_weight')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no2_nut_gm"
                      :rules="[requiredRange('screw_press_no2_nut_gm')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no2_nut_per"
                      :rules="[requiredRange('screw_press_no2_nut_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no2_fibre"
                      :rules="[requiredRange('screw_press_no2_fibre')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no2_fibre_per"
                      :rules="[requiredRange('screw_press_no2_fibre_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no2_broken"
                      :rules="[requiredRange('screw_press_no2_broken')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no2_broken_per"
                      :rules="[requiredRange('screw_press_no2_broken_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                <!-- screw press three -->
                <tr>
                    <td>
                    <p class="text-center fa-w">Screw Press No.3</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no3_sample_weight"
                      :rules="[requiredRange('screw_press_no3_sample_weight')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no3_nut_gm"
                      :rules="[requiredRange('screw_press_no3_nut_gm')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no3_nut_per"
                      :rules="[requiredRange('screw_press_no3_nut_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no3_fibre"
                      :rules="[requiredRange('screw_press_no3_fibre')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no3_fibre_per"
                      :rules="[requiredRange('screw_press_no3_fibre_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no3_broken"
                      :rules="[requiredRange('screw_press_no3_broken')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no3_broken_per"
                      :rules="[requiredRange('screw_press_no3_broken_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                 <!-- screw press four -->
                 <tr>
                    <td>
                    <p class="text-center fa-w">Screw Press No.4</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_four_sample_weight"
                      :rules="[requiredRange('screw_press_no_four_sample_weight')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_four_nut_gm"
                      :rules="[requiredRange('screw_press_no_four_nut_gm')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_four_nut_per"
                      :rules="[requiredRange('screw_press_no_four_nut_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_four_fibre"
                      :rules="[requiredRange('screw_press_no_four_fibre')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_four_fibre_per"
                      :rules="[requiredRange('screw_press_no_four_fibre_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_four_broken"
                      :rules="[requiredRange('screw_press_no_four_broken')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_four_broken_per"
                      :rules="[requiredRange('screw_press_no_four_broken_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
                 <!-- screw press five -->
                 <tr>
                    <td>
                    <p class="text-center fa-w">Screw Press No.5</p>
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_five_sample_weight"
                      :rules="[requiredRange('screw_press_no_five_sample_weight')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_five_nut_gm"
                      :rules="[requiredRange('screw_press_no_five_nut_gm')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_five_nut_per"
                      :rules="[requiredRange('screw_press_no_five_nut_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_five_fibre"
                      :rules="[requiredRange('screw_press_no_five_fibre')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_five_fibre_per"
                      :rules="[requiredRange('screw_press_no_five_fibre_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_five_broken"
                      :rules="[requiredRange('screw_press_no_five_broken')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                  <td>
                    <q-input
                      style=""
                      dense
                      v-model="analysisResultFromKernelRecPlantForm.screw_press_no_five_broken_per"
                      :rules="[requiredRange('screw_press_no_five_broken_per')]"
                      type="number"
                      outlined
                      label="Input"
                      :min="0"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="input-feilds q-mt-md">
          <span class="input-text" style="width: 100px">Remarks : </span>
          <div style="width: 70%; margin-left: 28px">
            <q-input
              outlined
              dense
              v-model="analysisResultFromKernelRecPlantForm.remarks"
              type="textarea"
              float-label="Textarea"
              :max-height="10"
              :min-rows="2"
            />
          </div>
        </div>
        <div class="btns">
          <q-btn
            @click="analysisResultFromKernelRecPlantFormOnSubmit"
            class="q-pa-sm"
            color="primary"
            label="Submit"
          />
          <q-btn
            @click="analysisResultFromKernelRecPlantFormOnReset"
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

            <div class="text-h6">Manual Analysis Result From Kernel Recoverty Plant Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/AnalysisReportFromKernelRecoveryPlant.pdf"
              class="wrapper"
              frameborder="1"
              width="100%"
              height="820px"
            ></iframe>
          </div>
        </q-card>
      </q-layout> 
    </q-dialog>
  </q-page>
</template>
<script>
import validations from "src/helpers/validations";
import { date, Notify } from "quasar";
import { mapActions } from "vuex";
export default {
  data() {
    return {
      name: "AnalysisResultFromKernelRecoveryPlant",
      ...validations,
      date: "",
      analysisResultFromKernelRecPlantForm: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        //Sampling Weight
        sampling_weight_dry_kernel_g_per: "",
        sampling_weight_wet_kernel_xhc_g_per: "",

        sampling_weight_nut_cracker_no1: "",
        sampling_weight_nut_cracker_no2: "",
        sampling_weight_nut_cracker_no3: "",

        //whole kernel
        whole_kernel_dry_kernel_g: "",
        whole_kernel_dry_kernel_per: "",
        whole_kernel_wet_kernel_xhc_g: "",
        whole_kernel_wet_kernel_xhc_per: "",

        whole_kernel_nut_cracker1_g: "",
        whole_kernel_nut_cracker1_per: "",
        whole_kernel_nut_cracker2_g: "",
        whole_kernel_nut_cracker2_per: "",
        whole_kernel_nut_cracker3_g: "",
        whole_kernel_nut_cracker3_per: "",

        //broken kernel
        broken_kernel_dry_kernel_g: "",
        broken_kernel_dry_kernel_per: "",
        broken_kernel_wet_kernel_xhc_g: "",
        broken_kernel_wet_kernel_xhc_per: "",

        broken_kernel_nut_cracker1_g: "",
        broken_kernel_nut_cracker1_per: "",
        broken_kernel_nut_cracker2_g: "",
        broken_kernel_nut_cracker2_per: "",
        broken_kernel_nut_cracker3_g: "",
        broken_kernel_nut_cracker3_per: "",

         // ---------------------------------------------

        //Uncrack nut
        uncrack_nut_dry_kernel_g: "",
        uncrack_nut_dry_kernel_per: "",
        uncrack_nut_wet_kernel_xhc_g: "",
        uncrack_nut_wet_kernel_xhc_per: "",

        uncrack_nut_nut_cracker1_g: "",
        uncrack_nut_nut_cracker1_per: "",
        uncrack_nut_nut_cracker2_g: "",
        uncrack_nut_nut_cracker2_per: "",
        uncrack_nut_nut_cracker3_g: "",
        uncrack_nut_nut_cracker3_per: "",

        // hf crack nut
        hf_crack_nut_dry_kernel_g: "",
        hf_crack_nut_dry_kernel_per: "",
        hf_crack_nut_wet_kernel_xhc_g: "",
        hf_crack_nut_wet_kernel_xhc_per: "",

        hf_crack_nut_nut_cracker1_g: "",
        hf_crack_nut_nut_cracker1_per: "",
        hf_crack_nut_nut_cracker2_g: "",
        hf_crack_nut_nut_cracker2_per: "",
        hf_crack_nut_nut_cracker3_g: "",
        hf_crack_nut_nut_cracker3_per: "",

        //Kernel from_hf_pl_un_crack
        kernel_from_hf_pls_un_crack_dry_kernel_g: "",
        kernel_from_hf_pls_un_crack_dry_kernel_per: "",
        kernel_from_hf_pls_un_crack_wet_kernel_xhc_g: "",
        kernel_from_hf_pls_un_crack_wet_kernel_xhc_per: "",

        kernel_from_hf_pls_un_crack_nut_cracker1_g: "",
        kernel_from_hf_pls_un_crack_nut_cracker1_per: "",
        kernel_from_hf_pls_un_crack_nut_cracker2_g: "",
        kernel_from_hf_pls_un_crack_nut_cracker2_per: "",
        kernel_from_hf_pls_un_crack_nut_cracker3_g: "",
        kernel_from_hf_pls_un_crack_nut_cracker3_per: "",

        //---------------------------------------------
        //stone162
        stone_dry_kernel_g: "",
        stone_dry_kernel_per: "",
        stone_wet_kernel_xhc_g: "",
        stone_wet_kernel_xhc_per: "",

        stone_nut_cracker1_g: "",
        stone_nut_cracker1_per: "",
        stone_nut_cracker2_g: "",
        stone_nut_cracker2_per: "",
        stone_nut_cracker3_g: "",
        stone_nut_cracker3_per: "",

        //free_shell
        free_shell_dry_kernel_g: "",
        free_shell_dry_kernel_per: "",
        free_shell_wet_kernel_xhc_g: "",
        free_shell_wet_kernel_xhc_per: "",

        free_shell_nut_cracker1_g: "",
        free_shell_nut_cracker1_per: "",
        free_shell_nut_cracker2_g: "",
        free_shell_nut_cracker2_per: "",
        free_shell_nut_cracker3_g: "",
        free_shell_nut_cracker3_per: "",

        //total_shell_and_d
        total_shell_and_d_dry_kernel_g: "",
        total_shell_and_d_dry_kernel_per: "",
        total_shell_and_d_wet_kernel_xhc_g: "",
        total_shell_and_d_wet_kernel_xhc_per: "",

        total_shell_and_d_nut_cracker1_g: "",
        total_shell_and_d_nut_cracker1_per: "",
        total_shell_and_d_nut_cracker2_g: "",
        total_shell_and_d_nut_cracker2_per: "",
        total_shell_and_d_nut_cracker3_g: "",
        total_shell_and_d_nut_cracker3_per: "",

        //shell_from_hf_pl_un_crack
        shell_from_hf_pl_un_crack_dry_kernel_g: "",
        shell_from_hf_pl_un_crack_dry_kernel_per: "",
        shell_from_hf_pl_un_crack_wet_kernel_xhc_g: "",
        shell_from_hf_pl_un_crack_wet_kernel_xhc_per: "",

        shell_from_hf_pl_un_crack_nut_cracker1_g: "",
        shell_from_hf_pl_un_crack_nut_cracker1_per: "",
        shell_from_hf_pl_un_crack_nut_cracker2_g: "",
        shell_from_hf_pl_un_crack_nut_cracker2_per: "",
        shell_from_hf_pl_un_crack_nut_cracker3_g: "",
        shell_from_hf_pl_un_crack_nut_cracker3_per: "",

        //cracking_efficiency122
        cracking_efficiency_dry_kernel_g: "",
        cracking_efficiency_dry_kernel_per: "",
        cracking_efficiency_wet_kernel_xhc_g: "",
        cracking_efficiency_wet_kernel_xhc_per: "",
// hundread 100
        cracking_efficiency_nut_cracker1_g: "",
        cracking_efficiency_nut_cracker1_per: "",
        cracking_efficiency_nut_cracker2_g: "",
        cracking_efficiency_nut_cracker2_per: "",
        cracking_efficiency_nut_cracker3_g: "",
        cracking_efficiency_nut_cracker3_per: "",

        // --------------------------------------------//
        // Losses
        //Sampling Weight
        sampling_weight_fibre_cyclone_g_per: "",
        sampling_weight_ex_ltds_no1_g_per: "",
        
        sampling_weight_ex_ltds_no2_g_per: "",
        sampling_weight_wet_shell_xhc_g_per: "",

        //whole kernel
        whole_kernel_fibre_g: "",
        whole_kernel_fibre_per: "",
        whole_kernel_ex_ltds_no1_g: "",
        whole_kernel_ex_ltds_no1_per: "",
       
        whole_kernel_ex_ltds_no2_g: "",
        whole_kernel_ex_ltds_no2_per: "",
        whole_kernel_wet_shell_xhc_g: "",
        whole_kernel_wet_shell_xhc_per: "",

        //broken kernel
        broken_kernel_fibre_g: "",
        broken_kernel_fibre_per: "",
        broken_kernel_ex_ltds_no1_g: "",
        broken_kernel_ex_ltds_no1_per: "",

        broken_kernel_ex_ltds_no2_g: "",
        broken_kernel_ex_ltds_no2_per: "",
        broken_kernel_wet_shell_xhc_g: "",
        broken_kernel_wet_shell_xhc_per: "",

        //Uncrack nut

        uncrack_nut_fibre_g: "",
        uncrack_nut_fibre_per: "",
        uncrack_nut_ex_ltds_no1_g: "",
        uncrack_nut_ex_ltds_no1_per: "",
// 130
        uncrack_nut_ex_ltds_no2_g: "",
        uncrack_nut_ex_ltds_no2_per: "",
        uncrack_nut_wet_shell_xhc_g: "",
        uncrack_nut_wet_shell_xhc_per:"",
       

        // hf crack nut
        hf_crack_fibre_g: "",
        hf_crack_fibre_per: "",
        hf_crack_ex_ltds_no1_g: "",
        hf_crack_ex_ltds_no1_per: "",

        hf_crack_ex_ltds_no2_g: "",
        hf_crack_ex_ltds_no2_per: "",
        hf_crack_wet_shell_xhc_g: "",
        hf_crack_wet_shell_xhc_per:"",

        //Kernel from_hf_pl_un_crack
        kernel_from_hf_pls_un_crack_nut_fibre_g: "",
        kernel_from_hf_pls_un_crack_nut_fibre_per: "",
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_g: "",
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_per: "",
       
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_g: "",
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_per: "",
        kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_g: "",
        kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_per:"",
// 150 counted
        // -------------------------------------------
        //stone
        
        stone_fibre_g: "",
        stone_fibre_per: "",
        stone_ex_ltds_no1_g: "",
        stone_ex_ltds_no1_per: "",

        stone_ex_ltds_no2_g: "",
        stone_ex_ltds_no2_per: "",
        stone_wet_shell_xhc_g: "",
        stone_wet_shell_xhc_per:"",

        //free_shell156
        
        free_shell_fibre_g: "",
        free_shell_fibre_per: "",
        free_shell_ex_ltds_no1_g: "",
        free_shell_ex_ltds_no1_per: "",

        free_shell_ex_ltds_no2_g: "",
        free_shell_ex_ltds_no2_per: "",
        free_shell_wet_shell_xhc_g: "",
        free_shell_wet_shell_xhc_per:"",

        //total_shell_and_d
        total_shell_and_d_fibre_g: "",
        total_shell_and_d_fibre_per: "",
        total_shell_and_d_ex_ltds_no1_g: "",
        total_shell_and_d_ex_ltds_no1_per: "",
    
        total_shell_and_d_ex_ltds_no2_g: "",
        total_shell_and_d_ex_ltds_no2_per: "",
        total_shell_and_d_wet_shell_xhc_g: "",
        total_shell_and_d_wet_shell_xhc_per:"",

        //shell_from_hf_pl_un_crack
       
        shell_from_hf_pl_un_crack_nut_fibre_g: "",
        shell_from_hf_pl_un_crack_nut_fibre_per: "",
        shell_from_hf_pl_un_crack_nut_ex_ltds_no1_g: "",
        shell_from_hf_pl_un_crack_nut_ex_ltds_no1_per: "",
        
        shell_from_hf_pl_un_crack_nut_ex_ltds_no2_g: "",
        shell_from_hf_pl_un_crack_nut_ex_ltds_no2_per: "",
        shell_from_hf_pl_un_crack_nut_wet_shell_xhc_g: "",
        shell_from_hf_pl_un_crack_nut_wet_shell_xhc_per:"",
// 182 counted
        // ----------------------

        // Press Cake Analysis table180
        screw_press_no1_sample_weight:"",
        screw_press_no1_nut_gm:"",
        screw_press_no1_nut_per:"",
        screw_press_no1_fibre:"",
        screw_press_no1_fibre_per:"",
        screw_press_no1_broken:"",
        screw_press_no1_broken_per:"",
        
        screw_press_no2_sample_weight:"",
        screw_press_no2_nut_gm:"",
        screw_press_no2_nut_per:"",
        screw_press_no2_fibre:"",
        screw_press_no2_fibre_per:"",
        screw_press_no2_broken:"",
        screw_press_no2_broken_per:"",

        screw_press_no3_sample_weight:"",
        screw_press_no3_nut_gm:"",
        screw_press_no3_nut_per:"",
        screw_press_no3_fibre:"",
        screw_press_no3_fibre_per:"",
        screw_press_no3_broken:"",
        screw_press_no3_broken_per:"",

        screw_press_no_four_sample_weight:"",
        screw_press_no_four_nut_gm:"",
        screw_press_no_four_nut_per:"",
        screw_press_no_four_fibre:"",
        screw_press_no_four_fibre_per:"",
        screw_press_no_four_broken:"",
        screw_press_no_four_broken_per:"",

        screw_press_no_five_sample_weight:"",
        screw_press_no_five_nut_gm:"",
        screw_press_no_five_nut_per:"",
        screw_press_no_five_fibre:"",
        screw_press_no_five_fibre_per:"",
        screw_press_no_five_broken:"",
        screw_press_no_five_broken_per:"",

        remarks:"",


      },
      maximizedToggle: true,
      visible: false,
      small: false,
      showMillDoc: false,
    };
  },
  async created() {
    this.UserInfo = this.GetUserInfo();
    this.db = await this.initDB();
    // this.initDB().then((db) => {
    //   this.db = db;
    // });
  },

  methods: {
    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncAnalysisResultFormData"]),
    async syncAnalysisResultData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncAnalysisResultFormData();
    },

    async analysisResultFromKernelRecPlantFormOnSubmit() {
      let user=JSON.parse(localStorage.getItem('userDetails'))
      const validate = await this.$refs.AnalysisForm.validate();
      const TotalAnalysisResultFromKernelDetails = {...this.analysisResultFromKernelRecPlantForm,...user}

      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/analysisResultFormKernelLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(TotalAnalysisResultFromKernelDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ Analysis Result Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                // this.analysisResultFromKernelRecPlantFormOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ Log Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                // this.analysisResultFromKernelRecPlantFormOnReset();
              }
            } else {
              this.AnalysisResultFromKernelDataSaveToIndexedDB(TotalAnalysisResultFromKernelDetails);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            // this.analysisResultFromKernelRecPlantFormOnReset();
          }
        } else {
          Notify.create({
            message: "Please fill the form properly",
            color: "negative",
            timeout: 2000,
            position: "top",
          });
        }
    },

    analysisResultFromKernelRecPlantFormOnReset() {
      this.analysisResultFromKernelRecPlantForm = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        //Sampling Weight
        sampling_weight_dry_kernel_g_per: "",
        sampling_weight_wet_kernel_xhc_g_per: "",

        sampling_weight_nut_cracker_no1: "",
        sampling_weight_nut_cracker_no2: "",
        sampling_weight_nut_cracker_no3: "",

        //whole kernel
        whole_kernel_dry_kernel_g: "",
        whole_kernel_dry_kernel_per: "",
        whole_kernel_wet_kernel_xhc_g: "",
        whole_kernel_wet_kernel_xhc_per: "",

        whole_kernel_nut_cracker1_g: "",
        whole_kernel_nut_cracker1_per: "",
        whole_kernel_nut_cracker2_g: "",
        whole_kernel_nut_cracker2_per: "",
        whole_kernel_nut_cracker3_g: "",
        whole_kernel_nut_cracker3_per: "",

        //broken kernel
        broken_kernel_dry_kernel_g: "",
        broken_kernel_dry_kernel_per: "",
        broken_kernel_wet_kernel_xhc_g: "",
        broken_kernel_wet_kernel_xhc_per: "",

        broken_kernel_nut_cracker1_g: "",
        broken_kernel_nut_cracker1_per: "",
        broken_kernel_nut_cracker2_g: "",
        broken_kernel_nut_cracker2_per: "",
        broken_kernel_nut_cracker3_g: "",
        broken_kernel_nut_cracker3_per: "",

        //Uncrack nut
        uncrack_nut_dry_kernel_g: "",
        uncrack_nut_dry_kernel_per: "",
        uncrack_nut_wet_kernel_xhc_g: "",
        uncrack_nut_wet_kernel_xhc_per: "",

        uncrack_nut_nut_cracker1_g: "",
        uncrack_nut_nut_cracker1_per: "",
        uncrack_nut_nut_cracker2_g: "",
        uncrack_nut_nut_cracker2_per: "",
        uncrack_nut_nut_cracker3_g: "",
        uncrack_nut_nut_cracker3_per: "",

        // hf crack nut
        hf_crack_nut_dry_kernel_g: "",
        hf_crack_nut_dry_kernel_per: "",
        hf_crack_nut_wet_kernel_xhc_g: "",
        hf_crack_nut_wet_kernel_xhc_per: "",

        hf_crack_nut_nut_cracker1_g: "",
        hf_crack_nut_nut_cracker1_per: "",
        hf_crack_nut_nut_cracker2_g: "",
        hf_crack_nut_nut_cracker2_per: "",
        hf_crack_nut_nut_cracker3_g: "",
        hf_crack_nut_nut_cracker3_per: "",

        //Kernel from_hf_pl_un_crack
        kernel_from_hf_pls_un_crack_dry_kernel_g: "",
        kernel_from_hf_pls_un_crack_dry_kernel_per: "",
        kernel_from_hf_pls_un_crack_wet_kernel_xhc_g: "",
        kernel_from_hf_pls_un_crack_wet_kernel_xhc_per: "",

        kernel_from_hf_pls_un_crack_nut_cracker1_g: "",
        kernel_from_hf_pls_un_crack_nut_cracker1_per: "",
        kernel_from_hf_pls_un_crack_nut_cracker2_g: "",
        kernel_from_hf_pls_un_crack_nut_cracker2_per: "",
        kernel_from_hf_pls_un_crack_nut_cracker3_g: "",
        kernel_from_hf_pls_un_crack_nut_cracker3_per: "",

        //stone
        stone_dry_kernel_g: "",
        stone_dry_kernel_per: "",
        stone_wet_kernel_xhc_g: "",
        stone_wet_kernel_xhc_per: "",

        stone_nut_cracker1_g: "",
        stone_nut_cracker1_per: "",
        stone_nut_cracker2_g: "",
        stone_nut_cracker2_per: "",
        stone_nut_cracker3_g: "",
        stone_nut_cracker3_per: "",

        //free_shell
        free_shell_dry_kernel_g: "",
        free_shell_dry_kernel_per: "",
        free_shell_wet_kernel_xhc_g: "",
        free_shell_wet_kernel_xhc_per: "",

        free_shell_nut_cracker1_g: "",
        free_shell_nut_cracker1_per: "",
        free_shell_nut_cracker2_g: "",
        free_shell_nut_cracker2_per: "",
        free_shell_nut_cracker3_g: "",
        free_shell_nut_cracker3_per: "",

        //total_shell_and_d
        total_shell_and_d_dry_kernel_g: "",
        total_shell_and_d_dry_kernel_per: "",
        total_shell_and_d_wet_kernel_xhc_g: "",
        total_shell_and_d_wet_kernel_xhc_per: "",

        total_shell_and_d_nut_cracker1_g: "",
        total_shell_and_d_nut_cracker1_per: "",
        total_shell_and_d_nut_cracker2_g: "",
        total_shell_and_d_nut_cracker2_per: "",
        total_shell_and_d_nut_cracker3_g: "",
        total_shell_and_d_nut_cracker3_per: "",

        //shell_from_hf_pl_un_crack
        shell_from_hf_pl_un_crack_dry_kernel_g: "",
        shell_from_hf_pl_un_crack_dry_kernel_per: "",
        shell_from_hf_pl_un_crack_wet_kernel_xhc_g: "",
        shell_from_hf_pl_un_crack_wet_kernel_xhc_per: "",

        shell_from_hf_pl_un_crack_nut_cracker1_g: "",
        shell_from_hf_pl_un_crack_nut_cracker1_per: "",
        shell_from_hf_pl_un_crack_nut_cracker2_g: "",
        shell_from_hf_pl_un_crack_nut_cracker2_per: "",
        shell_from_hf_pl_un_crack_nut_cracker3_g: "",
        shell_from_hf_pl_un_crack_nut_cracker3_per: "",

        //cracking_efficiency
        cracking_efficiency_dry_kernel_g: "",
        cracking_efficiency_dry_kernel_per: "",
        cracking_efficiency_wet_kernel_xhc_g: "",
        cracking_efficiency_wet_kernel_xhc_per: "",

        cracking_efficiency_nut_cracker1_g: "",
        cracking_efficiency_nut_cracker1_per: "",
        cracking_efficiency_nut_cracker2_g: "",
        cracking_efficiency_nut_cracker2_per: "",
        cracking_efficiency_nut_cracker3_g: "",
        cracking_efficiency_nut_cracker3_per: "",

        // --------------------------------------------//
        // Losses
        //Sampling Weight
        sampling_weight_fibre_cyclone_g_per: "",
        sampling_weight_ex_ltds_no1_g_per: "",
        
        sampling_weight_ex_ltds_no2_g_per: "",
        sampling_weight_wet_shell_xhc_g_per: "",

        //whole kernel
        whole_kernel_fibre_g: "",
        whole_kernel_fibre_per: "",
        whole_kernel_ex_ltds_no1_g: "",
        whole_kernel_ex_ltds_no1_per: "",
       
        whole_kernel_ex_ltds_no2_g: "",
        whole_kernel_ex_ltds_no2_per: "",
        whole_kernel_wet_shell_xhc_g: "",
        whole_kernel_wet_shell_xhc_per: "",

        //broken kernel
        broken_kernel_fibre_g: "",
        broken_kernel_fibre_per: "",
        broken_kernel_ex_ltds_no1_g: "",
        broken_kernel_ex_ltds_no1_per: "",

        broken_kernel_ex_ltds_no2_g: "",
        broken_kernel_ex_ltds_no2_per: "",
        broken_kernel_wet_shell_xhc_g: "",
        broken_kernel_wet_shell_xhc_per: "",

        //Uncrack nut

        uncrack_nut_fibre_g: "",
        uncrack_nut_fibre_per: "",
        uncrack_nut_ex_ltds_no1_g: "",
        uncrack_nut_ex_ltds_no1_per: "",

        uncrack_nut_ex_ltds_no2_g: "",
        uncrack_nut_ex_ltds_no2_per: "",
        uncrack_nut_wet_shell_xhc_g: "",
        uncrack_nut_wet_shell_xhc_per:"",
       

        // hf crack nut
        hf_crack_fibre_g: "",
        hf_crack_fibre_per: "",
        hf_crack_ex_ltds_no1_g: "",
        hf_crack_ex_ltds_no1_per: "",

        hf_crack_ex_ltds_no2_g: "",
        hf_crack_ex_ltds_no2_per: "",
        hf_crack_wet_shell_xhc_g: "",
        hf_crack_wet_shell_xhc_per:"",

        //Kernel from_hf_pl_un_crack
        kernel_from_hf_pls_un_crack_nut_fibre_g: "",
        kernel_from_hf_pls_un_crack_nut_fibre_per: "",
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_g: "",
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_per: "",
       
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_g: "",
        kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_per: "",
        kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_g: "",
        kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_per:"",

        //stone
        
        stone_fibre_g: "",
        stone_fibre_per: "",
        stone_ex_ltds_no1_g: "",
        stone_ex_ltds_no1_per: "",

        stone_ex_ltds_no2_g: "",
        stone_ex_ltds_no2_per: "",
        stone_wet_shell_xhc_g: "",
        stone_wet_shell_xhc_per:"",

        //free_shell
        
        free_shell_fibre_g: "",
        free_shell_fibre_per: "",
        free_shell_ex_ltds_no1_g: "",
        free_shell_ex_ltds_no1_per: "",

        free_shell_ex_ltds_no2_g: "",
        free_shell_ex_ltds_no2_per: "",
        free_shell_wet_shell_xhc_g: "",
        free_shell_wet_shell_xhc_per:"",

        //total_shell_and_d
        total_shell_and_d_fibre_g: "",
        total_shell_and_d_fibre_per: "",
        total_shell_and_d_ex_ltds_no1_g: "",
        total_shell_and_d_ex_ltds_no1_per: "",
    
        total_shell_and_d_ex_ltds_no2_g: "",
        total_shell_and_d_ex_ltds_no2_per: "",
        total_shell_and_d_wet_shell_xhc_g: "",
        total_shell_and_d_wet_shell_xhc_per:"",

        //shell_from_hf_pl_un_crack
       
        shell_from_hf_pl_un_crack_nut_fibre_g: "",
        shell_from_hf_pl_un_crack_nut_fibre_per: "",
        shell_from_hf_pl_un_crack_nut_ex_ltds_no1_g: "",
        shell_from_hf_pl_un_crack_nut_ex_ltds_no1_per: "",
        
        shell_from_hf_pl_un_crack_nut_ex_ltds_no2_g: "",
        shell_from_hf_pl_un_crack_nut_ex_ltds_no2_per: "",
        shell_from_hf_pl_un_crack_nut_wet_shell_xhc_g: "",
        shell_from_hf_pl_un_crack_nut_wet_shell_xhc_per:"",
      };
      this.$nextTick(()=>{
          this.$refs.AnalysisForm.resetValidation()
        })
    },
    AnalysisResultFromKernelDataSaveToIndexedDB(data) {
      const transactionAnalysisResult = this.db.transaction(
        ["analysisResultFormData"],
        "readwrite"
      );
      
      const objectStore = transactionAnalysisResult.objectStore("analysisResultFormData");
      
      objectStore.add(data);

      transactionAnalysisResult.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };

      transactionAnalysisResult.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.analysisResultFromKernelRecPlantFormOnReset();
    },

    showDocument() {
      this.visible = true;
      this.small = true;
      setTimeout(() => {
        this.showMillDoc = true;
        this.visible = false;
      }, 1000);
    },
  },
};
</script>
