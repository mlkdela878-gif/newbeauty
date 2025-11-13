	var updateData = {"visitorLoginState":"No","visitorId":"34rvgsmbidtcc2dbnvsum766om","visitorSessionID":"34rvgsmbidtcc2dbnvsum766om","visitorType":"new customer","visitorLifetimeValue":0};

window.onload = function() {
	var eventObj = {
	"event": "tray.updateGTM"
	};
	updateData = jQuery.extend(updateData, {
		"siteSearchFrom": document.referrer
	});
	dataLayer.push(jQuery.extend(eventObj, updateData));

	console.info('[DataLayer] UpdateGTM executed.')
};
