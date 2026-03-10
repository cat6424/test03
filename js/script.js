$(".box").mouseover(function(){
 $(".wrap").stop().addClass("stop");
})
$(".box").mouseout(function(){
 $(".wrap").stop().removeClass("stop");
})