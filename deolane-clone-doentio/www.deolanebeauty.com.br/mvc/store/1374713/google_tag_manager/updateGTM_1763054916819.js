	var updateData = {"visitorLoginState":"No","visitorId":"65po396gqln937lrmk0b3pu2bu","visitorSessionID":"65po396gqln937lrmk0b3pu2bu","visitorType":"new customer","visitorLifetimeValue":0};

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
