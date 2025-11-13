	var updateData = {"visitorLoginState":"No","visitorId":"r74k8v8n59m7he79hd6b2evpp9","visitorSessionID":"r74k8v8n59m7he79hd6b2evpp9","visitorType":"new customer","visitorLifetimeValue":0};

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
