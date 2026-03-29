import ApiEndPoint from "../../boot/axios";
import axios from "axios";

const state = () => ({
  sterilisation_log_report_data: [],
  sterilisation_station_columns: [
    {
      align: "center",
      label: "sno",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "date",
      label: "Date ",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shift",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Batch No",
      field: "batch_no",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "sterilizer_no",
      label: "Sterilizer No",
      field: "sterilizer_no",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  
    {
      align: "center",
      label: "1st Peak Time in",
      field: "peak_1st_time_in",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

     {
      name: "peak_1st_40psi_time",
      label: "1st Peak 40PSI Time ",
      field: "peak_1st_40psi_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "peak_1st_time_out",
      label: "1st Peak Time Out",
      field: "peak_1st_time_out",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "peak_2nd_time_in",
      label: "2nd Peak Time in",
      field: "peak_2nd_time_in",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
     {
      name: "peak_2nd_40psi_time",
      label: "2nd Peak 40PSI Time ",
      field: "peak_2nd_40psi_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "2nd Peak Time Out",
      field: "peak_2nd_time_out",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "peak_3rd_time_in",
      label: "3rd Peak Time In",
      field: "peak_3rd_time_in",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "peak_3rd_40psi_time",
      label: "3rd Peak 40PSI Time ",
      field: "peak_3rd_40psi_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "3rd Peak Time Out",
      field: "peak_3rd_time_out",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
       {
      align: "center",
      label: "Holding Time",
      field: "holding_time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "no_of_cages",
      label: "No Of Cages",
      field: "no_of_cages",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "remarks",
      label: "Remarks ",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  ],
  turbine_log_report_data: [],
  turbine_log_columns: [
    {
      align: "center",
      label: "sno",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit ",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold"
      }
      // headerClasses: "text-bold "
    },
    {
      align: "center",
      label: "Time",
      field: "time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold"
      }
      // headerClasses: "text-bold "
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
      // headerClasses: "text-bold "
    },
    {
      name: "speed_rpm",
      label: "Speed (RPM)",
      field: "speed_rpm",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "load_kw",
      label: "Load (kw) ",
      field: "load_kw",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "inlet_steam_temp",
      label: "Inlet Steam Temp",
      field: "inlet_steam_temp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "inlet_steam_pre",
      label: "Inlet Steam Pre",
      field: "inlet_steam_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "inlet_steam_flow",
      label: "Inlet Steam Flow",
      field: "inlet_steam_flow",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "lub_oil_pre",
      label: "Lub Oil Pre",
      field: "lub_oil_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "control_oil_pre",
      label: "Control Oil Pre",
      field: "control_oil_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "trip_oil_pre",
      label: "Trip Oil Pre",
      field: "trip_oil_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "chust_pre",
      label: "Chust Pre",
      field: "chust_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "exhaust_stem_pipe",
      label: "Exhaust Stem Pipe",
      field: "exhaust_stem_pipe",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "exhaust_stem_temp",
      label: "Exhaust Stem Temp ",
      field: "exhaust_stem_temp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_thrust_wear_pre",
      label: "GBBT thrust wear pre",
      field: "gb_thrust_wear_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_hp_casing_vibra",
      label: "GBBT HP Casing Vibra",
      field: "gb_hp_casing_vibra",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_lp_casing_vibra",
      label: "LP Casing Vibra (mm/sec)",
      field: "gb_lp_casing_vibra",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_hp_degc",
      label: "GBBT HP degc",
      field: "gb_hp_degc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_lp_degc",
      label: "GBBT LP degc",
      field: "gb_lp_degc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_pf_degc",
      label: "GBBT PF degc",
      field: "gb_pf_degc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "gb_pa_degc",
      label: "GBBT PA degc",
      field: "gb_pa_degc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_gf_degc",
      label: "GBBT GF degc ",
      field: "gb_gf_degc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_gr_degc",
      label: "GBBT GR degc",
      field: "gb_gr_degc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "gb_lube_oil_coller_before",
      label: "GBBT Lube Oil Coller Before ",
      field: "gb_lube_oil_coller_before",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_lube_oil_coller_after",
      label: "GBBT Lube Oil Coller After",
      field: "gb_lube_oil_coller_after",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_differ_pre",
      label: "GBBT Differ Pre ",
      field: "gb_differ_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "gb_alt_de",
      label: "GBBT ALT DE ",
      field: "gb_alt_de",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gb_alt_nde",
      label: "GBBT ALT NDE",
      field: "gb_alt_nde",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "water_pre",
      label: "Water Pre ",
      field: "water_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "water_inlet_temp",
      label: "Water Inlet Temp",
      field: "water_inlet_temp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "water_outlet_temp",
      label: "Water Outlet Temp ",
      field: "water_outlet_temp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "remarks",
      label: "Remarks ",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  ],
  boiler_log_report_data: [],
  boiler_log_columns: [
    {
      align: "center",
      label: "sno",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit ",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    // {
    //   align: "center",
    //   label: "Employee Name",
    //   field: "emp_name",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold"
    //   }
    //   // headerClasses: "text-bold "
    // },
    // {
    //   align: "plant_name",
    //   label: "Plant Name",
    //   field: "plant_name",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold"
    //   }
    //   // headerClasses: "text-bold "
    // },
    // {
    //   align: "center",
    //   label: "State",
    //   field: "state_name",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold"
    //   }
    //   // headerClasses: "text-bold "
    // },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "date",
      label: "Date ",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "time",
      label: "Time",
      field: "time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "capacity",
      label: "Capacity ",
      field: "capacity",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "working_pre",
      label: "Working Pre",
      field: "working_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "boiler_feed_water_dis_pre",
      label: "Boiler Feed Water Dis Pre",
      field: "boiler_feed_water_dis_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "boiler_feed_water_drum_level",
      label: "Boiler Feed Water Drum Level",
      field: "boiler_feed_water_drum_level",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "main_steam_pre",
      label: "Main Steam Pre",
      field: "main_steam_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "main_steam_temp",
      label: "Main Steam Temp",
      field: "main_steam_temp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fgt_furnance",
      label: "Flue Gas Temp Furnace ",
      field: "fgt_furnance",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "fgt_bank_ol",
      label: "Flue Gas Temp Bank(O/L)",
      field: "fgt_bank_ol",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fgt_eco_ol",
      label: "Flue Gas Temp Eco (O/L)",
      field: "fgt_eco_ol",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fgt_aph_ol",
      label: "Flue Gas Temp APH (O/L)",
      field: "fgt_aph_ol",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "fgt_id_ol",
      label: "Flue Gas Temp ID (I/L)",
      field: "fgt_id_ol",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "atemperature_dsh_il",
      label: "Atemperature Dsh Il ",
      field: "atemperature_dsh_il",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "atemperature_dsh_ol",
      label: "Atemperature DSH (O/L)",
      field: "atemperature_dsh_ol",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "fwt_eco_il",
      label: "Feed Water Temp Eco (I/L)",
      field: "fwt_eco_il",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fwt_eco_ol",
      label: "Feed Water Temp Eco (O/L)",
      field: "fwt_eco_ol",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fuel_feeder_rpm_1",
      label: "Fuel Feeder-1RPM ",
      field: "fuel_feeder_rpm_1",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fuel_feeder_rpm_2",
      label: "Fuel Feeder-2RPM",
      field: "fuel_feeder_rpm_2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fuel_feeder_rpm_3",
      label: "Fuel Feeder-3RPM",
      field: "fuel_feeder_rpm_3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fuel_feeder_rpm_4",
      label: "Fuel Feeder-4RPM",
      field: "fuel_feeder_rpm_4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "fgd_fur",
      label: "Flue Gas Draught Fur",
      field: "fgd_fur",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fgd_eco",
      label: "Flue Gas Draught Eco(I/L)",
      field: "fgd_eco",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "fgd_aph",
      label: "Flue Gas Draught APH (I/L)",
      field: "fgd_aph",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "fgd_id",
      label: "Flue Gas Draught ID (I/L)",
      field: "fgd_id",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "apd_fd",
      label: "APD FD",
      field: "apd_fd",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "apd_sa",
      label: "APD SA",
      field: "apd_sa",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "apd_aph",
      label: "APD APH (O/L) Air",
      field: "apd_aph",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "apd_level",
      label: "APD Level",
      field: "apd_level",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "apd_pre",
      label: "APD Pre",
      field: "apd_pre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "feed_water_flow_tph",
      label: "Feed Water Flow (TPH)",
      field: "feed_water_flow_tph",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "steam_flow_tph",
      label: "Steam Flow (TPH)",
      field: "steam_flow_tph",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "feed_water_totalizer",
      label: "Feed Water Totalizer",
      field: "feed_water_totalizer",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "steam_totalizer",
      label: "Steam Totalizer",
      field: "steam_totalizer",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "turbine_load",
      label: "Turbine Load",
      field: "turbine_load",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "id_fan_rpm",
      label: "ID Fan RPM",
      field: "id_fan_rpm",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "id_fan_amps",
      label: "ID Fan Amps",
      field: "id_fan_amps",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "remarks",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  ],
  shift_log_report_data: [],
  shift_log_columns: [
    {
      align: "center",
      label: "sno",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit",
      label: "Unit",
      field: "unit",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "no_of_batches_sterilized",
      label: "No of Batches Sterilized",
      field: "no_of_batches_sterilized",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "date",
      label: "Date ",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "No of Cages Processed",
      field: "no_of_cages_processed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Running Hrs Press1",
      field: "press_running_hrs_press1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "press_running_hrs_press2",
      label: "Press Running Hrs Press2",
      field: "press_running_hrs_press2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "press_running_hrs_press3",
      label: "Press Running Hrs Press3",
      field: "press_running_hrs_press3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "press_running_hrs_press4",
      label: "Press Running Hrs Press4",
      field: "press_running_hrs_press4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Press Running Total Hrs",
      field: "press_running_total_hrs",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "EFB shd1",
      field: "efb_shd1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "efb_shd2",
      label: "EFB shd2",
      field: "efb_shd2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "efb_shd3",
      label: "EFB shd3",
      field: "efb_shd3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "efb_shd4",
      label: "EFB Shd 4 ",
      field: "efb_shd4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "EFB shd Total Hrs",
      field: "efb_shd_total_hrs",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "EFB Prs1",
      field: "efb_prs1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "efb_prs2",
      label: "EFB Prs2",
      field: "efb_prs2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "efb_prs3",
      label: "EFB Prs3",
      field: "efb_prs3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "efb_prs4",
      label: "EFB Prs4 ",
      field: "efb_prs4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "EFB prs Total Hrs",
      field: "efb_prs_total_hrs",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Decanter 1",
      field: "decanter1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "decanter2",
      label: "Decanter 2",
      field: "decanter2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "decanter3",
      label: "Decanter 3",
      field: "decanter3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_hrs_decanter",
      label: "Total Hrs Decanter",
      field: "total_hrs_decanter",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Nozzle Centrifuge 1",
      field: "nozzle_centrifuge_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 2",
      field: "nozzle_centrifuge_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "nozzle_centrifuge_3",
      label: "Nozzle Centrifuge 3",
      field: "nozzle_centrifuge_3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "nozzle_centrifuge_4",
      label: "Nozzle Centrifuge 4",
      field: "nozzle_centrifuge_4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_hrs_nozzle_centrifuge",
      label: "Total Hrs Nozzle Centrifuge",
      field: "total_hrs_nozzle_centrifuge",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    }, 
    {
      name: "cpo_flow_meter_opening",
      label: "Cpo Flow Meter Opening",
      field: "cpo_flow_meter_opening",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    }, 
    {
      name: "cpo_flow_meter_closing",
      label: "Cpo Flow Meter Closing",
      field: "cpo_flow_meter_closing",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    }, 
    {
      name: "cpo_flow_meter_total_qty",
      label: "Cpo Flow Meter Total Qty",
      field: "cpo_flow_meter_total_qty",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cpo_flow_meter_wel_oil",
      label: "cpo Flow Meter Wel Oil ",
      field: "cpo_flow_meter_wel_oil",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "CPO Flow Meter Sludge",
      field: "cpo_flow_meter_sludge",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "CPO Flow Meter OER",
      field: "cpo_flow_meter_oer",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_hrs_silo1",
      label: "Kernel Hrs Silo1",
      field: "kernel_hrs_silo1",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_hrs_silo2",
      label: "Kernel Hrs Silo2",
      field: "kernel_hrs_silo2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_hrs_silo3",
      label: "Kernel Hrs Silo3 ",
      field: "kernel_hrs_silo3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "ESRH A1",
      field: "esrh_a1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ESRH A2",
      field: "esrh_a2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "esrh_a3",
      label: "ESRH A3",
      field: "esrh_a3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "esrh_a4",
      label: "ESRH A4",
      field: "esrh_a4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "esrh_a5",
      label: "ESRH A5 ",
      field: "esrh_a5",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "ESRH A6",
      field: "esrh_a6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Total ESRH a Epellers",
      field: "total_esrh_a_epellers",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "esrh_b1",
      label: "ESRH B1",
      field: "esrh_b1",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "esrh_b2",
      label: "ESRH B2",
      field: "esrh_b2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "esrh_b3",
      label: "ESRH B3 ",
      field: "esrh_b3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ESRH B4",
      field: "esrh_b4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ESRH B5",
      field: "esrh_b5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ESRH B6",
      field: "esrh_b6",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_hrs_b_epellers",
      label: "Total Hrs B Epecllers",
      field: "total_hrs_b_epellers",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cpko_opening",
      label: "CPKO Opening ",
      field: "cpko_opening",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cpko_closing",
      label: "Cpko Closing ",
      field: "cpko_closing",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "cpko_total_qty",
      label: "CPKO Total Qty",
      field: "cpko_total_qty",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cpko_oer",
      label: "CPKO OER ",
      field: "cpko_oer",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "CPKO Doc Bags Filling",
      field: "cpko_doc_bags_filling",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "CPKO Doc Stock",
      field: "cpko_doc_stock",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "esrh_b6",
      label: "CPKO Dispatches",
      field: "cpko_dispatches",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "ffb_ramp",
      label: "FFB Ramp",
      field: "ffb_ramp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "ffb_cages",
      label: "FFB Cages ",
      field: "ffb_cages",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "ster_ffb",
      label: "FFB Ster",
      field: "ster_ffb",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stenlizer1",
      label: "Stenlizer 1 ",
      field: "stenlizer1",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Stenlizer 2",
      field: "stenlizer2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Stenlizer 3",
      field: "stenlizer3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    // {
    //   name: "pending_vehicles",
    //   label: "Pending Vehicle",
    //   field: "pending_vehicles",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   align: "center",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },
    // {
    //   name: "shift_unloading_qty",
    //   label: "Shift Unloading Qty",
    //   field: "shift_unloading_qty",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   align: "center",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },
    // {
    //   name: "weak_total_ffb",
    //   label: "Week Total FFB ",
    //   field: "weak_total_ffb",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   align: "center",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },

    {
      name: "boiler_running_hrs",
      label: "Boiler Running Hrs",
      field: "boiler_running_hrs",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Feed Water Cons",
      field: "feed_water_cans",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Steam Cone",
      field: "steam_cone",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "feed_water_stock",
      label: "Feed Water Stock",
      field: "feed_water_stock",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "tg_running_hrs",
      label: "TG running hrs",
      field: "tg_running_hrs",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "remarks",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  ],

    shift_pending_vehicle_columns :[
     {
      align: "center",
      label: "sno",
      field: "pendingVehicleIndex",
      headerClasses: "bg-light-blue-1 text-black",
       headerStyle: { fontWeight: "bold" } ,
    },
    {
      align: "center",
      label: "Pending Vehicles Type",
      field: "pending_vehicle_type",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pending Vehicle Count",
      field: "pending_vehicle_count",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Unloading Qty",
      field: "shift_unloading_quantity",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
  ],

   press_station_break_downs_columns :[
     {
      align: "center",
      label: "S.No",
      field: "break_down_index",
      headerClasses: "bg-light-blue-1 text-black",
       headerStyle: { fontWeight: "bold" } ,
    },
    
    {
      align: "center",
      label: "Break down hours From",
      field: "break_down_hours_from",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Break down hours To ",
      field: "break_down_hours_to",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    

    {
      align: "center",
      label: "Reason / Rectification",
      field: "reason_or_rectification",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
  ],

  clarifier_log_report_data: [],
  clarification_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Unit",
      field: "unit",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "DateTime",
      field: "dateTime",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  
    {
      align: "center",
      label: "Crude Oil Temp",
      field: "crude_oil_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Clarifier Temp",
      field: "clarifier_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Wet Oil Temp",
      field: "wet_oil_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Temp",
      field: "sludge_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Flow MT/HR 1",
      field: "flow_mt_hr1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Flow MT/HR 2",
      field: "flow_mt_hr2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Flow MT/HR 3",
      field: "flow_mt_hr3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Flow MT/HR 4",
      field: "flow_mt_hr4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Load Amps 1",
      field: "load_amps1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Load Amps 2",
      field: "load_amps2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Load Amps 3",
      field: "load_amps3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Load Amps 4",
      field: "load_amps4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 1 Flow",
      field: "nozzle_centrifuge1_flow",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 2 Flow",
      field: "nozzle_centrifuge2_flow",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 3 Flow",
      field: "nozzle_centrifuge3_flow",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 4 Flow",
      field: "nozzle_centrifuge4_flow",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
       {
      align: "center",
      label: "Nozzle Centrifuge 1 Load",
      field: "nozzle_centrifuge1_load",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 2 Load",
      field: "nozzle_centrifuge2_load",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 3 Load",
      field: "nozzle_centrifuge3_load",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nozzle Centrifuge 4 Load",
      field: "nozzle_centrifuge4_load",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Vacuum Dryer 1",
      field: "Vacuum_dryer1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "Vacuum Dryer 2",
      field: "Vacuum_dryer2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Flow Meter Reading (Closing)",
      field: "flow_meter_reading_closing",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Flow Meter Reading (Opening)",
      field: "flow_meter_reading_opening",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      align: "center",
      label: "CPO Production (MT)",
      field: "cpo_production_mt",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Wet Oil Tank Qty (MT)",
      field: "wet_oil_tank_qty_in_mt",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Tank Qty (MT)",
      field: "sludge_tank_qty_in_mt",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Opening Reading 1",
      field: "erhd_opening_reading1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Opening Reading 2",
      field: "erhd_opening_reading2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Opening Reading 3",
      field: "erhd_opening_reading3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Opening Reading 4",
      field: "erhd_opening_reading4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "ERHD Closing Reading 1",
      field: "erhd_closing_reading1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Closing Reading 2",
      field: "erhd_closing_reading2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Closing Reading 3",
      field: "erhd_closing_reading3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Closing Reading 4",
      field: "erhd_closing_reading4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "ERHD Total Hours 1",
      field: "erhd_total_hours1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Total Hours 2",
      field: "erhd_total_hours2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Total Hours 3",
      field: "erhd_total_hours3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHD Total Hours 4",
      field: "erhd_total_hours4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Opening Reading 1",
      field: "erhn_opening_reading1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Opening Reading 2",
      field: "erhn_opening_reading2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Opening Reading 3",
      field: "erhn_opening_reading3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Opening Reading 4",
      field: "erhn_opening_reading4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Closing Reading 1",
      field: "erhn_closing_reading1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Closing Reading 2",
      field: "erhn_closing_reading2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Closing Reading 3",
      field: "erhn_closing_reading3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Closing Reading 4",
      field: "erhn_closing_reading4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "ERHN Total Hours 1",
      field: "erhn_total_hours1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Total Hours 2",
      field: "erhn_total_hours2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Total Hours 3",
      field: "erhn_total_hours3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ERHN Total Hours 4",
      field: "erhn_total_hours4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Total CPO Flow",
      field: "total_cpo_flow",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Total Effluent Water Flow",
      field: "total_effuent_water_flow",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
  ],
  press_station_log_report_data: [],
  press_station_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "DateTime",
      field: "dateTime",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "SFB Conveyor 1",
      field: "sfb_conveyor1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "SFB Conveyor 2",
      field: "sfb_conveyor2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Strip No 1",
      field: "strip_no1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Strip No 2",
      field: "strip_no2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Strip No 3",
      field: "strip_no3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Fruit Elevator 1",
      field: "fruit_elevator1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Fruit Elevator 2",
      field: "fruit_elevator2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Fruit Elevator 3",
      field: "fruit_elevator3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Temp 1",
      field: "digestor_temp1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Temp 2",
      field: "digestor_temp2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Temp 3",
      field: "digestor_temp3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Temp 4",
      field: "digestor_temp4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Temp 5",
      field: "digestor_temp5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Temp 6",
      field: "digestor_temp6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Amps 1",
      field: "digestor_amps1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Amps 2",
      field: "digestor_amps2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Amps 3",
      field: "digestor_amps3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Amps 4",
      field: "digestor_amps4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Amps 5",
      field: "digestor_amps5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Digestor Amps 6",
      field: "digestor_amps6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Hydraulic Pressure 1",
      field: "press_no_hydraulic_pressure1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Hydraulic Pressure 2",
      field: "press_no_hydraulic_pressure2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Hydraulic Pressure 3",
      field: "press_no_hydraulic_pressure3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Hydraulic Pressure 4",
      field: "press_no_hydraulic_pressure4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Hydraulic Pressure 5",
      field: "press_no_hydraulic_pressure5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Hydraulic Pressure 6",
      field: "press_no_hydraulic_pressure6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Cake Break Conveyor No1 Amps",
      field: "cake_breake_conveyor_no1_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Cake Break Conveyor No2 Amps",
      field: "cake_breake_conveyor_no2_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total FFB Cages or Qty Processed",
      field: "total_ffb_cages_or_qty_processed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Temp 1",
      field: "press_no_temp1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Temp 2",
      field: "press_no_temp2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Temp 3",
      field: "press_no_temp3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Temp 4",
      field: "press_no_temp4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Temp 5",
      field: "press_no_temp5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Press No Temp 6",
      field: "press_no_temp6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    
    
    {
      align: "center",
      label: "Start Time 1",
      field: "start_time1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Start Time 2",
      field: "start_time2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Start Time 3",
      field: "start_time3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Start Time 4",
      field: "start_time4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Start Time 5",
      field: "start_time5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Start Time 6",
      field: "start_time6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stop Time 1",
      field: "stop_time1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stop Time 2",
      field: "stop_time2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stop Time 3",
      field: "stop_time3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stop Time 4",
      field: "stop_time4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stop Time 5",
      field: "stop_time5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stop Time 6",
      field: "stop_time6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total Hours 1",
      field: "total_hours1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total Hours 2",
      field: "total_hours2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total Hours 3",
      field: "total_hours3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total Hours 4",
      field: "total_hours4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total Hours 5",
      field: "total_hours5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total Hours 6",
      field: "total_hours6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
  
    // {
    //   align: "center",
    //   label: "Break Down Hours From",
    //   field: "break_down_hours_from",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "Break Down Hours To",
    //   field: "break_down_hours_to",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "Reason or Rectification",
    //   field: "reason_or_rectification",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
  ],
  thermic_fluid_heater_log_report_data: [],
  thermic_fluid_heater_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "DateTime",
      field: "datetime",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },

    {
      align: "center",
      label: "Forward Temperature",
      field: "forward_temperature",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Reverse Temperature",
      field: "reverse_temperature",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stack Temperature",
      field: "stack_temperature",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Orifice Flow",
      field: "orifice_flow",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Bed Temperature 1",
      field: "bed_temperature1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Bed Temperature 2",
      field: "bed_temperature2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Furnace Draft",
      field: "furnace_draft",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "FD Fan",
      field: "fd_fan",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "ID Fan",
      field: "id_fan",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Forward Cycle 1",
      field: "forward_cycle1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Reverse Cycle 1",
      field: "reverse_cycle1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Forward Cycle 2",
      field: "forward_cycle2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Reverse Cycle 2",
      field: "reverse_cycle2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Drum Feeder 1",
      field: "drum_feeder1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Drum Feeder 2",
      field: "drum_feeder2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pump Pressure",
      field: "pump_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Circuit Pressure 1",
      field: "circuit_pressure1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Circuit Pressure 2",
      field: "circuit_pressure2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
  ],
  sludge_dryer_log_report_data: [],

  sludge_dryer_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-t-1 texblack",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "DateTime",
      field: "datetime",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Feed Rate",
      field: "feed_rate",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Oil Inlet Temperature",
      field: "oil_inlet_temperature",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Oil Pressure",
      field: "oil_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Product Temp in Dryer TE 101",
      field: "product_temp_in_dryer_te_101",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Product Temp in Dryer TE 102",
      field: "product_temp_in_dryer_te_102",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Product Temp in Dryer TE 103",
      field: "product_temp_in_dryer_te_103",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",  
      label: "Product Temp in Dryer TE 104",
      field: "product_temp_in_dryer_te_104",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "FD Temp TG 101",
      field: "fd_temp_tg_101",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "FD Pressure PG 101",
      field: "fd_pressure_pg_101",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
  
    {
      align: "center",
      label: "ID TE 105",
      field: "id_te_105",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "ID Pressure PT 101",
      field: "id_pressure_pt_101",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "ID TE 106",
      field: "id_te_106",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "ID Pressure PT 102",
      field: "id_pressure_pt_102",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "ID Pressure PT 103",
      field: "id_pressure_pt_103",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "PT in Cooler TT 107",
      field: "pt_in_cooler_tt_107",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "PT in Cooler TT 108",
      field: "pt_in_cooler_tt_108",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "PT in Cooler TT 109",
      field: "pt_in_cooler_tt_109",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
    {
      align: "center",
      label: "Cooling Temp IL Temp",
      field: "cooling_temp_il_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Cooling Temp OL Temp",
      field: "cooling_temp_ol_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Cooling Temp Pressure",
      field: "cooling_temp_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Product Moisture",
      field: "product_moisture",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Total Bags",
      field: "total_bags",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    }, 
  ],

  kernel_station_log_report_data: [],
  kernel_station_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Unit",
      field: "UNIT",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Time",
      field: "time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "De Stoner Fan Amps",
      field: "de_stoner_fan_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "LTDS Fan 1 Amps",
      field: "ltds_fan1_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "LTDS Fan 2 Amps",
      field: "ltds_fan2_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shell Tm Fan",
      field: "shell_trn_fan",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Hyd Cycl Pump 1 Pressure",
      field: "hyd_cycl_pump1_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Hyd Cycl Pump 1 Amps",
      field: "hyd_cycl_pump1_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Hyd Cycl Pump 2 Pressure",
      field: "hyd_cycl_pump2_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Hyd Cycl Pump 2 Amps",
      field: "hyd_cycl_pump2_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Hyd Cycl Pump 3 Pressure",
      field: "hyd_cycl_pump3_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Hyd Cycl Pump 3 Amps",
      field: "hyd_cycl_pump3_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ripple Mill 1 Amps",
      field: "ripple_mill1_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ripple Mill 2 Amps",
      field: "ripple_mill2_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ripple Mill 3 Amps",
      field: "ripple_mill3_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Drier 1 Temp",
      field: "drier1_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Drier 2 Temp",
      field: "drier2_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Drier 3 Temp",
      field: "drier3_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Nut Elev Amps",
      field: "nut_elev_amp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "W Ker Ele Amps",
      field: "w_ker_ele_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ker Ele Amps",
      field: "ker_ele_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Conveyor Amps",
      field: "conveyor_amps",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Starting Time",
      field: "starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Stop Timing",
      field: "stop_timing",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Total Hours",
      field: "total_hours",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    // {
    //   align: "center",
    //   label: "Break Down Hours From",
    //   field: "break_down_hours_from",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "Break Down Hours To",
    //   field: "break_down_hours_to",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "Break Down Hours",
    //   field: "break_down_hours",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },

    // {
    //   align: "center",
    //   label: "Reason or Rectification",
    //   field: "reason_or_rectification",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    
  ],
  daily_log_sheet_for_ro_plant_data: [],
  daily_log_sheet_for_ro_plant_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Time",
      field: "time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pressure MGF IL",
      field: "pressure_mgf_IL",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pressure MGF OL",
      field: "pressure_mgf_OL",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pressure ACF IL",
      field: "pressure_acf_IL",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pressure ACF OL",
      field: "pressure_acf_OL",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pressure CF IL",
      field: "pressure_cf_IL",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Pressure CF OL",
      field: "pressure_cf_OL",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO System Pressure 1st Stage",
      field: "ro_system_pressure_1ststage",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO System Pressure 2nd Stage",
      field: "ro_system_pressure_2ndstage",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO System Pressure 3rd Stage",
      field: "ro_system_pressure_3rdstage",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO System Flow Feed",
      field: "ro_system_flow_feed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO System Flow Product",
      field: "ro_system_flow_product",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO System Flow Reject",
      field: "ro_system_flow_reject",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO System Flow Recovery",
      field: "ro_system_flow_recovery",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "ORP mv",
      field: "ORPmv",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "CondUs",
      field: "CondUs",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "MB Flow (m³)",
      field: "mb_Flowm3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "MB Cond Us",
      field: "mb_condus",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "MB pH",
      field: "mb_PH",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "MB After Boosting pH",
      field: "mb_AfterboostingPh",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Flow Meter",
      field: "FlowMeter",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Chemical Consumption",
      field: "ChemicalConsumption",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
  ],
  daily_log_sheet_for_uf_and_ro_plant_report_data: [],
  daily_log_sheet_for_uf_and_ro_plant_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Date Time",
      field: "date_time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "MFG1 IL",
      field: "mfg1_il",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "MFG1 OL",
      field: "mfg1_ol",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "MFG2 IL",
      field: "mfg2_il",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "MFG2 OL",
      field: "mfg2_ol",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ultra Filter Pressure Feed",
      field: "ultra_filter_pressure_feed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ultra Filter Pressure Prod",
      field: "ultra_filter_pressure_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ultra Filter Pressure Rej",
      field: "ultra_filter_pressure_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ultra Filter Flow Feed",
      field: "ultra_filter_flow_feed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ultra Filter Flow Prod",
      field: "ultra_filter_flow_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ultra Filter Flow Rej",
      field: "ultra_filter_flow_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Ultra Filter Flow Rec",
      field: "ultra_filter_flow_rec",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO First Pressure Feed",
      field: "ro_first_pressure_feed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO First Pressure Prod",
      field: "ro_first_pressure_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO First Pressure Rej",
      field: "ro_first_pressure_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO First Flow Feed",
      field: "ro_first_flow_feed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO First Flow Prod",
      field: "ro_first_flow_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO First Flow Rej",
      field: "ro_first_flow_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO First Flow Rec",
      field: "ro_first_flow_rec",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO Second Pressure Feed",
      field: "ro_second_pressure_feed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO Second Pressure Prod",
      field: "ro_second_pressure_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO Second Pressure Rej",
      field: "ro_second_pressure_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO Second Flow Feed",
      field: "ro_second_flow_feed",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO Second Flow Prod",
      field: "ro_second_flow_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO Second Flow Rej",
      field: "ro_second_flow_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "RO Second Flow Rec",
      field: "ro_second_flow_rec",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis UF IL",
      field: "analysis_uf_il",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis UF OL",
      field: "analysis_uf_ol",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO1 TDS IL",
      field: "analysis_ro1_tds_il",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO1 TDS Prod",
      field: "analysis_ro1_tds_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO1 TDS Rej",
      field: "analysis_ro1_tds_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO1 PH Prod",
      field: "analysis_ro1_ph_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO1 PH Rej",
      field: "analysis_ro1_ph_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO2 TDS IL",
      field: "analysis_ro2_tds_il",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO2 TDS Prod",
      field: "analysis_ro2_tds_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO2 TDS Rej",
      field: "analysis_ro2_tds_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO2 PH Prod",
      field: "analysis_ro2_ph_prod",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Analysis RO2 PH Rej",
      field: "analysis_ro2_ph_rej",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
   


   

    









    {
      align: "center",
      label: "Analysis RO1 ORP",
      field: "analysis_ro1_orp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
    
    {
      align: "center",
      label: "Analysis RO2 ORP",
      field: "analysis_ro2_orp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
    
   
    
    
    
    
    
    
    
   

    
  ],
  efb_section_report_data: [],
  efb_section_log_report_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Date Time",
      field: "date_time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading Shredder One",
      field: "shift_reading_shredder_one",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },




    {
      align: "center",
      label: "Shift Reading EFB Press One",
      field: "shift_reading_efbpress_one",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },







    {
      align: "center",
      label: "Shift Reading Shredder Two",
      field: "shift_reading_shredder_two",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading EFB Press Two",
      field: "shift_reading_efbpress_two",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading Shredder Three",
      field: "shift_reading_shredder_three",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs Shredder One",
      field: "shift_running_hrs_shredder_one",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs EFB Press One",
      field: "shift_running_hrs_efbpress_one",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs Shredder Two",
      field: "shift_running_hrs_shredder_two",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs EFB Press Two",
      field: "shift_running_hrs_efbpress_two",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs Shredder Three",
      field: "shift_running_hrs_shredder_three",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps Shredder One",
      field: "shift_load_amps_shredder_one",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps EFB Press One",
      field: "shift_load_amps_efbpress_one",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps Shredder Two",
      field: "shift_load_amps_shredder_two",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Shift Load Amps EFB Press Two",
      field: "shift_load_amps_efbpress_two",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps Shredder Three",
      field: "shift_load_amps_shredder_three",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading EFB Press Three",
      field: "shift_reading_efbpress_three",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading Shredder Four",
      field: "shift_reading_shredder_four",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading EFB Press Four",
      field: "shift_reading_efbpress_four",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading Shredder Five",
      field: "shift_reading_shredder_five",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Reading EFB Press Five",
      field: "shift_reading_efbpress_five",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs EFB Press Three",
      field: "shift_running_hrs_efbpress_three",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
     
    {
      align: "center",
      label: "Shift Running Hrs Shredder Four",
      field: "shift_running_hrs_shredder_four",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs EFB Press Four",
      field: "shift_running_hrs_efbpress_four",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Running Hrs Shredder Five",
      field: "shift_running_hrs_shredder_five",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Shift Running Hrs EFB Press Five",
      field: "shift_running_hrs_efbpress_five",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps EFB Press Three",
      field: "shift_load_amps_efbpress_three",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps Shredder Four",
      field: "shift_load_amps_shredder_four",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps EFB Press Four",
      field: "shift_load_amps_efbpress_four",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps Shredder Five",
      field: "shift_load_amps_shredder_five",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift Load Amps EFB Press Five",
      field: "shift_load_amps_efbpress_five",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
 
  ],
  ffb_grading_report_data: [],
  ffb_grading_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Vehicle No",
      field: "vehicle_no",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Received Qty (Kgs)",
      field: "received_qty_in_kgs",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Rejected Qty (Kgs)",
      field: "rejected_qty_in_kgs",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Rejected No of Bunches",
      field: "rejected_no_of_bunches",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Under Ripen",
      field: "under_ripen",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    // {
    //   align: "center",
    //   label: "User Name",
    //   field: "user_name",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "App Type",
    //   field: "app_type",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "Employee Name",
    //   field: "emp_name",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "State Name",
    //   field: "state_name",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "Plant Code",
    //   field: "plant_code",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
    // {
    //   align: "center",
    //   label: "Plant Name",
    //   field: "plant_name",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: { fontWeight: "bold" },
    // },
  ],
  expeller_section_report_data: [],
  expeller_section_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Date Time",
      field: "date_time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
    {
      align: "center",
      label: "Load in Amps A1",
      field: "load_in_amps_a1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps A2",
      field: "load_in_amps_a2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps A3",
      field: "load_in_amps_a3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps A4",
      field: "load_in_amps_a4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps A5",
      field: "load_in_amps_a5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps A6",
      field: "load_in_amps_a6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps A7",
      field: "load_in_amps_a7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps A8",
      field: "load_in_amps_a8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B1",
      field: "load_in_amps_b1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B2",
      field: "load_in_amps_b2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B3",
      field: "load_in_amps_b3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B4",
      field: "load_in_amps_b4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B5",
      field: "load_in_amps_b5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B6",
      field: "load_in_amps_b6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B7",
      field: "load_in_amps_b7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Load in Amps B8",
      field: "load_in_amps_b8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A1",
      field: "expellers_running_opening_hours_a1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A2",
      field: "expellers_running_opening_hours_a2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A3",
      field: "expellers_running_opening_hours_a3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A4",
      field: "expellers_running_opening_hours_a4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A5",
      field: "expellers_running_opening_hours_a5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A6",
      field: "expellers_running_opening_hours_a6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A7",
      field: "expellers_running_opening_hours_a7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours A8",
      field: "expellers_running_opening_hours_a8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A1",
      field: "expellers_running_closing_hours_a1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A2",
      field: "expellers_running_closing_hours_a2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A3",
      field: "expellers_running_closing_hours_a3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A4",
      field: "expellers_running_closing_hours_a4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A5",
      field: "expellers_running_closing_hours_a5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A6",
      field: "expellers_running_closing_hours_a6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A7",
      field: "expellers_running_closing_hours_a7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours A8",
      field: "expellers_running_closing_hours_a8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A1",
      field: "expellers_running_running_hours_a1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A2",
      field: "expellers_running_running_hours_a2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A3",
      field: "expellers_running_running_hours_a3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A4",
      field: "expellers_running_running_hours_a4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A5",
      field: "expellers_running_running_hours_a5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A6",
      field: "expellers_running_running_hours_a6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A7",
      field: "expellers_running_running_hours_a7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours A8",
      field: "expellers_running_running_hours_a8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B1",
      field: "expellers_running_opening_hours_b1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B2",
      field: "expellers_running_opening_hours_b2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B3",
      field: "expellers_running_opening_hours_b3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B4",
      field: "expellers_running_opening_hours_b4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B5",
      field: "expellers_running_opening_hours_b5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B6",
      field: "expellers_running_opening_hours_b6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B7",
      field: "expellers_running_opening_hours_b7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Opening Hours B8",
      field: "expellers_running_opening_hours_b8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B1",
      field: "expellers_running_closing_hours_b1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B2",
      field: "expellers_running_closing_hours_b2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B3",
      field: "expellers_running_closing_hours_b3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B4",
      field: "expellers_running_closing_hours_b4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B5",
      field: "expellers_running_closing_hours_b5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B6",
      field: "expellers_running_closing_hours_b6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B7",
      field: "expellers_running_closing_hours_b7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Closing Hours B8",
      field: "expellers_running_closing_hours_b8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B1",
      field: "expellers_running_running_hours_b1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B2",
      field: "expellers_running_running_hours_b2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B3",
      field: "expellers_running_running_hours_b3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B4",
      field: "expellers_running_running_hours_b4",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B5",
      field: "expellers_running_running_hours_b5",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B6",
      field: "expellers_running_running_hours_b6",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B7",
      field: "expellers_running_running_hours_b7",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Expellers Running Running Hours B8",
      field: "expellers_running_running_hours_b8",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
  ],
  log_sheet_3mw_turbo_report_data: [],
  log_sheet_of_3mw_turbo_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

   
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Date Time",
      field: "date_time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Date RPM",
      field: "date_rpm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Date kW",
      field: "date_kw",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Voltage RY",
      field: "voltage_ry",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Voltage YB",
      field: "voltage_yb",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Voltage BR",
      field: "voltage_br",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Phase Current R",
      field: "phase_current_r",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Phase Current Y",
      field: "phase_current_y",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Phase Current B",
      field: "phase_current_b",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Active Power (kW)",
      field: "active_power_kw",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Reactive Power (kVAR)",
      field: "reactive_power_kvar",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Apparent Power (kVA)",
      field: "apparent_power_kva",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Energy (kWh)",
      field: "energy_kwh",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Energy (kVAH)",
      field: "energy_kvah",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Excitation Voltage (V)",
      field: "excitation_voltage_v",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
  ],

  daily_process_log_report_data: [],
  daily_process_control_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Time",
      field: "time",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "Press Cake Fibre No 1 Oil",
      field: "press_cake_fibre_no_1_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 1 VM",
      field: "press_cake_fibre_no_1_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 1 Nos",
      field: "press_cake_fibre_no_1_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 1 Oil DM",
      field: "press_cake_fibre_no_1_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 1 Oil Nos",
      field: "press_cake_fibre_no_1_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      align: "center",
      label: "Press Cake Fibre No 2 Oil",
      field: "press_cake_fibre_no_2_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 2 VM",
      field: "press_cake_fibre_no_2_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 2 Nos",
      field: "press_cake_fibre_no_2_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 2 Oil DM",
      field: "press_cake_fibre_no_2_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 2 Oil Nos",
      field: "press_cake_fibre_no_2_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      align: "center",
      label: "Press Cake Fibre No 3 Oil",
      field: "press_cake_fibre_no_3_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 3 VM",
      field: "press_cake_fibre_no_3_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 3 Nos",
      field: "press_cake_fibre_no_3_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 3 Oil DM",
      field: "press_cake_fibre_no_3_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 3 Oil Nos",
      field: "press_cake_fibre_no_3_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "Press Cake Fibre No 4 Oil",
      field: "press_cake_fibre_no_4_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 4 VM",
      field: "press_cake_fibre_no_4_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 4 Nos",
      field: "press_cake_fibre_no_4_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 4 Oil DM",
      field: "press_cake_fibre_no_4_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 4 Oil Nos",
      field: "press_cake_fibre_no_4_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      align: "center",
      label: "Press Cake Fibre No 5 Oil",
      field: "press_cake_fibre_no_5_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 5 VM",
      field: "press_cake_fibre_no_5_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 5 Nos",
      field: "press_cake_fibre_no_5_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 5 Oil DM",
      field: "press_cake_fibre_no_5_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 5 Oil Nos",
      field: "press_cake_fibre_no_5_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "Press Cake Fibre No 6 Oil",
      field: "press_cake_fibre_no_6_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 6 VM",
      field: "press_cake_fibre_no_6_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 6 Nos",
      field: "press_cake_fibre_no_6_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 6 Oil DM",
      field: "press_cake_fibre_no_6_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press Cake Fibre No 6 Oil Nos",
      field: "press_cake_fibre_no_6_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    

    {
      align: "center",
      label: "Sludge Before Decanter Oil",
      field: "sludge_bef_decanter_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Before Decanter VM",
      field: "sludge_bef_decanter_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Before Decanter Nos",
      field: "sludge_bef_decanter_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Before Decanter Oil DM",
      field: "sludge_bef_decanter_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Before Decanter Oil Nos",
      field: "sludge_bef_decanter_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Ex Decanter Oil",
      field: "sludge_ex_decanter_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Ex Decanter VM",
      field: "sludge_ex_decanter_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Ex Decanter Nos",
      field: "sludge_ex_decanter_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Ex Decanter Oil DM",
      field: "sludge_ex_decanter_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Sludge Ex Decanter Oil Nos",
      field: "sludge_ex_decanter_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Solid Ex Decanter Oil",
      field: "solid_ex_decanter_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Solid Ex Decanter VM",
      field: "solid_ex_decanter_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Solid Ex Decanter Nos",
      field: "solid_ex_decanter_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Solid Ex Decanter Oil DM",
      field: "solid_ex_decanter_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Solid Ex Decanter Oil Nos",
      field: "solid_ex_decanter_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Condensate Water Oil",
      field: "condensate_water_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Condensate Water VM",
      field: "condensate_water_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Condensate Water Nos",
      field: "condensate_water_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Condensate Water Oil DM",
      field: "condensate_water_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Condensate Water Oil Nos",
      field: "condensate_water_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Empty Bunches Oil",
      field: "empty_bunches_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Empty Bunches VM",
      field: "empty_bunches_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Empty Bunches Nos",
      field: "empty_bunches_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Empty Bunches Oil DM",
      field: "empty_bunches_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Empty Bunches Oil Nos",
      field: "empty_bunches_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Shared Fibre Oil",
      field: "sharedded_fibre_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Shared Fibre VM",
      field: "sharedded_fibre_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Shared Fibre Nos",
      field: "sharedded_fibre_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Shared Fibre Oil DM",
      field: "sharedded_fibre_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Shared Fibre Oil Nos",
      field: "sharedded_fibre_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Effluent Oil",
      field: "effulent_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Effluent VM",
      field: "effulent_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Effluent Nos",
      field: "effulent_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Effluent Oil DM",
      field: "effulent_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Effluent Oil Nos",
      field: "effulent_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Palm Nut Shell Oil",
      field: "palm_nut_shell_oil",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Palm Nut Shell VM",
      field: "palm_nut_shell_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Palm Nut Shell Nos",
      field: "palm_nut_shell_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Palm Nut Shell Oil DM",
      field: "palm_nut_shell_oil_dm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Palm Nut Shell Oil Nos",
      field: "palm_nut_shell_oil_nos",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Unstripped Bunches",
      field: "unstripped_bunches",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Fruits in Stripped Bunches",
      field: "fruits_lets_in_stripped_bunches",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "Press 1 WHL Nut",
      field: "press_1_whl_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 1 Fibre",
      field: "press_1_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 1 BRK Nut",
      field: "press_1_brk_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 2 WHL Nut",
      field: "press_2_whl_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 2 Fibre",
      field: "press_2_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 2 BRK. Nut",
      field: "press_2_brk_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 3 WHL Nut",
      field: "press_3_whl_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 3 Fibre",
      field: "press_3_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 3 BRK. Nut",
      field: "press_3_brk_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 4 WHL Nut",
      field: "press_4_whl_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 4 Fibre",
      field: "press_4_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 4 BRK. Nut",
      field: "press_4_brk_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 5 WHL Nut",
      field: "press_5_whl_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 5 Fibre",
      field: "press_5_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 5 Broken Nut",
      field: "press_5_brk_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 6 WHL Nut",
      field: "press_6_whl_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 6 Fibre",
      field: "press_6_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Press 6 BRK Nut",
      field: "press_6_brk_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Wet Shell Whole Kernel",
      field: "wet_shell_whoe_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Wet Kernel Shell",
      field: "wet_kernel_shell",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Wet Shell Broken Kernel",
      field: "wet_shell_broken_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      align: "center",
      label: "Wet Kernel Dirt",
      field: "wet_kernel_dirt",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Kernel Loss in LTDs No. 1 Whole Kernel",
      field: "kernel_loss_in_ltds_no_1_whoe_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Kernel Loss in LTDs No. 1 Broken Kernel",
      field: "kernel_loss_in_ltds_no_1_broken_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Kernel Loss in LTDs No. 2 Whole Kernel",
      field: "kernel_loss_in_ltds_no_2_whoe_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Kernel Loss in LTDs No. 2 Broken Kernel",
      field: "kernel_loss_in_ltds_no_2_broken_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Uncracked Nut No. 1",
      field: "nut_cracker_analysis_section_a_uncracked_nut_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Uncracked Nut No. 2",
      field: "nut_cracker_analysis_section_a_uncracked_nut_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Uncracked Nut No. 3",
      field: "nut_cracker_analysis_section_a_uncracked_nut_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Cracked Nut No. 1",
      field: "nut_cracker_analysis_section_a_cracked_nut_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Cracked Nut No. 2",
      field: "nut_cracker_analysis_section_a_cracked_nut_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Cracked Nut No. 3",
      field: "nut_cracker_analysis_section_a_cracked_nut_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Broken Kernel No. 1",
      field: "nut_cracker_analysis_section_a_broken_kernel_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Broken Kernel No. 2",
      field: "nut_cracker_analysis_section_a_broken_kernel_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Broken Kernel No. 3",
      field: "nut_cracker_analysis_section_a_broken_kernel_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Cracking Efficiency No. 1",
      field: "nut_cracker_analysis_section_a_cracking_efficiency_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Cracking Efficiency No. 2",
      field: "nut_cracker_analysis_section_a_cracking_efficiency_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section A Cracking Efficiency No. 3",
      field: "nut_cracker_analysis_section_a_cracking_efficiency_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Uncracked Nut No 1",
      field: "nut_cracker_analysis_section_b_uncracked_nut_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Uncracked Nut No 2",
      field: "nut_cracker_analysis_section_b_uncracked_nut_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Uncracked Nut No 3",
      field: "nut_cracker_analysis_section_b_uncracked_nut_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Cracked Nut No 1",
      field: "nut_cracker_analysis_section_b_cracked_nut_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Cracked Nut No 2",
      field: "nut_cracker_analysis_section_b_cracked_nut_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Cracked Nut No 3",
      field: "nut_cracker_analysis_section_b_cracked_nut_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Broken Kernel No 1",
      field: "nut_cracker_analysis_section_b_broken_kernel_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Broken Kernel No 2",
      field: "nut_cracker_analysis_section_b_broken_kernel_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Broken Kernel No 3",
      field: "nut_cracker_analysis_section_b_broken_kernel_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Cracking Efficiency % No-1",
      field: "nut_cracker_analysis_section_b_cracking_efficiency_no_1",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Cracking Efficiency % No-2",
      field: "nut_cracker_analysis_section_b_cracking_efficiency_no_2",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Nut Cracker Analysis Section B Cracking Efficiency % No-3",
      field: "nut_cracker_analysis_section_b_cracking_efficiency_no_3",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Kernel Loss in Fibre Cyclone Whole Kernel",
      field: "kernel_loss_in_fibre_cyclone_whole_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Kernel Loss in Fibre Cyclone Broken Kernel",
      field: "kernel_loss_in_fibre_cyclone_broken_ker",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Crude Palm Oil Quality Before Purifier FFA",
      field: "crude_palm_oil_quality_bef_purifier_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality Before Purifier VM",
      field: "crude_palm_oil_quality_bef_purifier_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality Before Purifier Impurities",
      field: "crude_palm_oil_quality_bef_purifier_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality After Purifier FFA",
      field: "crude_palm_oil_quality_aft_purifier_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality After Purifier VM",
      field: "crude_palm_oil_quality_aft_purifier_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality After Purifier Impurities",
      field: "crude_palm_oil_quality_aft_purifier_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality After V Dryer FFA",
      field: "crude_palm_oil_quality_aft_vidryer_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality After V Dryer VM",
      field: "crude_palm_oil_quality_aft_vidryer_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality After V Dryer Impurities",
      field: "crude_palm_oil_quality_aft_vidryer_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 1 FFA",
      field: "crude_palm_oil_quality_cpo_tank_1_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 1 VM",
      field: "crude_palm_oil_quality_cpo_tank_1_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 1 Impurities",
      field: "crude_palm_oil_quality_cpo_tank_1_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 2 FFA",
      field: "crude_palm_oil_quality_cpo_tank_2_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 2 VM",
      field: "crude_palm_oil_quality_cpo_tank_2_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 2 Impurities",
      field: "crude_palm_oil_quality_cpo_tank_2_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 3 FFA",
      field: "crude_palm_oil_quality_cpo_tank_3_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 3 VM",
      field: "crude_palm_oil_quality_cpo_tank_3_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 3 Impurities",
      field: "crude_palm_oil_quality_cpo_tank_3_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 4 FFA",
      field: "crude_palm_oil_quality_cpo_tank_4_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 4 VM",
      field: "crude_palm_oil_quality_cpo_tank_4_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 4 Impurities",
      field: "crude_palm_oil_quality_cpo_tank_4_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 5 FFA",
      field: "crude_palm_oil_quality_cpo_tank_5_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 5 VM",
      field: "crude_palm_oil_quality_cpo_tank_5_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 5 Impurities",
      field: "crude_palm_oil_quality_cpo_tank_5_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 6 FFA",
      field: "crude_palm_oil_quality_cpo_tank_6_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 6 VM",
      field: "crude_palm_oil_quality_cpo_tank_6_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality CPO Tank 6 Impurities",
      field: "crude_palm_oil_quality_cpo_tank_6_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Whole Kernel",
      field: "dry_kernel_quality_whole_kernel",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Broken Kernel",
      field: "dry_kernel_quality_broken_kernel",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Uncracked Nut",
      field: "dry_kernel_quality_uncracked_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Cracked Nut",
      field: "dry_kernel_quality_cracked_nut",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Free Shell",
      field: "dry_kernel_quality_free_shell",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Moisture",
      field: "dry_kernel_quality_moisture",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Shell",
      field: "dry_kernel_quality_shell",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Total Shell Dirt",
      field: "dry_kernel_quality_total_shell_dirt",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Dry Kernel Quality Oil Content",
      field: "dry_kernel_quality_oil_content",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "Crud Palm Kernel Oil Quality Aft Plf Ffa",
      field: "crud_palm_kernel_oil_quality_aft_plf_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crud Palm Kernel Oil Quality Aft Plf Vm",
      field: "crud_palm_kernel_oil_quality_aft_plf_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crud Palm Kernel Oil Quality Aft Plf Impurities",
      field: "crud_palm_kernel_oil_quality_aft_plf_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    

    
    {
      align: "center",
      label: "Crude Palm Kernel Oil Quality Storage Tank 1 FFA",
      field: "crude_palm_kernel_oil_quality_storage_tank_1_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Kernel Oil Quality Storage Tank 1 VM",
      field: "crude_palm_kernel_oil_quality_storage_tank_1_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Kernel Oil Quality Storage Tank 1 Impurities",
      field: "crude_palm_kernel_oil_quality_storage_tank_1_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality Storage Tank 2 FFA",
      field: "crude_palm_oil_quality_storage_tank_2_ffa",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality Storage Tank 2 VM",
      field: "crude_palm_oil_quality_storage_tank_2_vm",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Crude Palm Oil Quality Storage Tank 2 Impurities",
      field: "crude_palm_oil_quality_storage_tank_2_impurities",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Palm Kernel Cake Quality Moisture",
      field: "palm_kernel_cake_quality_moisture",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Palm Kernel Cake Quality Oil Content",
      field: "palm_kernel_cake_quality_oil_content",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  ],

  analysis_result_from_kernel_recovery_data: [],
  analysis_result_from_kernel_recovery_columns: [
    {
      name: "sno",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "date",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  
  
    {
      name: "sampling_weight_dry_kernel_g_per",
      label: "Sampling Weight Dry Kernel (g/per)",
      field: "sampling_weight_dry_kernel_g_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "sampling_weight_wet_kernel_xhc_g_per",
      label: "Sampling Weight Wet Kernel (g/per)",
      field: "sampling_weight_wet_kernel_xhc_g_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_dry_kernel_g",
      label: "Whole Kernel Dry Kernel (g)",
      field: "whole_kernel_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_dry_kernel_per",
      label: "Whole Kernel Dry Kernel (%)",
      field: "whole_kernel_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_wet_kernel_xhc_g",
      label: "Whole Kernel Wet Kernel (g)",
      field: "whole_kernel_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_wet_kernel_xhc_per",
      label: "Whole Kernel Wet Kernel (%)",
      field: "whole_kernel_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_dry_kernel_g",
      label: "Broken Kernel Dry Kernel (g)",
      field: "broken_kernel_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_dry_kernel_per",
      label: "Broken Kernel Dry Kernel (%)",
      field: "broken_kernel_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_wet_kernel_xhc_g",
      label: "Broken Kernel Wet Kernel (g)",
      field: "broken_kernel_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_wet_kernel_xhc_per",
      label: "Broken Kernel Wet Kernel (%)",
      field: "broken_kernel_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_dry_kernel_g",
      label: "Uncrack Nut Dry Kernel (g)",
      field: "uncrack_nut_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_dry_kernel_per",
      label: "Uncrack Nut Dry Kernel (%)",
      field: "uncrack_nut_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_wet_kernel_xhc_g",
      label: "Uncrack Nut Wet Kernel (g)",
      field: "uncrack_nut_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_wet_kernel_xhc_per",
      label: "Uncrack Nut Wet Kernel (%)",
      field: "uncrack_nut_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_dry_kernel_g",
      label: "HF Crack Nut Dry Kernel (g)",
      field: "hf_crack_nut_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_dry_kernel_per",
      label: "HF Crack Nut Dry Kernel (%)",
      field: "hf_crack_nut_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_wet_kernel_xhc_g",
      label: "HF Crack Nut Wet Kernel (g)",
      field: "hf_crack_nut_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_wet_kernel_xhc_per",
      label: "HF Crack Nut Wet Kernel (%)",
      field: "hf_crack_nut_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_dry_kernel_g",
      label: "Kernel from HF PLS Uncrack Dry Kernel (g)",
      field: "kernel_from_hf_pls_un_crack_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_dry_kernel_per",
      label: "Kernel from HF PLS Uncrack Dry Kernel (%)",
      field: "kernel_from_hf_pls_un_crack_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_wet_kernel_xhc_g",
      label: "Kernel from HF PLS Uncrack Wet Kernel (g)",
      field: "kernel_from_hf_pls_un_crack_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_wet_kernel_xhc_per",
      label: "Kernel from HF PLS Uncrack Wet Kernel (%)",
      field: "kernel_from_hf_pls_un_crack_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_dry_kernel_g",
      label: "Stone Dry Kernel (g)",
      field: "stone_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_dry_kernel_per",
      label: "Stone Dry Kernel (%)",
      field: "stone_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_wet_kernel_xhc_g",
      label: "Stone Wet Kernel (g)",
      field: "stone_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_wet_kernel_xhc_per",
      label: "Stone Wet Kernel (%)",
      field: "stone_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_dry_kernel_g",
      label: "Free Shell Dry Kernel (g)",
      field: "free_shell_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_dry_kernel_per",
      label: "Free Shell Dry Kernel (%)",
      field: "free_shell_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_wet_kernel_xhc_g",
      label: "Free Shell Wet Kernel (g)",
      field: "free_shell_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "free_shell_wet_kernel_xhc_per",
      label: "Free Shell Wet Kernel (%)",
      field: "free_shell_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_dry_kernel_g",
      label: "Total Shell and Dry Kernel (g)",
      field: "total_shell_and_d_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_dry_kernel_per",
      label: "Total Shell and Dry Kernel (%)",
      field: "total_shell_and_d_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_wet_kernel_xhc_g",
      label: "Total Shell and Wet Kernel (g)",
      field: "total_shell_and_d_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_wet_kernel_xhc_per",
      label: "Total Shell and Wet Kernel (%)",
      field: "total_shell_and_d_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_dry_kernel_g",
      label: "Shell from HF PL Uncrack Dry Kernel (g)",
      field: "shell_from_hf_pl_un_crack_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_dry_kernel_per",
      label: "Shell from HF PL Uncrack Dry Kernel (%)",
      field: "shell_from_hf_pl_un_crack_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_wet_kernel_xhc_g",
      label: "Shell from HF PL Uncrack Wet Kernel (g)",
      field: "shell_from_hf_pl_un_crack_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_wet_kernel_xhc_per",
      label: "Shell from HF PL Uncrack Wet Kernel (%)",
      field: "shell_from_hf_pl_un_crack_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_dry_kernel_g",
      label: "Cracking Efficiency Dry Kernel (g)",
      field: "cracking_efficiency_dry_kernel_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_dry_kernel_per",
      label: "Cracking Efficiency Dry Kernel (%)",
      field: "cracking_efficiency_dry_kernel_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_wet_kernel_xhc_g",
      label: "Cracking Efficiency Wet Kernel (g)",
      field: "cracking_efficiency_wet_kernel_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "cracking_efficiency_wet_kernel_xhc_per",
      label: "Cracking Efficiency Wet Kernel (%)",
      field: "cracking_efficiency_wet_kernel_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "sampling_weight_nut_cracker_no1",
      label: "Sampling Weight Nut Cracker No 1",
      field: "sampling_weight_nut_cracker_no1",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "sampling_weight_nut_cracker_no2",
      label: "Sampling Weight Nut Cracker No 2",
      field: "sampling_weight_nut_cracker_no2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "sampling_weight_nut_cracker_no3",
      label: "Sampling Weight Nut Cracker No 3",
      field: "sampling_weight_nut_cracker_no3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "whole_kernel_nut_cracker1_g",
      label: "Whole Kernel Nut Cracker 1 (g)",
      field: "whole_kernel_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_nut_cracker1_per",
      label: "Whole Kernel Nut Cracker 1 (%)",
      field: "whole_kernel_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_nut_cracker2_g",
      label: "Whole Kernel Nut Cracker 2 (g)",
      field: "whole_kernel_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_nut_cracker2_per",
      label: "Whole Kernel Nut Cracker 2 (%)",
      field: "whole_kernel_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_nut_cracker3_g",
      label: "Whole Kernel Nut Cracker 3 (g)",
      field: "whole_kernel_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_nut_cracker3_per",
      label: "Whole Kernel Nut Cracker 3 (%)",
      field: "whole_kernel_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      name: "broken_kernel_nut_cracker1_g",
      label: "Broken Kernel Nut Cracker 1 (g)",
      field: "broken_kernel_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_nut_cracker1_per",
      label: "Broken Kernel Nut Cracker 1 (%)",
      field: "broken_kernel_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_nut_cracker2_g",
      label: "Broken Kernel Nut Cracker 2 (g)",
      field: "broken_kernel_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_nut_cracker2_per",
      label: "Broken Kernel Nut Cracker 2 (%)",
      field: "broken_kernel_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "broken_kernel_nut_cracker3_g",
      label: "Broken Kernel Nut Cracker 3 (g)",
      field: "broken_kernel_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_wet_kernel_exhyd_per",
      label: "shell from hf pl un crack wet kernel exhyd per",
      field: "shell_from_hf_pl_un_crack_wet_kernel_exhyd_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_nut_cracker3_per",
      label: "Broken Kernel Nut Cracker 3 (%)",
      field: "broken_kernel_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    
    {
      name: "uncrack_nut_nut_cracker1_g",
      label: "Uncrack Nut Nut Cracker 1 (g)",
      field: "uncrack_nut_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_nut_cracker1_per",
      label: "Uncrack Nut Nut Cracker 1 (%)",
      field: "uncrack_nut_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_nut_cracker2_g",
      label: "Uncrack Nut Nut Cracker 2 (g)",
      field: "uncrack_nut_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_nut_cracker2_per",
      label: "Uncrack Nut Nut Cracker 2 (%)",
      field: "uncrack_nut_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_nut_cracker3_g",
      label: "Uncrack Nut Nut Cracker 3 (g)",
      field: "uncrack_nut_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_nut_cracker3_per",
      label: "Uncrack Nut Nut Cracker 3 (%)",
      field: "uncrack_nut_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    

    {
      name: "hf_crack_nut_nut_cracker1_g",
      label: "HF Crack Nut Nut Cracker 1 (g)",
      field: "hf_crack_nut_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_nut_cracker1_per",
      label: "HF Crack Nut Nut Cracker 1 (%)",
      field: "hf_crack_nut_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_nut_cracker2_g",
      label: "HF Crack Nut Nut Cracker 2 (g)",
      field: "hf_crack_nut_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_nut_cracker2_per",
      label: "HF Crack Nut Nut Cracker 2 (%)",
      field: "hf_crack_nut_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_nut_cracker3_g",
      label: "HF Crack Nut Nut Cracker 3 (g)",
      field: "hf_crack_nut_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_nut_nut_cracker3_per",
      label: "HF Crack Nut Nut Cracker 3 (%)",
      field: "hf_crack_nut_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "kernel_from_hf_pls_un_crack_nut_cracker1_g",
      label: "Kernel from HF PLS Uncrack Nut Cracker 1 (g)",
      field: "kernel_from_hf_pls_un_crack_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_cracker1_per",
      label: "Kernel from HF PLS Uncrack Nut Cracker 1 (%)",
      field: "kernel_from_hf_pls_un_crack_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_cracker2_g",
      label: "Kernel from HF PLS Uncrack Nut Cracker 2 (g)",
      field: "kernel_from_hf_pls_un_crack_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_cracker2_per",
      label: "Kernel from HF PLS Uncrack Nut Cracker 2 (%)",
      field: "kernel_from_hf_pls_un_crack_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_cracker3_g",
      label: "Kernel from HF PLS Uncrack Nut Cracker 3 (g)",
      field: "kernel_from_hf_pls_un_crack_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_cracker3_per",
      label: "Kernel from HF PLS Uncrack Nut Cracker 3 (%)",
      field: "kernel_from_hf_pls_un_crack_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "stone_nut_cracker1_g",
      label: "Stone Nut Cracker 1 (g)",
      field: "stone_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_nut_cracker1_per",
      label: "Stone Nut Cracker 1 (%)",
      field: "stone_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_nut_cracker2_g",
      label: "Stone Nut Cracker 2 (g)",
      field: "stone_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_nut_cracker2_per",
      label: "Stone Nut Cracker 2 (%)",
      field: "stone_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_nut_cracker3_g",
      label: "Stone Nut Cracker 3 (g)",
      field: "stone_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_nut_cracker3_per",
      label: "Stone Nut Cracker 3 (%)",
      field: "stone_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "free_shell_nut_cracker1_g",
      label: "Free Shell Nut Cracker 1 (g)",
      field: "free_shell_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_nut_cracker1_per",
      label: "Free Shell Nut Cracker 1 (%)",
      field: "free_shell_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_nut_cracker2_g",
      label: "Free Shell Nut Cracker 2 (g)",
      field: "free_shell_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_nut_cracker2_per",
      label: "Free Shell Nut Cracker 2 (%)",
      field: "free_shell_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_nut_cracker3_g",
      label: "Free Shell Nut Cracker 3 (g)",
      field: "free_shell_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_nut_cracker3_per",
      label: "Free Shell Nut Cracker 3 (%)",
      field: "free_shell_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "total_shell_and_d_nut_cracker1_g",
      label: "Total Shell and Nut Cracker 1 (g)",
      field: "total_shell_and_d_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_nut_cracker1_per",
      label: "Total Shell and Nut Cracker 1 (%)",
      field: "total_shell_and_d_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_nut_cracker2_g",
      label: "Total Shell and Nut Cracker 2 (g)",
      field: "total_shell_and_d_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_nut_cracker2_per",
      label: "Total Shell and Nut Cracker 2 (%)",
      field: "total_shell_and_d_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_nut_cracker3_g",
      label: "Total Shell and Nut Cracker 3 (g)",
      field: "total_shell_and_d_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_nut_cracker3_per",
      label: "Total Shell and Nut Cracker 3 (%)",
      field: "total_shell_and_d_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "shell_from_hf_pl_un_crack_nut_cracker1_g",
      label: "Shell from HF PL Uncrack Nut Cracker 1 (g)",
      field: "shell_from_hf_pl_un_crack_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_cracker1_per",
      label: "Shell from HF PL Uncrack Nut Cracker 1 (%)",
      field: "shell_from_hf_pl_un_crack_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_cracker2_g",
      label: "Shell from HF PL Uncrack Nut Cracker 2 (g)",
      field: "shell_from_hf_pl_un_crack_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_cracker2_per",
      label: "Shell from HF PL Uncrack Nut Cracker 2 (%)",
      field: "shell_from_hf_pl_un_crack_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_cracker3_g",
      label: "Shell from HF PL Uncrack Nut Cracker 3 (g)",
      field: "shell_from_hf_pl_un_crack_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_cracker3_per",
      label: "Shell from HF PL Uncrack Nut Cracker 3 (%)",
      field: "shell_from_hf_pl_un_crack_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "cracking_efficiency_nut_cracker1_g",
      label: "Cracking Efficiency Nut Cracker 1 (g)",
      field: "cracking_efficiency_nut_cracker1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_nut_cracker1_per",
      label: "Cracking Efficiency Nut Cracker 1 (%)",
      field: "cracking_efficiency_nut_cracker1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_nut_cracker2_g",
      label: "Cracking Efficiency Nut Cracker 2 (g)",
      field: "cracking_efficiency_nut_cracker2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_nut_cracker2_per",
      label: "Cracking Efficiency Nut Cracker 2 (%)",
      field: "cracking_efficiency_nut_cracker2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_nut_cracker3_g",
      label: "Cracking Efficiency Nut Cracker 3 (g)",
      field: "cracking_efficiency_nut_cracker3_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cracking_efficiency_nut_cracker3_per",
      label: "Cracking Efficiency Nut Cracker 3 (%)",
      field: "cracking_efficiency_nut_cracker3_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "sampling_weight_fibre_cyclone_g_per",
      label: "Sampling Weight Fibre Cyclone (g)",
      field: "sampling_weight_fibre_cyclone_g_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "sampling_weight_ex_ltds_no1_g_per",
      label: "Sampling Weight Ex LTDs No 1 (g)",
      field: "sampling_weight_ex_ltds_no1_g_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_fibre_g",
      label: "Whole Kernel Fibre (g)",
      field: "whole_kernel_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_fibre_per",
      label: "Whole Kernel Fibre (%)",
      field: "whole_kernel_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_ex_ltds_no1_g",
      label: "Whole Kernel Ex LTDs No 1 (g)",
      field: "whole_kernel_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_ex_ltds_no1_per",
      label: "Whole Kernel Ex LTDs No 1 (%)",
      field: "whole_kernel_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_fibre_g",
      label: "Broken Kernel Fibre (g)",
      field: "broken_kernel_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_fibre_per",
      label: "Broken Kernel Fibre Percent",
      field: "broken_kernel_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_ex_ltds_no1_g",
      label: "Broken Kernel Ex LTDS No.1 (g)",
      field: "broken_kernel_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_ex_ltds_no1_per",
      label: "Broken Kernel Ex LTDS No.1 Percent",
      field: "broken_kernel_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "uncrack_nut_fibre_g",
      label: "Uncrack Nut Fibre (g)",
      field: "uncrack_nut_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_fibre_per",
      label: "Uncrack Nut Fibre Percent",
      field: "uncrack_nut_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_ex_ltds_no1_g",
      label: "Uncrack Nut Ex LTDS No.1 (g)",
      field: "uncrack_nut_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_ex_ltds_no1_per",
      label: "Uncrack Nut Ex LTDS No.1 Percent",
      field: "uncrack_nut_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "hf_crack_fibre_g",
      label: "HF Crack Fibre (g)",
      field: "hf_crack_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_fibre_per",
      label: "HF Crack Fibre Percent",
      field: "hf_crack_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_ex_ltds_no1_g",
      label: "HF Crack Ex LTDS No.1 (g)",
      field: "hf_crack_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_ex_ltds_no1_per",
      label: "HF Crack Ex LTDS No.1 Percent",
      field: "hf_crack_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_fibre_g",
      label: "Kernel from HF PLS Un Crack Nut Fibre (g)",
      field: "kernel_from_hf_pls_un_crack_nut_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_fibre_per",
      label: "Kernel from HF PLS Un Crack Nut Fibre Percent",
      field: "kernel_from_hf_pls_un_crack_nut_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_g",
      label: "Kernel from HF PLS Un Crack Nut Ex LTDS No.1 (g)",
      field: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_per",
      label: "Kernel from HF PLS Un Crack Nut Ex LTDS No.1 Percent",
      field: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_fibre_g",
      label: "Stone Fibre (g)",
      field: "stone_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_fibre_per",
      label: "Stone Fibre Percent",
      field: "stone_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_ex_ltds_no1_g",
      label: "Stone Ex LTDS No.1 (g)",
      field: "stone_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_ex_ltds_no1_per",
      label: "Stone Ex LTDS No.1 Percent",
      field: "stone_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_fibre_g",
      label: "Free Shell Fibre (g)",
      field: "free_shell_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_fibre_per",
      label: "Free Shell Fibre Percent",
      field: "free_shell_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_ex_ltds_no1_g",
      label: "Free Shell Ex LTDS No.1 (g)",
      field: "free_shell_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_ex_ltds_no1_per",
      label: "Free Shell Ex LTDS No.1 Percent",
      field: "free_shell_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_fibre_g",
      label: "Total Shell and D Fibre (g)",
      field: "total_shell_and_d_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_fibre_per",
      label: "Total Shell and D Fibre Percent",
      field: "total_shell_and_d_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_ex_ltds_no1_g",
      label: "Total Shell and D Ex LTDS No.1 (g)",
      field: "total_shell_and_d_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_ex_ltds_no1_per",
      label: "Total Shell and D Ex LTDS No.1 Percent",
      field: "total_shell_and_d_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_fibre_g",
      label: "Shell from HF PL Un Crack Nut Fibre (g)",
      field: "shell_from_hf_pl_un_crack_nut_fibre_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_fibre_per",
      label: "Shell from HF PL Un Crack Nut Fibre Percent",
      field: "shell_from_hf_pl_un_crack_nut_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_ex_ltds_no1_g",
      label: "Shell from HF PL Un Crack Nut Ex LTDS No.1 (g)",
      field: "shell_from_hf_pl_un_crack_nut_ex_ltds_no1_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_ex_ltds_no1_per",
      label: "Shell from HF PL Un Crack Nut Ex LTDS No.1 Percent",
      field: "shell_from_hf_pl_un_crack_nut_ex_ltds_no1_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },


















  
    {
      name: "sampling_weight_ex_ltds_no2_g_per",
      label: "Sampling Weight Ex LTDs No 2 (g)",
      field: "sampling_weight_ex_ltds_no2_g_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "sampling_weight_wet_shell_xhc_g_per",
      label: "Sampling Weight Wet Shell XHC (g)",
      field: "sampling_weight_wet_shell_xhc_g_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "whole_kernel_ex_ltds_no2_g",
      label: "Whole Kernel Ex LTDs No 2 (g)",
      field: "whole_kernel_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_ex_ltds_no2_per",
      label: "Whole Kernel Ex LTDs No 2 (%)",
      field: "whole_kernel_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_wet_shell_xhc_g",
      label: "Whole Kernel Wet Shell XHC (g)",
      field: "whole_kernel_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "whole_kernel_wet_shell_xhc_per",
      label: "Whole Kernel Wet Shell XHC Percent",
      field: "whole_kernel_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "broken_kernel_ex_ltds_no2_g",
      label: "Broken Kernel Ex LTDS No.2 (g)",
      field: "broken_kernel_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_ex_ltds_no2_per",
      label: "Broken Kernel Ex LTDS No.2 Percent",
      field: "broken_kernel_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_wet_shell_xhc_g",
      label: "Broken Kernel Wet Shell XHC (g)",
      field: "broken_kernel_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "broken_kernel_wet_shell_xhc_per",
      label: "Broken Kernel Wet Shell XHC Percent",
      field: "broken_kernel_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "uncrack_nut_ex_ltds_no2_g",
      label: "Uncrack Nut Ex LTDS No.2 (g)",
      field: "uncrack_nut_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_ex_ltds_no2_per",
      label: "Uncrack Nut Ex LTDS No.2 Percent",
      field: "uncrack_nut_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_wet_shell_xhc_g",
      label: "Uncrack Nut Wet Shell XHC (g)",
      field: "uncrack_nut_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "uncrack_nut_wet_shell_xhc_per",
      label: "Uncrack Nut Wet Shell XHC Percent",
      field: "uncrack_nut_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      name: "hf_crack_ex_ltds_no2_g",
      label: "HF Crack Ex LTDS No.2 (g)",
      field: "hf_crack_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_ex_ltds_no2_per",
      label: "HF Crack Ex LTDS No.2 Percent",
      field: "hf_crack_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_wet_shell_xhc_g",
      label: "HF Crack Wet Shell XHC (g)",
      field: "hf_crack_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "hf_crack_wet_shell_xhc_per",
      label: "HF Crack Wet Shell XHC Percent",
      field: "hf_crack_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_g",
      label: "Kernel from HF PLS Un Crack Nut Ex LTDS No.2 (g)",
      field: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_per",
      label: "Kernel from HF PLS Un Crack Nut Ex LTDS No.2 Percent",
      field: "kernel_from_hf_pls_un_crack_nut_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_g",
      label: "Kernel from HF PLS Un Crack Nut Wet Shell XHC (g)",
      field: "kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_per",
      label: "Kernel from HF PLS Un Crack Nut Wet Shell XHC Percent",
      field: "kernel_from_hf_pls_un_crack_nut_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      name: "stone_ex_ltds_no2_g",
      label: "Stone Ex LTDS No.2 (g)",
      field: "stone_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_ex_ltds_no2_per",
      label: "Stone Ex LTDS No.2 Percent",
      field: "stone_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_wet_shell_xhc_g",
      label: "Stone Wet Shell XHC (g)",
      field: "stone_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "stone_wet_shell_xhc_per",
      label: "Stone Wet Shell XHC Percent",
      field: "stone_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "free_shell_ex_ltds_no2_g",
      label: "Free Shell Ex LTDS No.2 (g)",
      field: "free_shell_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_ex_ltds_no2_per",
      label: "Free Shell Ex LTDS No.2 Percent",
      field: "free_shell_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_wet_shell_xhc_g",
      label: "Free Shell Wet Shell XHC (g)",
      field: "free_shell_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "free_shell_wet_shell_xhc_per",
      label: "Free Shell Wet Shell XHC Percent",
      field: "free_shell_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "total_shell_and_d_ex_ltds_no2_g",
      label: "Total Shell and D Ex LTDS No.2 (g)",
      field: "total_shell_and_d_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_ex_ltds_no2_per",
      label: "Total Shell and D Ex LTDS No.2 Percent",
      field: "total_shell_and_d_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_wet_shell_xhc_g",
      label: "Total Shell and D Wet Shell XHC (g)",
      field: "total_shell_and_d_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_shell_and_d_wet_shell_xhc_per",
      label: "Total Shell and D Wet Shell XHC Percent",
      field: "total_shell_and_d_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
    {
      name: "shell_from_hf_pl_un_crack_nut_ex_ltds_no2_g",
      label: "Shell from HF PL Un Crack Nut Ex LTDS No.2 (g)",
      field: "shell_from_hf_pl_un_crack_nut_ex_ltds_no2_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_ex_ltds_no2_per",
      label: "Shell from HF PL Un Crack Nut Ex LTDS No.2 Percent",
      field: "shell_from_hf_pl_un_crack_nut_ex_ltds_no2_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_wet_shell_xhc_g",
      label: "Shell from HF PL Un Crack Nut Wet Shell XHC (g)",
      field: "shell_from_hf_pl_un_crack_nut_wet_shell_xhc_g",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "shell_from_hf_pl_un_crack_nut_wet_shell_xhc_per",
      label: "Shell from HF PL Un Crack Nut Wet Shell XHC Percent",
      field: "shell_from_hf_pl_un_crack_nut_wet_shell_xhc_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no1_sample_weight",
      label: "Screw Press No.1 Sample Weight",
      field: "screw_press_no1_sample_weight",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no1_nut_gm",
      label: "Screw Press No.1 Nut (gm)",
      field: "screw_press_no1_nut_gm",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no1_nut_per",
      label: "Screw Press No.1 Nut Percent",
      field: "screw_press_no1_nut_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no1_fibre",
      label: "Screw Press No.1 Fibre",
      field: "screw_press_no1_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no1_fibre_per",
      label: "Screw Press No.1 Fibre Percent",
      field: "screw_press_no1_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no1_broken",
      label: "Screw Press No.1 Broken",
      field: "screw_press_no1_broken",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no1_broken_per",
      label: "Screw Press No.1 Broken Percent",
      field: "screw_press_no1_broken_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no2_sample_weight",
      label: "Screw Press No.2 Sample Weight",
      field: "screw_press_no2_sample_weight",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no2_nut_gm",
      label: "Screw Press No.2 Nut (gm)",
      field: "screw_press_no2_nut_gm",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no2_nut_per",
      label: "Screw Press No.2 Nut Percent",
      field: "screw_press_no2_nut_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no2_fibre",
      label: "Screw Press No.2 Fibre",
      field: "screw_press_no2_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no2_fibre_per",
      label: "Screw Press No.2 Fibre Percent",
      field: "screw_press_no2_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no2_broken",
      label: "Screw Press No.2 Broken",
      field: "screw_press_no2_broken",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no2_broken_per",
      label: "Screw Press No.2 Broken Percent",
      field: "screw_press_no2_broken_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no3_sample_weight",
      label: "Screw Press No.3 Sample Weight",
      field: "screw_press_no3_sample_weight",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no3_nut_gm",
      label: "Screw Press No.3 Nut (gm)",
      field: "screw_press_no3_nut_gm",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no3_nut_per",
      label: "Screw Press No.3 Nut Percent",
      field: "screw_press_no3_nut_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no3_fibre",
      label: "Screw Press No.3 Fibre",
      field: "screw_press_no3_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no3_fibre_per",
      label: "Screw Press No.3 Fibre Percent",
      field: "screw_press_no3_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no3_broken",
      label: "Screw Press No.3 Broken",
      field: "screw_press_no3_broken",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no3_broken_per",
      label: "Screw Press No.3 Broken Percent",
      field: "screw_press_no3_broken_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_four_sample_weight",
      label: "Screw Press No.4 Sample Weight",
      field: "screw_press_no_four_sample_weight",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_four_nut_gm",
      label: "Screw Press No.4 Nut (gm)",
      field: "screw_press_no_four_nut_gm",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_four_nut_per",
      label: "Screw Press No.4 Nut Percent",
      field: "screw_press_no_four_nut_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_four_fibre",
      label: "Screw Press No.4 Fibre",
      field: "screw_press_no_four_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_four_fibre_per",
      label: "Screw Press No.4 Fibre Percent",
      field: "screw_press_no_four_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_four_broken",
      label: "Screw Press No.4 Broken",
      field: "screw_press_no_four_broken",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_four_broken_per",
      label: "Screw Press No.4 Broken Percent",
      field: "screw_press_no_four_broken_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_five_sample_weight",
      label: "Screw Press No.5 Sample Weight",
      field: "screw_press_no_five_sample_weight",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_five_nut_gm",
      label: "Screw Press No.5 Nut (gm)",
      field: "screw_press_no_five_nut_gm",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_five_nut_per",
      label: "Screw Press No.5 Nut Percent",
      field: "screw_press_no_five_nut_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_five_fibre",
      label: "Screw Press No.5 Fibre",
      field: "screw_press_no_five_fibre",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_five_fibre_per",
      label: "Screw Press No.5 Fibre Percent",
      field: "screw_press_no_five_fibre_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_five_broken",
      label: "Screw Press No.5 Broken",
      field: "screw_press_no_five_broken",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "screw_press_no_five_broken_per",
      label: "Screw Press No.5 Broken Percent",
      field: "screw_press_no_five_broken_per",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "remarks",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
  ],

  four_effect_plate_evaporator_report_data: [],
  four_effect_plate_evaporator_columns: [
    {
      name: "sno",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "date",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
   
    {
      name: "shift",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "time",
      label: "Time",
      field: "time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
   
    {
      name: "level_in_flash_vessel_4",
      label: "Level in Flash Vessel 4",
      field: "level_in_flash_vessel_4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_flash_vessel_3",
      label: "Level in Flash Vessel 3",
      field: "level_in_flash_vessel_3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_flash_vessel_2",
      label: "Level in Flash Vessel 2",
      field: "level_in_flash_vessel_2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_flash_vessel_1b",
      label: "Level in Flash Vessel 1B",
      field: "level_in_flash_vessel_1b",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_flash_vessel_1a",
      label: "Level in Flash Vessel 1A",
      field: "level_in_flash_vessel_1a",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_steam_condensate_tank",
      label: "Level in Steam Condensate Tank",
      field: "level_in_steam_condensate_tank",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_process_condensate_tank",
      label: "Level in Process Condensate Tank",
      field: "level_in_process_condensate_tank",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_pome_feed_tank",
      label: "Level in POME Feed Tank",
      field: "level_in_pome_feed_tank",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_intermediate_feed_tank",
      label: "Level in Intermediate Feed Tank",
      field: "level_in_intermediate_feed_tank",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "level_in_centrate_tank_b05b01",
      label: "Level in Centrate Tank B05B01",
      field: "level_in_centrate_tank_b05b01",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "concentrated_tank_b08b01",
      label: "Concentrated Tank B08B01",
      field: "concentrated_tank_b08b01",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "vaccum_at_condenser",
      label: "Vacuum at Condenser",
      field: "vaccum_at_condenser",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "steam_pressure_after_control_valve",
      label: "Steam Pressure After Control Valve",
      field: "steam_pressure_after_control_valve",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_in_steam_after_control_valve",
      label: "Temp in Steam After Control Valve",
      field: "temp_in_steam_after_control_valve",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_in_th_seal_water_inlet_line",
      label: "Temp in TH Seal Water Inlet Line",
      field: "temp_in_th_seal_water_inlet_line",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_of_feed_in_balance_tank_b01",
      label: "Temp of Feed in Balance Tank B01",
      field: "temp_of_feed_in_balance_tank_b01",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cooling_water_inlet_temp",
      label: "Cooling Water Inlet Temp",
      field: "cooling_water_inlet_temp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cooling_water_outlet_temp",
      label: "Cooling Water Outlet Temp",
      field: "cooling_water_outlet_temp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_of_flash_vessel_4",
      label: "Temp of Flash Vessel 4",
      field: "temp_of_flash_vessel_4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_of_flash_vessel_3",
      label: "Temp of Flash Vessel 3",
      field: "temp_of_flash_vessel_3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_of_flash_vessel_2",
      label: "Temp of Flash Vessel 2",
      field: "temp_of_flash_vessel_2",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_of_flash_vessel_1b",
      label: "Temp of Flash Vessel 1B",
      field: "temp_of_flash_vessel_1b",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_of_flash_vessel_1a",
      label: "Temp of Flash Vessel 1A",
      field: "temp_of_flash_vessel_1a",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "intermediate_tank_feed_temp_dccanter",
      label: "Intermediate Tank Feed Temp Decanter",
      field: "intermediate_tank_feed_temp_dccanter",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "feed_temp_at_inlet_of_decanter",
      label: "Feed Temp at Inlet of Decanter",
      field: "feed_temp_at_inlet_of_decanter",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "temp_in_tank_bo8b02",
      label: "Temp in Tank B08B02",
      field: "temp_in_tank_bo8b02",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "feed_flow_to_plant",
      label: "Feed Flow to Plant",
      field: "feed_flow_to_plant",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "flow_to_decanter",
      label: "Flow to Decanter",
      field: "flow_to_decanter",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "flow_to_w01a",
      label: "Flow to W01A",
      field: "flow_to_w01a",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "flow_to_w01a_total",
      label: "Flow to W01A Total",
      field: "flow_to_w01a_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "final_product_flow",
      label: "Final Product Flow",
      field: "final_product_flow",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "final_product_density",
      label: "Final Product Density",
      field: "final_product_density",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "final_product_flow_total",
      label: "Final Product Flow Total",
      field: "final_product_flow_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "flow_to_decanter_decanter_phe_total",
      label: "Flow to Decanter PHE Total",
      field: "flow_to_decanter_decanter_phe_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "feed_flow_to_plant_total",
      label: "Feed Flow to Plant Total",
      field: "feed_flow_to_plant_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "kwh",
      label: "KWH",
      field: "kwh",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "steam_condensate_flow",
      label: "Steam Condensate Flow",
      field: "steam_condensate_flow",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "process_condensate_flow",
      label: "Process Condensate Flow",
      field: "process_condensate_flow",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_product_outlet_day_total",
      label: "Total Product Outlet (Day Total)",
      field: "total_product_outlet_day_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_product_outlet_uom",
      label: "Total Product Outlet (UOM)",
      field: "total_product_outlet_uom",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_process_condensate_day_total",
      label: "Total Process Condensate (Day Total)",
      field: "total_process_condensate_day_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_process_condensate_uom",
      label: "Total Process Condensate (UOM)",
      field: "total_process_condensate_uom",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_steam_consumption_day_total",
      label: "Total Steam Consumption (Day Total)",
      field: "total_steam_consumption_day_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_steam_consumption_uom",
      label: "Total Steam Consumption (UOM)",
      field: "total_steam_consumption_uom",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_oil_production_day_total",
      label: "Total Oil Production (Day Total)",
      field: "total_oil_production_day_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "total_oil_production_day_uom",
      label: "Total Oil Production (Day UOM)",
      field: "total_oil_production_day_uom",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    
  ],

  etp_processing_report_data: [],
  etp_processing_report_columns: [
    {
      name: "sno",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      name: "date",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
      format: (val) => new Date(val).toLocaleDateString(), // Example date formatting
    },
    
    {
      name: "oil_grease_trap_starting_time",
      label: "Oil Grease Trap Starting Time",
      field: "oil_grease_trap_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
      // Example time formatting
    },
    {
      name: "oil_grease_trap_stopping_time",
      label: "Oil Grease Trap Stopping Time",
      field: "oil_grease_trap_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
      // Example time formatting
    },
    {
      name: "oil_grease_trap_no_of_hours_operated",
      label: "Oil Grease Trap Hours Operated",
      field: "oil_grease_trap_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_blower_no_1_starting_time",
      label: "Equilisation Tank Blower #1 Start Time",
      field: "equilisation_tank_blower_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
      // Example time formatting
    },
    {
      name: "equilisation_tank_blower_no_1_stopping_time",
      label: "Equilisation Tank Blower #1 Stop Time",
      field: "equilisation_tank_blower_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
      // Example time formatting
    },
    {
      name: "equilisation_tank_blower_no_1_no_of_hours_operated",
      label: "Equilisation Tank Blower #1 Hours Operated",
      field: "equilisation_tank_blower_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_blower_no_2_starting_time",
      label: "Equilisation Tank Blower #2 Start Time",
      field: "equilisation_tank_blower_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_blower_no_2_stopping_time",
      label: "Equilisation Tank Blower #2 Stop Time",
      field: "equilisation_tank_blower_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_blower_no_2_no_of_hours_operated",
      label: "Equilisation Tank Blower #2 Hours Operated",
      field: "equilisation_tank_blower_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_pump_no_1_starting_time",
      label: "Equilisation Tank Pump #1 Start Time",
      field: "equilisation_tank_pump_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_pump_no_1_stopping_time",
      label: "Equilisation Tank Pump #1 Stop Time",
      field: "equilisation_tank_pump_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_pump_no_1_no_of_hours_operated",
      label: "Equilisation Tank Pump #1 Hours Operated",
      field: "equilisation_tank_pump_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_pump_no_2_starting_time",
      label: "Equilisation Tank Pump #2 Start Time",
      field: "equilisation_tank_pump_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_pump_no_2_stopping_time",
      label: "Equilisation Tank Pump #2 Stop Time",
      field: "equilisation_tank_pump_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "equilisation_tank_pump_no_2_no_of_hours_operated",
      label: "Equilisation Tank Pump #2 Hours Operated",
      field: "equilisation_tank_pump_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cooling_tower_pump_no_1_starting_time",
      label: "Cooling Tower Pump #1 Start Time",
      field: "cooling_tower_pump_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cooling_tower_pump_no_1_stopping_time",
      label: "Cooling Tower Pump #1 Stop Time",
      field: "cooling_tower_pump_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cooling_tower_pump_no_1_no_of_hours_operated",
      label: "Cooling Tower Pump #1 Hours Operated",
      field: "cooling_tower_pump_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cooling_tower_pump_no_2_starting_time",
      label: "Cooling Tower Pump #2 Start Time",
      field: "cooling_tower_pump_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "cooling_tower_pump_no_2_stopping_time",
      label: "Cooling Tower Pump #2 Stop Time",
      field: "cooling_tower_pump_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "cooling_tower_pump_no_2_no_of_hours_operated",
      label: "Cooling Tower Pump #2 Hours Operated",
      field: "cooling_tower_pump_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "pre_heat_exchanger_no_1_starting_time",
      label: "Pre-Heat Exchanger #1 Start Time",
      field: "pre_heat_exchanger_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "pre_heat_exchanger_no_1_stopping_time",
      label: "Pre-Heat Exchanger #1 Stop Time",
      field: "pre_heat_exchanger_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "pre_heat_exchanger_no_1_no_of_hours_operated",
      label: "Pre-Heat Exchanger #1 Hours Operated",
      field: "pre_heat_exchanger_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "pre_heat_exchanger_no_2_starting_time",
      label: "Pre-Heat Exchanger #2 Start Time",
      field: "pre_heat_exchanger_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "pre_heat_exchanger_no_2_stopping_time",
      label: "Pre-Heat Exchanger #2 Stop Time",
      field: "pre_heat_exchanger_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "pre_heat_exchanger_no_2_no_of_hours_operated",
      label: "Pre-Heat Exchanger #2 Hours Operated",
      field: "pre_heat_exchanger_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "primary_clarifier_mechanism_starting_time",
      label: "Primary Clarifier Mechanism Start Time",
      field: "primary_clarifier_mechanism_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "primary_clarifier_mechanism_stopping_time",
      label: "Primary Clarifier Mechanism Stop Time",
      field: "primary_clarifier_mechanism_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "primary_clarifier_mechanism_no_of_hours_operated",
      label: "Primary Clarifier Mechanism Hours Operated",
      field: "primary_clarifier_mechanism_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "primary_clarifier_sludge_pump_starting_time",
      label: "Primary Clarifier Sludge Pump Start Time",
      field: "primary_clarifier_sludge_pump_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "primary_clarifier_sludge_pump_stopping_time",
      label: "Primary Clarifier Sludge Pump Stop Time",
      field: "primary_clarifier_sludge_pump_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "primary_clarifier_sludge_pump_no_of_hours_operated",
      label: "Primary Clarifier Sludge Pump Hours Operated",
      field: "primary_clarifier_sludge_pump_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "buffer_tank_pump_no_1_starting_time",
      label: "Buffer Tank Pump #1 Start Time",
      field: "buffer_tank_pump_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "buffer_tank_pump_no_1_stopping_time",
      label: "Buffer Tank Pump #1 Stop Time",
      field: "buffer_tank_pump_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "buffer_tank_pump_no_1_no_of_hours_operated",
      label: "Buffer Tank Pump #1 Hours Operated",
      field: "buffer_tank_pump_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "buffer_tank_pump_no_2_starting_time",
      label: "Buffer Tank Pump #2 Start Time",
      field: "buffer_tank_pump_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "buffer_tank_pump_no_2_stopping_time",
      label: "Buffer Tank Pump #2 Stop Time",
      field: "buffer_tank_pump_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "buffer_tank_pump_no_2_no_of_hours_operated",
      label: "Buffer Tank Pump #2 Hours Operated",
      field: "buffer_tank_pump_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "digester_agitator_starting_time",
      label: "Digester Agitator Start Time",
      field: "digester_agitator_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "digester_agitator_stopping_time",
      label: "Digester Agitator Stop Time",
      field: "digester_agitator_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "digester_agitator_no_of_hours_operated",
      label: "Digester Agitator Hours Operated",
      field: "digester_agitator_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "lamella_clarifier_recirculation_starting_time",
      label: "Lamella Clarifier Recirculation Start Time",
      field: "lamella_clarifier_recirculation_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "lamella_clarifier_recirculation_stopping_time",
      label: "Lamella Clarifier Recirculation Stop Time",
      field: "lamella_clarifier_recirculation_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "lamella_clarifier_recirculation_no_of_hours_operated",
      label: "Lamella Clarifier Recirculation Hours Operated",
      field: "lamella_clarifier_recirculation_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "cat_a_aerators_starting_time",
      label: "CAT A Aerators Start Time",
      field: "cat_a_aerators_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "cat_a_aerators_stopping_time",
      label: "CAT A Aerators Stop Time",
      field: "cat_a_aerators_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "cat_a_aerators_no_of_hours_operated",
      label: "CAT A Aerators Hours Operated",
      field: "cat_a_aerators_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "cat_b_aerators_starting_time",
      label: "CAT B Aerators Start Time",
      field: "cat_b_aerators_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "cat_b_aerators_stopping_time",
      label: "CAT B Aerators Stop Time",
      field: "cat_b_aerators_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "cat_b_aerators_no_of_hours_operated",
      label: "CAT B Aerators Hours Operated",
      field: "cat_b_aerators_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_mechanism_starting_time",
      label: "Secondary Clarifier A Mechanism Start Time",
      field: "secondary_clarifier_a_mechanism_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_mechanism_stopping_time",
      label: "Secondary Clarifier A Mechanism Stop Time",
      field: "secondary_clarifier_a_mechanism_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_mechanism_no_of_hours_operated",
      label: "Secondary Clarifier A Mechanism Hours Operated",
      field: "secondary_clarifier_a_mechanism_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_sludge_pump_no_1_starting_time",
      label: "Secondary Clarifier A Sludge Pump #1 Start Time",
      field: "secondary_clarifier_a_sludge_pump_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_sludge_pump_no_1_stopping_time",
      label: "Secondary Clarifier A Sludge Pump #1 Stop Time",
      field: "secondary_clarifier_a_sludge_pump_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_sludge_pump_no_1_no_of_hours_operated",
      label: "Secondary Clarifier A Sludge Pump #1 Hours Operated",
      field: "secondary_clarifier_a_sludge_pump_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_sludge_pump_no_2_starting_time",
      label: "Secondary Clarifier A Sludge Pump #2 Start Time",
      field: "secondary_clarifier_a_sludge_pump_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_sludge_pump_no_2_stopping_time",
      label: "Secondary Clarifier A Sludge Pump #2 Stop Time",
      field: "secondary_clarifier_a_sludge_pump_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_a_sludge_pump_no_2_no_of_hours_operated",
      label: "Secondary Clarifier A Sludge Pump #2 Hours Operated",
      field: "secondary_clarifier_a_sludge_pump_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "eat_aerators_starting_time",
      label: "EAT Aerators Start Time",
      field: "eat_aerators_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "eat_aerators_stopping_time",
      label: "EAT Aerators Stop Time",
      field: "eat_aerators_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "eat_aerators_no_of_hours_operated",
      label: "EAT Aerators Hours Operated",
      field: "eat_aerators_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_mechanism_starting_time",
      label: "Secondary Clarifier B Mechanism Start Time",
      field: "secondary_clarifier_b_mechanism_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_mechanism_stopping_time",
      label: "Secondary Clarifier B Mechanism Stop Time",
      field: "secondary_clarifier_b_mechanism_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_mechanism_no_of_hours_operated",
      label: "Secondary Clarifier B Mechanism Hours Operated",
      field: "secondary_clarifier_b_mechanism_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_sludge_pump_no_1_starting_time",
      label: "Secondary Clarifier B Sludge Pump #1 Start Time",
      field: "secondary_clarifier_b_sludge_pump_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_sludge_pump_no_1_stopping_time",
      label: "Secondary Clarifier B Sludge Pump #1 Stop Time",
      field: "secondary_clarifier_b_sludge_pump_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_sludge_pump_no_1_no_of_hours_operated",
      label: "Secondary Clarifier B Sludge Pump #1 Hours Operated",
      field: "secondary_clarifier_b_sludge_pump_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_sludge_pump_no_2_starting_time",
      label: "Secondary Clarifier B Sludge Pump #2 Start Time",
      field: "secondary_clarifier_b_sludge_pump_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_sludge_pump_no_2_stopping_time",
      label: "Secondary Clarifier B Sludge Pump #2 Stop Time",
      field: "secondary_clarifier_b_sludge_pump_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "secondary_clarifier_b_sludge_pump_no_2_no_of_hours_operated",
      label: "Secondary Clarifier B Sludge Pump #2 Hours Operated",
      field: "secondary_clarifier_b_sludge_pump_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "flash_mixer_dosing_pump_starting_time",
      label: "Flash Mixer Dosing Pump Start Time",
      field: "flash_mixer_dosing_pump_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "flash_mixer_dosing_pump_stopping_time",
      label: "Flash Mixer Dosing Pump Stop Time",
      field: "flash_mixer_dosing_pump_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "flash_mixer_dosing_pump_no_of_hours_operated",
      label: "Flash Mixer Dosing Pump Hours Operated",
      field: "flash_mixer_dosing_pump_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "clarifloculator_mechanism_starting_time",
      label: "Clarifloculator Mechanism Start Time",
      field: "clarifloculator_mechanism_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "clarifloculator_mechanism_stopping_time",
      label: "Clarifloculator Mechanism Stop Time",
      field: "clarifloculator_mechanism_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "clarifloculator_mechanism_no_of_hours_operated",
      label: "Clarifloculator Mechanism Hours Operated",
      field: "clarifloculator_mechanism_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_out_let_tank_pump_no_1_starting_time",
      label: "Final Outlet Tank Pump #1 Start Time",
      field: "final_out_let_tank_pump_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_out_let_tank_pump_no_1_stopping_time",
      label: "Final Outlet Tank Pump #1 Stop Time",
      field: "final_out_let_tank_pump_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_out_let_tank_pump_no_1_no_of_hours_operated",
      label: "Final Outlet Tank Pump #1 Hours Operated",
      field: "final_out_let_tank_pump_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_outlet_tank_pump_no_2_starting_time",
      label: "Final Outlet Tank Pump #2 Start Time",
      field: "final_outlet_tank_pump_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_outlet_tank_pump_no_2_stopping_time",
      label: "Final Outlet Tank Pump #2 Stop Time",
      field: "final_outlet_tank_pump_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_outlet_tank_pump_no_2_no_of_hours_operated",
      label: "Final Outlet Tank Pump #2 Hours Operated",
      field: "final_outlet_tank_pump_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "decanter_no_1_starting_time",
      label: "Decanter #1 Start Time",
      field: "decanter_no_1_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "decanter_no_1_stopping_time",
      label: "Decanter #1 Stop Time",
      field: "decanter_no_1_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "decanter_no_1_no_of_hours_operated",
      label: "Decanter #1 Hours Operated",
      field: "decanter_no_1_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "decanter_no_2_starting_time",
      label: "Decanter #2 Start Time",
      field: "decanter_no_2_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "decanter_no_2_stopping_time",
      label: "Decanter #2 Stop Time",
      field: "decanter_no_2_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "decanter_no_2_no_of_hours_operated",
      label: "Decanter #2 Hours Operated",
      field: "decanter_no_2_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "gas_flare_stack_starting_time",
      label: "Gas Flare Stack Start Time",
      field: "gas_flare_stack_starting_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "gas_flare_stack_stopping_time",
      label: "Gas Flare Stack Stop Time",
      field: "gas_flare_stack_stopping_time",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "gas_flare_stack_no_of_hours_operated",
      label: "Gas Flare Stack Hours Operated",
      field: "gas_flare_stack_no_of_hours_operated",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "initial_raw_eff_reading",
      label: "Initial Raw Efficiency Reading",
      field: "initial_raw_eff_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_raw_eff_reading",
      label: "Final Raw Efficiency Reading",
      field: "final_raw_eff_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "total_raw_eff_reading",
      label: "Total Raw Efficiency Reading",
      field: "total_raw_eff_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "initial_polishing_pond_reading",
      label: "Initial Polishing Pond Reading",
      field: "initial_polishing_pond_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_polishing_pond_reading",
      label: "Final Polishing Pond Reading",
      field: "final_polishing_pond_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "total_polishing_pond_reading",
      label: "Total Polishing Pond Reading",
      field: "total_polishing_pond_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "initial_gas_flow_meter_reading",
      label: "Initial Gas Flow Meter Reading",
      field: "initial_gas_flow_meter_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "final_gas_flow_meter_reading",
      label: "Final Gas Flow Meter Reading",
      field: "final_gas_flow_meter_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "total_gas_flow_meter_reading",
      label: "Total Gas Flow Meter Reading",
      field: "total_gas_flow_meter_reading",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "chemical_consumption_polyelectrolytes",
      label: "Chemical Consumption (Polyelectrolytes)",
      field: "chemical_consumption_polyelectrolytes",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "kg_polyelectrolytes",
      label: "KG Polyelectrolytes",
      field: "kg_polyelectrolytes",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "chemical_consumption_alum",
      label: "Chemical Consumption (Alum)",
      field: "chemical_consumption_alum",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "kg_alum",
      label: "KG Alum",
      field: "kg_alum",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      name: "chemical_consumption_urea",
      label: "Chemical Consumption (Urea)",
      field: "chemical_consumption_urea",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "kg_urea",
      label: "KG Urea",
      field: "kg_urea",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "chemical_consumption_dap",
      label: "Chemical Consumption (DAP)",
      field: "chemical_consumption_dap",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "kg_dap",
      label: "KG DAP",
      field: "kg_dap",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "chemical_consumption_others",
      label: "Chemical Consumption (Others)",
      field: "chemical_consumption_others",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "kg_other",
      label: "KG Other Chemicals",
      field: "kg_other",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      name: "power_energy_meter_1_initial",
      label: "Power Energy Meter 1 Initial",
      field: "power_energy_meter_1_initial",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "power_energy_meter_1_final",
      label: "Power Energy Meter 1 Final",
      field: "power_energy_meter_1_final",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "power_energy_meter_1_total",
      label: "Power Energy Meter 1 Total",
      field: "power_energy_meter_1_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "power_energy_meter_2_initial",
      label: "Power Energy Meter 2 Initial",
      field: "power_energy_meter_2_initial",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "power_energy_meter_2_final",
      label: "Power Energy Meter 2 Final",
      field: "power_energy_meter_2_final",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "power_energy_meter_2_total",
      label: "Power Energy Meter 2 Total",
      field: "power_energy_meter_2_total",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: { fontWeight: "bold" },
    },
    {
      name: "remarks",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      align: "left",
      headerStyle: { fontWeight: "bold" },
    },
    
  ],

  unit_one_log_report_data: [],
  unit_one_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit ",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    // {
    //   align: "center",
    //   label: "Shift",
    //   field: "shift",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },
    {
      name: "date",
      label: "Date ",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_meter_description",
      label: "unit one meter sdescription",
      field: "unit_one_meter_description",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " unit_one_mw_turbine",
      label: "unit one mw turbine",
      field: "unit_one_mw_turbine",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " unit_one_epdcl_unit",
      label: "  unit one epdcl unit",
      field: "unit_one_epdcl_unit",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_three_eight_zero_kva_two",
      label: " unit one three eight zero kva two",
      field: "unit_one_three_eight_zero_kva_two",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " unit_one_one_two_five_kva",
      label: "unit one one two five kva",
      field: "unit_one_one_two_five_kva",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " unit_one_lighting_a_zero_seven_nine",
      label: "unit one lighting a zero seven nine",
      field: "unit_one_lighting_a_zero_seven_nine",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_corporate_office",
      label: "unit one corporate office",
      field: "unit_one_corporate_office",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_admin",
      label: "unit one admin",
      field: "unit_one_admin",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_ramp_office_acs",
      label: "unit one ramp office acs",
      field: "unit_one_ramp_office_acs",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_ramp_office_lighting",
      label: "unit one ramp office lighting",
      field: "unit_one_ramp_office_lighting",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_a_zero_seven_nine_kernal_mcc_five",
      label: "unit one a zero seven nine kernal mcc five",
      field: "unit_one_a_zero_seven_nine_kernal_mcc_five",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_a_zero_seven_nine_sfb_handling_mcc_two",
      label: "unit one a zero seven nine sfb handling mcc two",
      field: "unit_one_a_zero_seven_nine_sfb_handling_mcc_two",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " unit_one_a_zero_seven_nine_pump_house_mcc_eight",
      label: " unit one a zero seven nine pump house mcc eight",
      field: "unit_one_a_zero_seven_nine_pump_house_mcc_eight",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_a_zero_seven_nine_press_section_mcc_three",
      label: "unit one a zero seven nine press section mcc three",
      field: "unit_one_a_zero_seven_nine_press_section_mcc_three",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_a_zero_seven_nine_marshaling_yrd_mcc_one",
      label: "unit one a zero seven nine marshaling yrd mcc one",
      field: "unit_one_a_zero_seven_nine_marshaling_yrd_mcc_one",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "unit_one_a_zero_seven_nine_clarification_mcc_four",
      label: "unit one a zero seven nine clarification mcc four",
      field: "unit_one_a_zero_seven_nine_clarification_mcc_four",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " unit_one_a_zero_seven_mcc_seven",
      label: " unit one a zero seven mcc seven",
      field: "unit_one_a_zero_seven_mcc_seven",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " unit_one_a_zero_seven_mcc_six",
      label: "unit one a zero seven mcc six",
      field: "unit_one_a_zero_seven_mcc_six",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "switch_yard_apseb_incomer_feeder_one",
      label: "switch yard apseb incomer feeder one",
      field: "switch_yard_apseb_incomer_feeder_one",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " switch_yard_apseb_supply_to_new_mee_plant_feeder_two",
      label: " switch yard apseb supply to new mee plant feeder two",
      field: "switch_yard_apseb_supply_to_new_mee_plant_feeder_two",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "  switch_yard_apseb_supply_at_old_pcc_feeder_three",
      label: "  switch yard apseb supply at old pcc feeder three",
      field: "switch_yard_apseb_supply_at_old_pcc_feeder_three",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " mee_plant_new_mee_plant",
      label: " mee plant new mee plant",
      field: "mee_plant_new_mee_plant",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " mee_plant_dryer",
      label: "mee plant dryer",
      field: "mee_plant_dryer",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " mee_plant_cooling_tower",
      label: "mee plant cooling tower",
      field: "mee_plant_cooling_tower",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "mee_plant_tfh",
      label: "mee plant tfh",
      field: "mee_plant_tfh",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "mee_plant_old_mee_plat",
      label: "mee plant old mee plat",
      field: "mee_plant_old_mee_plat",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "mee_plant_new_etp",
      label: "mee plant new etp",
      field: "mee_plant_new_etp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "mee_plant_esp",
      label: "mee plant esp",
      field: "mee_plant_esp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gen_details_tg_units",
      label: "gen details tg units",
      field: "gen_details_tg_units",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gen_details_apseb_units",
      label: "gen details apseb units",
      field: "gen_details_apseb_units",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gen_details_dg_units",
      label: "gen details dg units",
      field: "gen_details_dg_units",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "gen_details_diesel_consump_ltrs",
      label: "gen details diesel consump ltrs",
      field: "gen_details_diesel_consump_ltrs",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  ],

  unit_two_log_report_data: [],
  unit_two_log_columns: [
    {
      align: "center",
      label: "sno",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit ",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "date",
      label: "Date ",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Meter Description",
      label: "Meter Description",
      field: "unit_two_meter_description",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "APSEB",
      label: "APSEB",
      field: "unit_two_apseb",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "3MW Turbine",
      label: "3MW Turbine",
      field: "unit_two_3mw_turbine",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      name: "APSEB unit-two",
      label: "APSEB unit-two",
      field: "unit_two_apseb_unit_two",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "750KVA-1",
      label: "750KVA-1",
      field: "unit_two_seven_fifty_kva_one",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "750KVA-2",
      label: "750KVA-2",
      field: "unit_two_seven_fifty_kva_two",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Admin",
      label: "Admin",
      field: "unit_two_admin",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "WTP-MCC-15",
      label: "WTP-MCC-15",
      field: "unit_two_wtp_mcc_fifteen",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "RAMP Office",
      label: "RAMP Office",
      field: "unit_two_ramp_office",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Welding DB",
      label: "Welding DB",
      field: "unit_two_welding_db",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Turbine Utilities MCC-22",
      label: "Turbine Utilities MCC-22",
      field: "unit_two_turbine_utilities_mcc22",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
   
    {
      name: "Pulvarisation MCC-23",
      label: "Pulvarisation MCC-23",
      field: "unit_two_pulvarisation_mcc23",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "ORS-MCC-2",
      label: "ORS-MCC-2",
      field: "unit_two_ors_mcc_two",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "ORS-MCC-2A",
      label: "ORS-MCC-2A",
      field: "unit_two_ors_mcc_two_A",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "OPS-MCC-5",
      label: "OPS-MCC-5",
      field: "unit_two_ops_mcc_five",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "OPS-MCC-5A",
      label: "OPS-MCC-5A",
      field: "unit_two_ops_mcc_five_A",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "NRS & KRS-MCC-3",
      label: "NRS & KRS-MCC-3",
      field: "unit_two_nrs_and_krs_mcc_3",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "NRS & KRS-MCC-3A",
      label: "NRS & KRS-MCC-3A",
      field: "unit_two_nrs_and_krs_mcc_3A",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "EFB Pressing MCC-4",
      label: "EFB Pressing MCC-4",
      field: "unit_two_ops_efb_pressing_mcc_4",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "EFB Pressing MCC-4 A",
      label: "EFB Pressing MCC-4 A",
      field: "unit_two_ops_efb_pressing_mcc_4A",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "BHS-MCC-1",
      label: "BHS-MCC-1",
      field: "unit_two_bhs_mcc_one",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "BHS-MCC-1A",
      label: "BHS-MCC-1A",
      field: "unit_two_bhs_mcc_one_A",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Kernal 1ST Pressing MCC-6A",
      label: "Kernal 1ST Pressing MCC-6A",
      field: "unit_two_kernal_one_st_pressing_mcc_sixA",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Kernal 2ST Pressing MCC-6B",
      label: "Kernal 2ST Pressing MCC-6B",
      field: "unit_two_kernal_two_st_pressing_mcc_sixB",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Kernal 2ST Pressing MCC-6C",
      label: "Kernal 2ST Pressing MCC-6C",
      field: "unit_two_kernal_two_st_pressing_mcc_sixC",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Plant Lighting-A080",
      label: "Plant Lighting-A080",
      field: "unit_two_plant_lighting_A080",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "UF & RO",
      label: "UF & RO",
      field: "unit_two_uf_and_ro",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "ETP",
      label: "ETP",
      field: "unit_two_etp",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "BOILER-1080",
      label: "BOILER-1080",
      field: "unit_two_boiler_A080",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: " ASH & FUEL Handling",
      label: "ASH & FUEL Handling",
      field: "unit_two_ash_and_fuel_handling",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Work Shop (Hr Office)",
      label: "Work Shop (Hr Office)",
      field: "unit_two_workshop_hr_office",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "LAB",
      label: "LAB",
      field: "unit_two_lab",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "DG",
      label: "DG",
      field: "unit_two_dg",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Unit-1",
      label: "unit two unit one",
      field: "unit_two_unit_one",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Bus Coupler",
      label: "Bus Coupler",
      field: "unit_two_bus_coupler",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "TG supply to new mee plant PCC",
      label: "TG supply to new mee plant PCC",
      field: "unit_two_tg_supply_to_new_mee_plant_pcc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "APSEB to New Mee plant PCC",
      label: "APSEB to New Mee plant PCC",
      field: "unit_two_apseb_to_new_mee_plant_pcc",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "New Mee Plant",
      label: "New Mee Plant",
      field: "unit_two_new_mee_plant",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Dryer",
      label: "Dryer",
      field: "unit_two_dryer",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Cooling tower",
      label: "Cooling tower",
      field: "unit_two_cooling_tower",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "TFH",
      label: "TFH",
      field: "unit_two_tfh",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Spare",
      label: "Spare",
      field: "unit_two_spare",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "T.G Units",
      label: "T.G Units",
      field: "gen_details_tg_units",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "APSEB Units",
      label: "APSEB Units",
      field: "gen_details_apseb_units",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "D.G Units",
      label: "D.G Units",
      field: "gen_details_dg_units",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "Diesel Consump LTRS",
      label: "Diesel Consump LTRS",
      field: "gen_details_diesel_consump_ltrs",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "P.K.O",
      label: "P.K.O",
      field: "gen_details_pko",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
  ],
  boiler_station_log_report_data: [],
  boiler_station_log_columns: [
    {
      align: "center",
      label: "S.No",
      field: "index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      name: "actions",
      label: "Edit ",
      field: "",
      headerClasses: "bg-light-blue-1 text-black",
      align: "center",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Date",
      field: "date",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    // {
    //   align: "center",
    //   label: "Application Type",
    //   field: "app_type",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },
    {
      align: "center",
      label: "Boiler Load (%)",
      field: "boiler_load",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    // {
    //   align: "center",
    //   label: "Break Down Hours From",
    //   field: "break_down_hours_from",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },
    // {
    //   align: "center",
    //   label: "Break Down Hours To",
    //   field: "break_down_hours_to",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },
    // {
    //   align: "center",
    //   label: "Total Break Down Hours",
    //   field: "break_down_total_hours",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },

    {
      align: "center",
      label: "Date Time",
      field: "dateTime",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Deaerator Outlet Temp (°C)",
      field: "deaerator_outlet_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "DM Water Stock (L)",
      field: "dm_water_stock_ltrs",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Drum Water Level (%)",
      field: "drum_water_lever_percentage",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Economiser Outlet Flue Gas Temp (°C)",
      field: "economiser_outlet_flue_gas_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Economiser Outlet Water Temp (°C)",
      field: "economiser_outlet_water_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "FD Fan Outlet Draught",
      field: "fd_fan_outlet_draught",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Feed Water Flow Readings (Closing)",
      field: "feed_water_flow_readings_closing",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Feed Water Flow Readings (Opening)",
      field: "feed_water_flow_readings_opening",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Flue Gas Temp (°C)",
      field: "flue_gas_temp",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Furnace Pressure",
      field: "furnace_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "FW Pump Discharge Pressure",
      field: "fw_pump_dis_pressures",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "ID Fan Inlet Draught",
      field: "id_fan_inlet_draught",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Main Steam Pressure",
      field: "main_steam_pressure",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Main Steam Temperature (°C)",
      field: "main_steam_temperature",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "MDC Inlet Draught",
      field: "mdc_inlet_draught",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Plant Code",
      field: "plant_code",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Plant Name",
      field: "plant_name",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Reason or Rectification",
      field: "reason_or_rectification",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Remarks",
      field: "remarks",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "SA Fan Outlet Draught",
      field: "sa_fan_outlet_draught",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    {
      align: "center",
      label: "Shift",
      field: "shift",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },

    {
      align: "center",
      label: "User Name",
      field: "user_name",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: {
        fontWeight: "bold",
      },
    },
    // {
    //   align: "center",
    //   label: "User Role",
    //   field: "user_role",
    //   headerClasses: "bg-light-blue-1 text-black",
    //   headerStyle: {
    //     fontWeight: "bold",
    //   },
    // },
  ],

    kernel_station_break_downs_columns :[
     {
      align: "center",
      label: "sno",
      field: "break_down_index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Break down hours From",
      field: "break_down_hours_from",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Break down hours To ",
      field: "break_down_hours_to",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Break down total hours",
      field: "break_down_total_hours",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },

    {
      align: "center",
      label: "Reason / Rectification",
      field: "reason_or_rectification",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
  ],
  boiler_station_break_downs_columns :[
     {
      align: "center",
      label: "S.No",
      field: "break_down_index",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    
    {
      align: "center",
      label: "Break down hours From",
      field: "break_down_hours_from",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Break down hours To ",
      field: "break_down_hours_to",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
    {
      align: "center",
      label: "Break down total hours",
      field: "break_down_total_hours",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },

    {
      align: "center",
      label: "Reason / Rectification",
      field: "reason_or_rectification",
      headerClasses: "bg-light-blue-1 text-black",
      headerStyle: { fontWeight: "bold" },
    },
   
  ],
});
const mutations = {
  SET_STERILISATION_LOG_REPORT_DATA(state, rows) {
    state.sterilisation_log_report_data = rows;
  },
  SET_Turbine_LOG_REPORT_DATA(state, rows) {
    state.turbine_log_report_data = rows;
  },
  SET_BOILER_LOG_REPORT_DATA(state, rows) {
    state.boiler_log_report_data = rows;
  },
  SET_SHIFT_LOG_REPORT_DATA(state, rows) {
    state.shift_log_report_data = rows;
  },

  SET_CLARIFIER_LOG_REPORT_DATA(state, rows) {
    state.clarifier_log_report_data = rows;
  },

  SET_PRESS_STATION_LOG_REPORT_DATA(state, rows) {
    state.press_station_log_report_data = rows;
  },

  SET_THERMIC_FLUID_LOG_REPORT_DATA(state, rows) {
    state.thermic_fluid_heater_log_report_data = rows;
  },
  SET_SLUDGE_DRYER_LOG_REPORT_DATA(state, rows) {
    state.sludge_dryer_log_report_data = rows;
  },

  SET_KERNEL_STATION_LOG_REPORT_DATA(state, rows) {
    state.kernel_station_log_report_data = rows;
  },

  SET_DAILY_LOG_SHEET_FOR_RO_PLANT_REPORT_DATA(state, rows) {
    state.daily_log_sheet_for_ro_plant_data = rows;
  },

  SET_DAILY_LOG_SHEET_FOR_UF_AND_RO_PLANT_REPORT_DATA(state, rows) {
    state.daily_log_sheet_for_uf_and_ro_plant_report_data = rows;
  },

  SET_EFB_SECTION_LOG_REPORT_DATA(state, rows) {
    state.efb_section_report_data = rows;
  },
  SET_FFB_GRADING_LOG_REPORT_DATA(state, rows) {
    state.ffb_grading_report_data = rows;
  },
  SET_EXPELLER_SECTION_LOG_REPORT_DATA(state, rows) {
    state.expeller_section_report_data = rows;
  },
  SET_MW_TURBO_LOG_REPORT_DATA(state, rows) {
    state.log_sheet_3mw_turbo_report_data = rows;
  },
  SET_DAILY_PROCESS_LOG_REPORT_DATA(state, rows) {
    state.daily_process_log_report_data = rows;
  },
  CLEAR_STERILISATION_LOG_REPORT_DATA(state) {
    state.sterilisation_log_report_data = [];
  },
  CLEAR_TURBINE_LOG_REPORT_DATA(state) {
    state.turbine_log_report_data = [];
  },
  CLEAR_BOILER_LOG_REPORT_DATA(state) {
    state.boiler_log_report_data = [];
  },
  CLEAR_SHIFT_LOG_REPORT_DATA(state) {
    state.shift_log_report_data = [];
  },
  CLEAR_PRESSTATION_LOG_REPORT_DATA(state) {
    state.press_station_log_report_data = [];
  },

  SET_ANALYSIS_RESULT_FROM_KERNEL_RECOVERY_DATA(state, rows) {
    state.analysis_result_from_kernel_recovery_data = rows;
  },

  SET_FOUR_EFFECT_PLATE_EVAPORATOR_REPORT_DATA(state, rows) {
    state.four_effect_plate_evaporator_report_data = rows;
  },

  SET_ETP_PROCESSING_REPORT_DATA(state, rows) {
    state.etp_processing_report_data = rows;
  },

  SET_UNIT_ONE_LOG_REPORT_DATA(state, rows) {
    state.unit_one_log_report_data = rows;
  },
  SET_UNIT_TWO_LOG_REPORT_DATA(state, rows) {
    state.unit_two_log_report_data = rows;
  },
  SET_BOILER_STATION_LOG_REPORT_DATA(state, rows) {
    state.boiler_station_log_report_data = rows;
  },

  CLEAR_FOUR_EFFECT_PLATE_EVAPORATOR_REPORT_DATA(state) {
    state.four_effect_plate_evaporator_report_data = [];
  },

  CLEAR_ANALYSIS_RESULT_FROM_KERNEL_RECOVERY_DATA(state) {
    state.analysis_result_from_kernel_recovery_data = [];
  },

  CLEAR_ETP_PROCESSING_REPORT_DATA(state) {
    state.shift_log_report_data = [];
  },

  CLEAR_UNIT_ONE_LOG_REPORT_DATA(state) {
    state.unit_one_log_report_data = [];
  },
  CLEAR_UNIT_TWO_LOG_REPORT_DATA(state) {
    state.unit_two_log_report_data = [];
  },
  CLEAR_BOILER_STATION_LOG_REPORT_DATA(state) {
    state.boiler_station_log_report_data = [];
  },
};
const actions = {
  loadReportWiseSterilizationLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      const queryParams = new URLSearchParams(payload).toString();

      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/sterilizationStationLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_STERILISATION_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Sterilisastion Log Report data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  async loadReportWiseTurbineLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    const queryParams = new URLSearchParams(payload).toString();

    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/turbineLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_Turbine_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Turbine Log Report data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  async loadReportWiseBoilerLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();

    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/boilerLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_BOILER_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Boiler Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseShiftLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/shiftLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        // console.log("1803",response)

        if (response.ok) {
          const rows = await response.json();
          // console.log("1811",rows)
          commit("SET_SHIFT_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Boiler Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseClarifierLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/clarificationLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_CLARIFIER_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Clarifier Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWisePressStationLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/pressStationLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_PRESS_STATION_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Press Station Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseThermicFluidHeaterLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/thermicFluidHeaterLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_THERMIC_FLUID_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Thermic Fluid Heater Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseSludgeDryerLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/sludgeDryerReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (response.ok) {
          const rows = await response.json();
          commit("SET_SLUDGE_DRYER_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Sludge Dryer Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseKernelStationLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/kernelStationReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_KERNEL_STATION_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Kernel Station Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseDailyLogSheetForROPlantData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/dailyLogSheetForROPlantLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_DAILY_LOG_SHEET_FOR_RO_PLANT_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Daily Log Sheet For RO Plant Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseDailyLogSheetForUFandROPlantData(
    { commit, dispatch },
    payload
  ) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/dailyLogSheetForUFAndROPlantReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_DAILY_LOG_SHEET_FOR_UF_AND_RO_PLANT_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Daily Log Sheet For RO Plant Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseDailyLogSheetForEFBSectionLogData(
    { commit, dispatch },
    payload
  ) {

    console.log("442532",payload)
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/eFBSectionLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_EFB_SECTION_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to EFB Section Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseFFBGradingLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/fFBGradingLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_FFB_GRADING_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to EFB Section Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseExpellerSectionLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/expellerSectionLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_EXPELLER_SECTION_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Expeller Section Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWise3MWDataLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/logSheetOf3MWTurboReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_MW_TURBO_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to 3MW Turbo Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseDailyProcessControlReport({ commit, dispatch }, payload) {
    // console.log("payload",payload)
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/dailyProcessControlLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_DAILY_PROCESS_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to 3MW Turbo Log Report Data");
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseAnalysisResultFromRecoveryPlantData(
    { commit, dispatch },
    payload
  ) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/analysisResultFromKernelLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_ANALYSIS_RESULT_FROM_KERNEL_RECOVERY_DATA", rows);
        } else {
          throw new Error(
            "Failed to Analysis Result Form Kernel Recovery Data"
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  async loadReportWiseFourEffectPlateEvaporatorReportData(
    { commit, dispatch },
    payload
  ) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
   
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/fourEffectPlateEvaporatorLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        // console.log("1803",response)

        if (response.ok) {
          const rows = await response.json();
          commit("SET_FOUR_EFFECT_PLATE_EVAPORATOR_REPORT_DATA", rows);
        } else {
          throw new Error(
            "Failed to Analysis Result Form Kernel Recovery Data"
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseETPProcessingReportData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();

    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/eTPProcessingLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (response.ok) {
          const rows = await response.json();
          commit("SET_ETP_PROCESSING_REPORT_DATA", rows);
        } else {
          throw new Error(
            "Failed to Analysis Result Form Kernel Recovery Data"
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseUnitOneLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/unit1DailyReadingsLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.ok) {
          const rows = await response.json();
          commit("SET_UNIT_ONE_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Unit One Report Data");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },
  loadReportWiseUnitTwoLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/unit2DailyReadingsLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        // console.log("1803",response)

        if (response.ok) {
          const rows = await response.json();
          // console.log("1811",rows)
          commit("SET_UNIT_TWO_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Unit Two Report Data");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  loadReportWiseBoilerStationLogData({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });

    const queryParams = new URLSearchParams(payload).toString();
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          `http://localhost/pflipalmpg/web-services/MillOperations/boilerStationLogReport.php?${queryParams}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        // console.log("1803",response)

        if (response.ok) {
          const rows = await response.json();
          commit("SET_BOILER_STATION_LOG_REPORT_DATA", rows);
        } else {
          throw new Error("Failed to Boiler Station Log Report Data");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  async updateSterilisationStationLog({ commit, dispatch }, payload) {

    let user = JSON.parse(localStorage.getItem("userDetails"));
    dispatch("alerts_loaders/startLoading", "", { root: true });

    try {
      const response = await fetch(
        "http://localhost/pflipalmpg/web-services/MillOperations/sterilizationStationLogUpdatePutM.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();
      // console.log("1998",result)

      if (result.IsDataUploaded == true) {
        dispatch("loadReportWiseSterilizationLogData", payload);
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Sterilisation Details Updated successful!",
            type: "positive",
          },
          { root: true }
        );
      } else {
        dispatch(
          "alerts_loaders/showAlert",
          { msg: "Update failed!", type: "negative" },
          { root: true }
        );
      }
    } catch (error) {
      dispatch(
        "alerts_loaders/showAlert",
        {
          msg: "Error While Loading Data",
          type: "negative",
        },
        { root: true }
      );
    } finally {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
    }
  },

  updateTurbineLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/turbineLogUpdatePutM.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );
        // console.log("response",response)
        const result = await response.json();
        // console.log("result",result)
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseTurbineLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Successfully updated the turbine log details",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error in updating the turbine log details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateBoilerLog({ commit, dispatch }, payload) {

    console.log("12677",payload)
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/boilerLogUpdatePutM.php",

          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );
        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseBoilerLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Successfully Updated the Boiler Log Details",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: "Error in updating boiler log details", type: "negative" },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateShiftLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/shiftLogUpdatePutM.php",

          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseShiftLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Shift Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: "Error in Updating Shift Log Details", type: "negative" },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updatePressStationLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });
      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/pressStaionLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWisePressStationLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Press Station Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: "Error in Updating Shift Log Details", type: "negative" },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateDailyLogRo({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/dailyLogSheetForROPlantLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseDailyLogSheetForROPlantData",payload)
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Daily Log Sheet for RO Plant Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error in Updating Daily Log Sheet for RO Plant Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateDailyLogRoUf({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/UFAndROLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {

          dispatch("loadReportWiseDailyLogSheetForUFandROPlantData",payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Daily Log Sheet for UF & RO Plant Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error in Updating Daily Log Sheet for UF & RO Plant Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateSludgeDryerLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/sludgeDryerLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseSludgeDryerLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Sludge Dryer Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error in Updating Sludge Dryer Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateEfbSection({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch("http://localhost/pflipalmpg/web-services/MillOperations/efbSectionLogUpdate.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseDailyLogSheetForEFBSectionLogData",payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "EFB Section Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error in Updating EFB Section Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateFfbSection({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch("http://localhost/pflipalmpg/web-services/MillOperations/ffbGradingReportLogUpdate.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseFFBGradingLogData",payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "FFB Section Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error in Updating FFB Section Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateFourEffectPlateLogSheet({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/fourEffectPlateEvaporatorLogReport.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseFourEffectPlateEvaporatorReportData",payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "4Effect Plate Evaporator Log Sheet Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error in 4Effect Plate Evaporator Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateAnalysisResultFormKernel({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/analysisResultFromKernelLogUpdate.php",

          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {

          dispatch("loadReportWiseAnalysisResultFromRecoveryPlantData",payload)
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Analysis Result From Kernel Recovery Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Error Analysis Result From Kernel Recovery Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },
  updateETPProcessingForm({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/eTPProcessingLogReport.php",

          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "ETP processing Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: "ETP processing Log Details", type: "negative" },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },
  updateClarificationLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/clarificationLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseClarifierLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: " clarification Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: "clarification processing Log Details", type: "negative" },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateETPProcessing({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/etpProcessingLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseETPProcessingReportData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "ETP Processing Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated ETP Processing Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateUnitTwo({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/unit2DailyReadingsLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseUnitTwoLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Unit Two Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: "Failed to updated Unit Two Log Details", type: "negative" },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateUnitOne({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/unit1DailyReadingsLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseUnitOneLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Unit One Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: "Failed to updated Unit One Log Details", type: "negative" },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateBoilerStationLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/boilerStationLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseBoilerStationLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Boiler Station Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Boiler Station Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateExpellerSectionLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/expellerSectionLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseExpellerSectionLogData", payload);

          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Expeller Section Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Expeller Section Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateFourEffectPlateEvaporator({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/4EffectPlateEvaporatorLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseFourEffectPlateEvaporatorReportData",payload
          )
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Four Effect Plate Section Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Four Effect Plate Section Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateAnalysisRecoveryPlant({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/analysisResultFromKernelLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch(
            "loadReportWiseAnalysisResultFromRecoveryPlantData",
            payload
          );
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Analysis Recovery Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Analysis Recovery Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateThermicFluidLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/ThermicFluidHeaterLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseThermicFluidHeaterLogData", payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Daily Process Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Daily Process Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateDailyProcessControl({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/dailyProcessControlUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {

          dispatch("loadReportWiseDailyProcessControlReport",payload);
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Daily Process Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Daily Process Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },
  updateKernelStationLog({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/kernelStationLogUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {
          dispatch("loadReportWiseKernelStationLogData", payload);

          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Daily Kernel Station Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Kernel Station Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  updateThreeMwTurbo({ commit, dispatch }, payload) {
    dispatch("alerts_loaders/startLoading", "", { root: true });
    setTimeout(async () => {
      dispatch("alerts_loaders/stopLoading", "", { root: true });

      try {
        const response = await fetch(
          "http://localhost/pflipalmpg/web-services/MillOperations/3mwTurboLogSheetUpdate.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        const result = await response.json();
        if (result.IsDataUploaded == true) {

          dispatch("loadReportWise3MWDataLogData",payload)
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Daily 3MW Turbo Log Details Successfully Updated ",
              type: "positive",
            },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            {
              msg: "Failed to updated Daily 3MW Turbo Log Details",
              type: "negative",
            },
            { root: true }
          );
        }
      } catch (error) {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
      }
    }, 1500);
  },

  initDB(storeName) {
    const request = indexedDB.open("millOperationsFormDataDB", 2);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Create the object store if it doesn't already exist
      if (!db.objectStoreNames.contains(storeName)) {
        db.createObjectStore(storeName, {
          keyPath: "id",
          autoIncrement: true,
        });
      }
    };

    request.onsuccess = (event) => {
      this.db = event.target.result;
    };

    request.onerror = (event) => {
      console.error("IndexedDB error:", event.target.error);
    };
  },
  updateUserPassword({ commit, dispatch }, payload) {
    axios
      .put(`${ApiEndPoint}/reports/changeUserPassword`, payload)

      .then((response) => {
        if (response.statusText == "OK") {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: response.data.message, type: "positive" },
            { root: true }
          );
        } else {
          dispatch(
            "alerts_loaders/showAlert",
            { msg: response.data.message, type: "negative" },
            { root: true }
          );
        }
      })
      .catch((error) => {
        dispatch(
          "alerts_loaders/showAlert",
          {
            msg: "Error While Loading Data",
            type: "negative",
          },
          { root: true }
        );
        console.log("error");
      });
  },
};

const getters = {
  sterilisation_log_report_data: (state) => state.sterilisation_log_report_data,
  turbine_log_report_data: (state) => state.turbine_log_report_data,
  boiler_log_report_data: (state) => state.boiler_log_report_data,
  shift_log_report_data: (state) => state.shift_log_report_data,

  clarifier_log_report_data: (state) => state.clarifier_log_report_data,
  press_station_log_report_data: (state) => state.press_station_log_report_data,
  thermic_fluid_heater_log_report_data: (state) =>
    state.thermic_fluid_heater_log_report_data,
  sludge_dryer_log_report_data: (state) => state.sludge_dryer_log_report_data,
  kernel_station_log_report_data: (state) =>
    state.kernel_station_log_report_data,
  daily_log_sheet_for_ro_plant_data: (state) =>
    state.daily_log_sheet_for_ro_plant_data,

  daily_log_sheet_for_uf_and_ro_plant_report_data: (state) =>
    state.daily_log_sheet_for_uf_and_ro_plant_report_data,
  efb_section_report_data: (state) => state.efb_section_report_data,
  ffb_grading_report_data: (state) => state.ffb_grading_report_data,
  expeller_section_report_data: (state) => state.expeller_section_report_data,
  log_sheet_3mw_turbo_report_data: (state) =>
    state.log_sheet_3mw_turbo_report_data,
  daily_process_log_report_data: (state) => state.daily_process_log_report_data,
  four_effect_plate_evaporator_report_data: (state) =>
    state.four_effect_plate_evaporator_report_data,
  analysis_result_from_kernel_recovery_data: (state) =>
    state.analysis_result_from_kernel_recovery_data,
  etp_processing_report_data: (state) => state.state.etp_processing_report_data,
  unit_one_log_report_data: (state) => state.unit_one_log_report_data,
  unit_two_log_report_data: (state) => state.unit_two_log_report_data,
  boiler_station_log_report_data: (state) =>
    state.boiler_station_log_report_data,
};
export const reports = {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
