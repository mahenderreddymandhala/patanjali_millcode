import Vue from 'vue'
import Vuex from 'vuex'

import milloperations from './milloperations'
import {reports} from './milloperations/reports'
import { alerts_loaders } from "./milloperations/alerts_loaders";
import {indexedDb} from "./milloperations/indexedDb"
import JsonExcel from "vue-json-excel";



Vue.use(Vuex)
Vue.component("downloadExcel", JsonExcel);

/*
 * If not building with SSR mode, you can
 * directly export the Store instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Store instance.
 */

export default function (/* { ssrContext } */) {
  const Store = new Vuex.Store({
    modules: {
      milloperations,
      reports,
      alerts_loaders,
      indexedDb,  
    },

    strict: process.env.DEBUGGING
  })

  return Store

  
}
