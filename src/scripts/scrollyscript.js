var mapScroller = scrollama();

mapScroller
    .setup({
        step: ".step",
        offset: 0.5
    })
    .onStepEnter(function (response) {
        var mapId = response.element.dataset.map;
        if (mapId) {
            document.querySelectorAll(".map-layer").forEach(function (layer) {
                layer.classList.toggle("visible", layer.dataset.map === mapId);
            });
        }
    });

window.addEventListener("resize", function () {
    mapScroller.resize();
});
