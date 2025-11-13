	var updateData = {"visitorLoginState":"No","visitorId":"g2quml0klcnvmkj83q4tsi132g","visitorSessionID":"g2quml0klcnvmkj83q4tsi132g","visitorType":"new customer","visitorLifetimeValue":0};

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
