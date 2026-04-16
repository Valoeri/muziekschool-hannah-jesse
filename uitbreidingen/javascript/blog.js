
function renderBlogOverview(containerSelector, detailLinkBase) {
  $.ajax({
    url: 'data/blogartikelen.html',
    method: 'GET',
    dataType: 'html',
    success: function(html) {
      const $data = $('<div>').html(html);
      const artikelen = $data.find('article').slice(0, 3);
      const $container = $(containerSelector);
      $container.empty();
      artikelen.each(function() {
        const $artikel = $(this);
        const id = $artikel.data('id');
        const titel = $artikel.find('h3').first().text();
        const meta = $artikel.find('.meta').first().html();
        const samenvatting = $artikel.find('.summary').first().text();
        const card = `
          <article class="blog-card">
            <h3>${titel}</h3>
            <p class="lead">${meta}</p>
            <p>${samenvatting}</p>
            <p><a class="button" href="${detailLinkBase}?id=${id}">Lees meer</a></p>
          </article>`;
        $container.append(card);
      });
      $('.blog-card').readingGlow();
      $('.blog-card').hide().each(function(i){ $(this).delay(i*120).fadeIn(280); });
    },
    error: function() { $(containerSelector).html('<p>De blogartikelen konden niet geladen worden.</p>'); }
  });
}
