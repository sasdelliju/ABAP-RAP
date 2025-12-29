sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'demofausto',
            componentId: 'ZC_AGENCYList',
            contextPath: '/ZC_AGENCY'
        },
        CustomPageDefinitions
    );
});