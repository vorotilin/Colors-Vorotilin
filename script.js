let refData = {};

document.addEventListener('DOMContentLoaded', () => {
    const vueApp = PetiteVue.createApp({
        rayCounter: 1,
        angle: 45,
        refIndex: 1.5
    });
    
    vueApp.mount();
    
    const vueElement = document.querySelector('[v-scope]');
    refData = vueElement.__vue_app__.instance.$data;
});

function getRefData() {
    return refData;
}