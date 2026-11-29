tests.register("Stacked column next to wide column", 20, () => {
    const config = getDefaultConfig();
    const { qtMock, workspaceMock, world } = init(config);

    const nStacked = 5;
    const stackedClients = workspaceMock.createClients(nStacked);
    for (let i = 1; i < nStacked; i++) {
        workspaceMock.activeWindow = stackedClients[i];
        qtMock.fireShortcut("karousel-window-move-left");
    }
    qtMock.fireShortcut("karousel-column-toggle-stacked");

    const [otherClient] = workspaceMock.createClients(1);
    qtMock.fireShortcut("karousel-column-width-maximize");

    workspaceMock.activeWindow = stackedClients[0];
    qtMock.fireShortcut("karousel-column-width-maximize");

    function getStackedColumnLeft() {
        return stackedClients[0].getActualFrameGeometry().x;
    }
    function getStackedColumnRight() {
        return rectRight(stackedClients[nStacked-1].getActualFrameGeometry());
    }
    function getStackedColumnWidth() {
        return getStackedColumnRight() - getStackedColumnLeft();
    }

    const stackedColumnWidth = getStackedColumnWidth();
    Assert.equal(stackedColumnWidth, tilingArea.width);

    workspaceMock.activeWindow = otherClient;

    Assert.equal(getStackedColumnWidth(), stackedColumnWidth, { message: "Stacked column width changed" });
    Assert.assert(
        getStackedColumnRight() + gapH <= otherClient.getActualFrameGeometry().x,
        { message: `Stacked column (right edge: ${getStackedColumnRight()}) overlaps the other column (left edge: ${otherClient.getActualFrameGeometry().x})` },
    );
});
