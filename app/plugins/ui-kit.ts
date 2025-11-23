import { defineNuxtPlugin } from '#app'
import { UIButton } from 'ui-kit'
import 'ui-kit/styles'


export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.component('UiButton', UIButton)
    // nuxtApp.vueApp.component('UiInput', Input)
})
