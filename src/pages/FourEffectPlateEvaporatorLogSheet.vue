<template>
  <q-page>
    <div class="title">
      <h4 class="text-center q-bold" style="position: relative">
        4Effect Plate Evaporator Log Sheet
        <q-icon name="sync" size="lg" class="absolute-right" style="border: 1px solid green; background-color: #dafdba"
          @click="syncFoureffectPlateData()" />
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
      <q-form ref="effectForm" class="BlFrm">
        <div class="split-container">
          <div class="left-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Date : </span>
              <div style="width: 55%">
                <q-input dense outlined v-model="EffectPlateEvaporator.date" :rules="[required('date')]">
                  <template v-slot:append>
                    <q-icon name="event" class="cursor-pointer">
                      <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                        <q-date v-model="EffectPlateEvaporator.date">
                          <div class="row items-center justify-end">
                            <q-btn v-close-popup label="Close" color="primary" flat />
                          </div>
                        </q-date>
                      </q-popup-proxy>
                    </q-icon>
                  </template>
                </q-input>
                <div v-if="todayShiftDetailsOfEffectPlateEvaporatorLog.length > 0 && todayShiftDetailsOfEffectPlateEvaporatorLog[0].date"
                  class="text-orange">
                  {{ this.todayShiftDetailsOfEffectPlateEvaporatorLog[0].date }}</div>
                <div v-if="todayShiftDetailsOfEffectPlateEvaporatorLog.length > 1 && todayShiftDetailsOfEffectPlateEvaporatorLog[1].date"
                  class="text-blue">
                  {{ this.todayShiftDetailsOfEffectPlateEvaporatorLog[1].date }}</div>
              </div>
            </div>
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Shift : </span>

              <div style="width: 55%">
                <q-select outlined dense v-model="EffectPlateEvaporator.shift" :options="options" label="Shift"
                  :rules="[required('shift')]" />
                
                <div v-if="todayShiftDetailsOfEffectPlateEvaporatorLog.length > 1 && todayShiftDetailsOfEffectPlateEvaporatorLog[1].shift"
                  class="text-blue">
                  {{ todayShiftDetailsOfEffectPlateEvaporatorLog[1].shift }}
                </div>
              </div>
             
            </div>
          </div>
      
       
        <div class="line-tr"></div>
          <div class="right-container">
            <div class="input-feilds">
              <span class="input-text input-text-bl-frm">Time : </span>
              <q-input outlined dense style="width: 55%; margin-bottom: 20px" v-model="EffectPlateEvaporator.dateTime"
                label="Time" :rules="[required('Time')]">
              </q-input>
            </div>
          </div>
        </div>
       
  
        
        
        
        
        <div class="flex flex-center" style="margin-top: 20px; overflow-x: auto;">
        <table class="long-feilds" style="width: 80%; min-width: 300px; table-layout: auto;">
                        <thead>
                            <tr>
                                <th colspan="1">Sl. No.</th>
                                <th>Description</th>
                                <th colspan="1">Tag</th>
                                <th colspan="1">Unit</th>
                                <th colspan="1">Total</th>
                            </tr>
                            


                        </thead>
                        <tbody>
                          <tr>
                            <td>1</td>
                            <td>Level in Flash Vessel-4</td>
                            <td>LT01_81W04</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Flash_Vessel_4"
                                            :rules="[requiredRange('Level_In_Flash_Vessel_4')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>2</td>
                            <td>Level in Flash Vessel-3</td>
                            <td>LT01_81W03</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Flash_Vessel_3"
                                            :rules="[requiredRange('Level_In_Flash_Vessel_3')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>3</td>
                            <td>Level in Flash Vessel-2</td>
                            <td>LT01_81W02</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Flash_Vessel_2"
                                            :rules="[requiredRange('Level_In_Flash_Vessel_2')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>4</td>
                            <td>Level in Flash Vessel-1B</td>
                            <td>LT01_81W1B</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Flash_Vessel_1B"
                                            :rules="[requiredRange('Level_In_Flash_Vessel_1B')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>5</td>
                            <td>Level in Flash Vessel-1A</td>
                            <td>LT01_81W01A</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Flash_Vessel_1A"
                                            :rules="[requiredRange('Level_In_Flash_Vessel_1A')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>6</td>
                            <td>Level in Steam Condensate tank</td>
                            <td>LT02_81W01A</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Steam_Condensate_Tank"
                                            :rules="[requiredRange('Level_In_Steam_Condensate_Tank')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>7</td>
                            <td>Level in Process Condensate tank</td>
                            <td>LT01_81B02</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Process_Condensate_Tank"
                                            :rules="[requiredRange('Level_In_Process_Condensate_Tank')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>8</td>
                            <td>Level in POME Feed Tank</td>
                            <td>LT01_81B01</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_POME_Feed_Tank"
                                            :rules="[requiredRange('Level_In_POME_Feed_Tank')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>9</td>
                            <td>Level in Intermediate Feed tank(B04B01)</td>
                            <td>LT01_81W04</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Intermediate_Feed_Tank"
                                            :rules="[requiredRange('Level_In_Intermediate_Feed_Tank')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>10</td>
                            <td>Level in Centrate tank B05B01 </td>
                            <td>LT01_81B05</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Level_In_Centrate_Tank_B05B01"
                                            :rules="[requiredRange('Level_In_Centrate_Tank_B05B01')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>11</td>
                            <td>Concentrated tank B08B01 </td>
                            <td>LT02_81B04</td>
                            <td>%</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Concentrated_tank_B08B01"
                                            :rules="[requiredRange('Concentrated_tank_B08B01')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>12</td>
                            <td>Vacuum at Condenser</td>
                            <td>PT01_81W04</td>
                            <td>Bar</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Vaccum_At_Condenser"
                                            :rules="[requiredRange('Vaccum_At_Condenser')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>13</td>
                            <td>Steam Pressure after Control Valve</td>
                            <td>PT02_81ST01</td>
                            <td>Bar</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Steam_Pressure_After_Control_Valve"
                                            :rules="[requiredRange('Steam_Pressure_After_Control_Valve')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>14</td>
                            <td>Temp in Steam after Control Valve</td>
                            <td>TT02_81ST01</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_In_Steam_After_Control_Valve"
                                            :rules="[requiredRange('STemp_In_Steam_After_Control_Valve')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>15</td>
                            <td>Temp in th Seal water inlet line </td>
                            <td>TT01_81B03</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_In_th_Seal_Water_Inlet_Line"
                                            :rules="[requiredRange('Temp_In_th_Seal_Water_Inlet_Line')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>16</td>
                            <td>Temp of feed in Balance tank B01</td>
                            <td>TT01_81B01</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_Of_Feed_In_Balance_Tank_B01"
                                            :rules="[requiredRange('Temp_In_th_Seal_Water_Inlet_Line')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>17</td>
                            <td>Cooling Water inlet temp</td>
                            <td>TT01_81W05</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Cooling_Water_Inlet_Temp"
                                            :rules="[requiredRange('Cooling_Water_Inlet_Temp')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>18</td>
                            <td>Cooling Water Outlet temp</td>
                            <td>TT02_81W05</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Cooling_Water_Outlet_Temp"
                                            :rules="[requiredRange('Cooling_Water_Outlet_Temp')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>19</td>
                            <td>Temp Of Flash Vessel-4</td>
                            <td>TT01_81W04</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_Of_Flash_Vessel_4"
                                            :rules="[requiredRange('Temp_Of_Flash_Vessel_4')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>20</td>
                            <td>Temp Of Flash Vessel-3</td>
                            <td>TT01_81W03</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_Of_Flash_Vessel_3"
                                            :rules="[requiredRange('Temp_Of_Flash_Vessel_3')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>21</td>
                            <td>Temp Of Flash Vessel-2</td>
                            <td>TT01_81W02</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_Of_Flash_Vessel_2"
                                            :rules="[requiredRange('Temp_Of_Flash_Vessel_2')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>22</td>
                            <td>Temp Of Flash Vessel-1B</td>
                            <td>TT01_81W01B</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_Of_Flash_Vessel_1B"
                                            :rules="[requiredRange('Temp_Of_Flash_Vessel_1B')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>23</td>
                            <td>Temp Of Flash Vessel-1A</td>
                            <td>TT01_81W01A</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_Of_Flash_Vessel_1A"
                                            :rules="[requiredRange('Temp_Of_Flash_Vessel_1A')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>24</td>
                            <td>Intermediate tank feed temp-Dccanter</td>
                            <td>TT01_81W01A</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Intermediate_Tank_Feed_Temp_Dccanter"
                                            :rules="[requiredRange('Intermediate_Tank_Feed_Temp_Dccanter')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>25</td>
                            <td>Feed Temp at inlet of Decanter</td>
                            <td>TT01_81Do1</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Feed_Temp_At_Inlet_Of_Decanter"
                                            :rules="[requiredRange('Feed_Temp_At_Inlet_Of_Decanter')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>26</td>
                            <td>Temp in Tank B08B02</td>
                            <td>TT01_81B04</td>
                            <td>Deg.C</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Temp_In_Tank_Bo8B02"
                                            :rules="[requiredRange('Temp_In_Tank_Bo8B02')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>27</td>
                            <td>Feed flow to plant </td>
                            <td>FT01_81B01A</td>
                            <td>M3/Hr</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Feed_Flow_To_Plant"
                                            :rules="[requiredRange('Feed_Flow_To_Plant')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>28</td>
                            <td>Flow to Decanter / Decanter PHE </td>
                            <td>FT01_81B04</td>
                            <td>M3/Hr</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Flow_To_Decanter"
                                            :rules="[requiredRange('Flow_To_Decanter')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>29</td>
                            <td>Flow to W01A/W01B </td>
                            <td>FT02_81B05</td>
                            <td>M3/Hr</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Flow_To_W01A"
                                            :rules="[requiredRange('Flow_To_W01A')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>30</td>
                            <td>Flow to W01A/W01B Total</td>
                            <td>FT01_81B05_Total</td>
                            <td>M3</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Flow_To_W01A_Total"
                                            :rules="[requiredRange('Flow_To_W01A_Total')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>31</td>
                            <td>Final Product Flow</td>
                            <td>FT01_81W01A</td>
                            <td>Kg/Hr</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Final_Product_Flow"
                                            :rules="[requiredRange('Final_Product_Flow')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>32</td>
                            <td>Final Product Density</td>
                            <td>DT01_81W01A</td>
                            <td>Kg/M3</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Final_Product_Density"
                                            :rules="[requiredRange('Final_Product_Density')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>33</td>
                            <td>Final Product Flow_Total</td>
                            <td>FT01_81W01A_Total</td>
                            <td>TON</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Final_Product_Flow_Total"
                                            :rules="[requiredRange('Final_Product_Flow_Total')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>34</td>
                            <td>Flow to Decanter/ Decanter PHE_Total</td>
                            <td>FT01_81B04_Total</td>
                            <td>M3</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Flow_To_Decanter_Decanter_PHE_Total"
                                            :rules="[requiredRange('Flow_To_Decanter_Decanter_PHE_Total')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>35</td>
                            <td>Feed Flow To Plant Total</td>
                            <td>FT01_81B01A</td>
                            <td>M3</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Feed_Flow_To_Plant_Total"
                                            :rules="[requiredRange('Feed_Flow_To_Plant_Total')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>36</td>
                            <td>KWH</td>
                            <td>Evaporation KWH</td>
                            <td>KWH</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.KWH"
                                            :rules="[requiredRange('KWH')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>37</td>
                            <td>Steam Condensate Flow</td>
                            <td>FT02_81W01A</td>
                            <td>M3</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Steam_Condensate_Flow"
                                            :rules="[requiredRange('Steam_Condensate_Flow')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                          <tr>
                            <td>38</td>
                            <td>Process Condensate Flow</td>
                            <td>FT01_81B02</td>
                            <td>M3</td>
                            <td>
                              <div style="display: flex; justify-content: space-between;">
                                        <q-input style="flex: 1; min-width: 100px; margin-right: 5px;" dense
                                            v-model="EffectPlateEvaporator.Process_Condensate_Flow"
                                            :rules="[requiredRange('Process_Condensate_Flow')]" type="number" outlined
                                            :min="0" />
                                    </div>
                            </td>
                          </tr>
                        </tbody>
                        </table>
                        </div>
 
        <div class="flex flex-center">
          <div class="input-feilds q-mt-md">
            <table class="long-feilds">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Description</th>
                  <th>Day Total</th>
                  <th>UOM</th>
                </tr>
                <tr>
                  <th>1</th>
                  <th>Total Product Outlet</th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Product_Outlet_Day_Total" :rules="[
                        requiredRange('id fan rpm')]" type="number" outlined label="Input" :min="0" />
                  </th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Product_Outlet_UOM" :rules="[
                        requiredRange('id fan rpm')]" type="number" outlined label="Input" :min="0" />
                  </th>

                </tr>
                <tr>
                  <th>2</th>
                  <th>Total Process CondenSate</th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Process_CondenSate_Day_Total" :rules="[
                        requiredRange('id fan rpm')]" type="number" outlined label="Input" :min="0" />
                  </th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Process_CondenSate_UOM" :rules="[
                        requiredRange('Total_Process_CondenSate_UOM')]" type="number" outlined label="Input" :min="0" />
                  </th>


                </tr>
                <tr>
                  <th>3</th>
                  <th>Total Steam Consumption</th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Steam_Consumption_Day_Total" :rules="[
                        requiredRange('Total_Steam_Consumption_Day_Total')]" type="number" outlined label="Input" :min="0" />
                  </th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Steam_Consumption_UOM" :rules="[
                        requiredRange('Total_Steam_Consumption_UOM')]" type="number" outlined label="Input" :min="0" />
                  </th>


                </tr>
                <tr>
                  <th>4</th>
                  <th>Total Oil Production</th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Oil_Production_Day_Total" :rules="[
                        requiredRange('Total_Oil_Production_Day_Total')]" type="number" outlined label="Input" :min="0" />
                  </th>
                  <th>
                    <q-input dense v-model="EffectPlateEvaporator.Total_Oil_Production_Day_UOM" :rules="[
                        requiredRange('Total_Oil_Production_Day_UOM')]" type="number" outlined label="Input" :min="0" />
                  </th>


                </tr>





              </thead>
              <tbody>
                <tr>





                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="btns">
          <q-btn @click="EffectPlateOnSubmit" class="q-pa-sm" color="primary" label="Submit" />
          <q-btn @click="EffectPlateOnReset" class="q-pa-xsm" style="margin-left: 10px" color="secondary" label="Reset" />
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

            <div class="text-h6">Manual 4 Effect Plate Evaporator Log Sheet</div>
            <q-space />

            <q-btn dense flat icon="close" v-close-popup>
              <q-tooltip class="bg-white text-primary">Close</q-tooltip>
            </q-btn>
          </q-bar>
        </q-header>
        <q-card v-show="showMillDoc">
          <div class="q-pt-xl row items-start q-gutter-md">
            <iframe
              src="/milloperations/millOperationDocuments/4EffectPlateEvaporator.pdf"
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
import { date, Notify } from "quasar";
import validations from "../helpers/validations";
import { mapActions } from "vuex";


