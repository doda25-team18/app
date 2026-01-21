$(document).ready(function() {

	var pageLoadTime = Date.now();
	var correctCount = 0;
	var incorrectCount = 0;

	function getSMS() {
		return $("textarea").val().trim()
	}
	
	function getGuess() {
		return $("input[name='guess']:checked").val().trim()
	}
	
	function cleanResult() {
		$("#result").removeClass("correct")
		$("#result").removeClass("incorrect")
		$("#result").removeClass("error")
		$("#result").html()
	}

	$("button").click(function (e) {
		e.stopPropagation()
		e.preventDefault()

		var sms = getSMS()
		var guess = getGuess()
		
		var timeOnWebpage = Date.now() - pageLoadTime;
		$.ajax({
			type: "POST",
			url: "./",
			data: JSON.stringify({"sms": sms, "guess": guess, "timeOnWebpage": timeOnWebpage}),
			contentType: "application/json",
			dataType: "json",
			success: handleResult,
			error: handleError
		})
	})

	function handleResult(res) {
		var wasRight = res.result == getGuess()

		cleanResult()
		$("#result").addClass(wasRight ? "correct" : "incorrect")
		$("#result").html("The classifier " + (wasRight ? "agrees" : "disagrees"))
		$("#result").show()

		if (wasRight) {
			correctCount++;
		} else {
			incorrectCount++;
		}
		updateAccuracyScore();
	}

	function updateAccuracyScore() {
		var total = correctCount + incorrectCount;
		var accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
		$("#correct-count").text(correctCount);
		$("#incorrect-count").text(incorrectCount);
		$("#accuracy-percent").text(accuracy);
	}
	
	function handleError(e) {
		cleanResult()		
		$("#result").addClass("error")
		$("#result").html("An error occured (see server log).")
		$("#result").show()
	}
	
	$("textarea").on('keypress',function(e) {
		$("#result").hide()
	})
	
	$("input").click(function(e) {
		$("#result").hide()
	})
})