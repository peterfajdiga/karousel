tests.register("Handle window removal without delay", 10, () => {
    const config = getDefaultConfig();
    const { workspaceMock } = init(config);

    const [client0, client1] = workspaceMock.createClientsWithWidths(200, 200);
    Assert.grid(config, tilingArea, 200, [[client0], [client1]], true);

    // KWin may delete the window right after emitting `windowRemoved`, so we mustn't wait for a timer
    mockQmlTimerEnabled = false;
    workspaceMock.windowRemoved.fire(client1);
    Assert.centered(config, tilingArea, client0);
});