export default {
  name: "FourEffectPlateEvaporatorLogSheet",
  data() {
    return {
      ...validations,
      options: ["Shift A", "Shift B", "Shift C"],
      time: new Date().toLocaleTimeString(),
      date:"",
      EffectPlateEvaporator: {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        shift: "",
        dateTime: "",
       Level_In_Flash_Vessel_4:"",
       Level_In_Flash_Vessel_3:"",
       Level_In_Flash_Vessel_2:"",
       Level_In_Flash_Vessel_1B:"",
       Level_In_Flash_Vessel_1A:"",
       Level_In_Steam_Condensate_Tank:"",
       Level_In_Process_Condensate_Tank:"",
       Level_In_POME_Feed_Tank:"",
       Level_In_Intermediate_Feed_Tank:"",
       Level_In_Centrate_Tank_B05B01:"",
       Concentrated_tank_B08B01:"",
       Vaccum_At_Condenser:"",
       Steam_Pressure_After_Control_Valve:"",
       Temp_In_Steam_After_Control_Valve:"",
       Temp_In_th_Seal_Water_Inlet_Line:"",
       Temp_Of_Feed_In_Balance_Tank_B01:"",
       Cooling_Water_Inlet_Temp:"",
       Cooling_Water_Outlet_Temp:"",
       Temp_Of_Flash_Vessel_4:"",
       Temp_Of_Flash_Vessel_3:"",
       Temp_Of_Flash_Vessel_2:"",
       Temp_Of_Flash_Vessel_1B:"",
       Temp_Of_Flash_Vessel_1A:"",
       Intermediate_Tank_Feed_Temp_Dccanter:"",
       Feed_Temp_At_Inlet_Of_Decanter:"",
       Temp_In_Tank_Bo8B02:"",
       Feed_Flow_To_Plant:"",
       Flow_To_Decanter:"",
       Flow_To_W01A:"",
       Flow_To_W01A_Total:"",
       Final_Product_Flow:"",
       Final_Product_Density:"",
       Final_Product_Flow_Total:"",
       Flow_To_Decanter_Decanter_PHE_Total:"",
       Feed_Flow_To_Plant_Total:"",
       KWH:"",
       Steam_Condensate_Flow:"",
       Process_Condensate_Flow:"",
       Total_Product_Outlet_Day_Total:"",
       Total_Product_Outlet_UOM:"",
       Total_Process_CondenSate_Day_Total:"",
       Total_Process_CondenSate_UOM:"",
       Total_Steam_Consumption_Day_Total:"",
       Total_Steam_Consumption_UOM:"",
       Total_Oil_Production_Day_Total:"",
       Total_Oil_Production_Day_UOM:""

      },
      UserInfo: {},
      todayShiftDetailsOfEffectPlateEvaporatorLog: [],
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
  mounted() {
    this.startClock();
    this.gettodayShiftDetailsOfEffectPlateEvaporatorLog();
  },

  computed: {
    shift() {
      return this.options[this.todayShiftDetailsOfEffectPlateEvaporatorLog.length]
    }
  },
  methods: {

   

    ...mapActions("indexedDb", ["initDB"]),
    ...mapActions("indexedDb", ["syncFourEffectPlateFormData"]),
    getCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`;
    },
    // Method to start the clock and update time every second
    startClock() {
      this.EffectPlateEvaporator.dateTime = this.getCurrentTime();
      setInterval(() => {
        this.EffectPlateEvaporator.dateTime = this.getCurrentTime();
      }, 1000);
    },
    async syncFoureffectPlateData() {
      if (!this.db) {
        console.error("Database not initialized");
        await this.initDB();
      }
      this.syncFourEffectPlateFormData();
    },

    async gettodayShiftDetailsOfEffectPlateEvaporatorLog() {
      let user = JSON.parse(localStorage.getItem('userDetails'))
    },
    async EffectPlateOnSubmit() {
      let userDetailsData = JSON.parse(localStorage.getItem("userDetails"));

      const TotalEffectPlateEvaporatorLogLogDetails = { ...this.EffectPlateEvaporator, ...userDetailsData };
      // console.log("TotalEffectPlateEvaporatorLogLogDetails", TotalEffectPlateEvaporatorLogLogDetails)

      const validate = await this.$refs.effectForm.validate();
      if (validate) {
          try {
            if (navigator.onLine === true) {
              const response = await fetch(
                "http://localhost/pflipalmpg/web-services/MillOperations/4EffectPlateEvaporatorLogEntry.php",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(TotalEffectPlateEvaporatorLogLogDetails),
                }
              );
  
              const result = await response.json();
              if (result.IsDataUploaded == true) {
                Notify.create({
                  message: "✔ Four Effect Plate Details Submitted",
                  color: "positive", 
                  position: "top",
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.EffectPlateOnReset();
              } else if (result.IsDataUploaded == false) {
                Notify.create({
                  message: "❌ Four Effect Platte Details Submission Failed",
                  color: "negative", 
                  position: "top", 
                  timeout: 2000, 
                  actions: [
                    { label: "Dismiss", color: "white", handler: () => {} },
                  ], 
                });
                this.EffectPlateOnReset();
              }
            } else {
              this.FourEffectPlateDataSaveToIndexedDB(TotalEffectPlateEvaporatorLogLogDetails);
            }
          } catch (error) {
            Notify.create({
              message: "Error while uploading",
              color: "negative", 
              position: "top", 
              timeout: 2000,
              actions: [{ label: "Dismiss", color: "white", handler: () => {} }], 
            });
            this.EffectPlateOnReset();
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
    EffectPlateOnReset() {

      this.EffectPlateEvaporator = {
        date: date.formatDate(Date.now(), "YYYY/MM/DD"),
        shift: "",
        dateTime: "",
       Level_In_Flash_Vessel_4:"",
       Level_In_Flash_Vessel_3:"",
       Level_In_Flash_Vessel_2:"",
       Level_In_Flash_Vessel_1B:"",
       Level_In_Flash_Vessel_1A:"",
       Level_In_Steam_Condensate_Tank:"",
       Level_In_Process_Condensate_Tank:"",
       Level_In_POME_Feed_Tank:"",
       Level_In_Intermediate_Feed_Tank:"",
       Level_In_Centrate_Tank_B05B01:"",
       Concentrated_tank_B08B01:"",
       Vaccum_At_Condenser:"",
       Steam_Pressure_After_Control_Valve:"",
       Temp_In_Steam_After_Control_Valve:"",
       Temp_In_th_Seal_Water_Inlet_Line:"",
       Temp_Of_Feed_In_Balance_Tank_B01:"",
       Cooling_Water_Inlet_Temp:"",
       Cooling_Water_Outlet_Temp:"",
       Temp_Of_Flash_Vessel_4:"",
       Temp_Of_Flash_Vessel_3:"",
       Temp_Of_Flash_Vessel_2:"",
       Temp_Of_Flash_Vessel_1B:"",
       Temp_Of_Flash_Vessel_1A:"",
       Intermediate_Tank_Feed_Temp_Dccanter:"",
       Feed_Temp_At_Inlet_Of_Decanter:"",
       Temp_In_Tank_Bo8B02:"",
       Feed_Flow_To_Plant:"",
       Flow_To_Decanter:"",
       Flow_To_W01A:"",
       Flow_To_W01A_Total:"",
       Final_Product_Flow:"",
       Final_Product_Density:"",
       Final_Product_Flow_Total:"",
       Flow_To_Decanter_Decanter_PHE_Total:"",
       Feed_Flow_To_Plant_Total:"",
       KWH:"",
       Steam_Condensate_Flow:"",
       Process_Condensate_Flow:"",
       Total_Product_Outlet_Day_Total:"",
       Total_Product_Outlet_UOM:"",
       Total_Process_CondenSate_Day_Total:"",
       Total_Process_CondenSate_UOM:"",
       Total_Steam_Consumption_Day_Total:"",
       Total_Steam_Consumption_UOM:"",
       Total_Oil_Production_Day_Total:"",
       Total_Oil_Production_Day_UOM:""
      }

      this.$nextTick(()=>{
          this.$refs.effectForm.resetValidation()
        })
    },
    FourEffectPlateDataSaveToIndexedDB(data) {
      const transactionFourEffectPlate = this.db.transaction(
        ["fourEffectPlateFormData"],
        "readwrite"
      );
      const objectStore = transactionFourEffectPlate.objectStore("fourEffectPlateFormData");
      objectStore.add(data);
      transactionFourEffectPlate.oncomplete = () => {
        Notify.create({
          message: "Data Synced Successfully",
          color: "positive",
          timeout: 2000,
          position: "top",
        });
      };
      transactionFourEffectPlate.onerror = (event) => {
        Notify.create({
          message: "Data Synced Failed Please Try Again",
          color: "negative",
          timeout: 2000,
          position: "top",
          actions: [{ label: "Dismiss", color: "white", handler: () => {} }],
        });
      };

      this.EffectPlateOnReset();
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
<style>
@media (max-width: 602px) {}
</style>