
(function($){
  $.fn.readingGlow = function(options){
    const settings = $.extend({ baseColor:'#fff7f0', hoverColor:'#ffe8d4' }, options);
    return this.each(function(){
      const $card = $(this);
      $card.css('background-color', settings.baseColor);
      $card.on('mouseenter', function(){
        $card.stop(true).animate({opacity:0.92},120,function(){
          $card.css('background-color', settings.hoverColor).animate({opacity:1},120);
        });
      });
      $card.on('mouseleave', function(){
        $card.stop(true).css('background-color', settings.baseColor).animate({opacity:1},120);
      });
    });
  };
})(jQuery);
