	var updateData = {"visitorLoginState":"No","visitorId":"o3scvmqlcvbk4ef3l0kphfve4t","visitorSessionID":"o3scvmqlcvbk4ef3l0kphfve4t","visitorType":"new customer","visitorLifetimeValue":0};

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
