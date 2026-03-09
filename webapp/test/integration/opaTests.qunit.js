/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["abapdev/DEVOPS/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
