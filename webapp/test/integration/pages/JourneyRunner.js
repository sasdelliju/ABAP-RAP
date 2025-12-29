sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demofausto/test/integration/pages/ZC_AGENCYList",
	"demofausto/test/integration/pages/ZC_AGENCYObjectPage"
], function (JourneyRunner, ZC_AGENCYList, ZC_AGENCYObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demofausto') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_AGENCYList: ZC_AGENCYList,
			onTheZC_AGENCYObjectPage: ZC_AGENCYObjectPage
        },
        async: true
    });

    return runner;
});

