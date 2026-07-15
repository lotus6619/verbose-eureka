/* ============================================================
   pages/result.js — 识别结果页
   ============================================================ */

var MOCK_TEA = {
  id: 'tieguanyin',
  name: '铁观音',
  nameEn: 'Tieguanyin · Iron Goddess of Mercy',
  category: '青茶（乌龙茶）',
  origin: '福建安溪',
  craft: '半发酵 · 国家级非遗技艺',
  flavorTags: ['兰花香', '观音韵', '回甘强', '矿物感'],
  flavorProfile: { '花香': 4, '果香': 2, '焙火': 3, '鲜爽': 4, '甘甜': 4, '醇厚': 3 },
  brewGuide: {
    waterTemp: '95°C',
    ratio: '1 : 20',
    firstSteep: '10 秒出汤',
    maxSteeps: '7 次以上',
    vessel: '盖碗 / 紫砂壶'
  },
  translations: {
    us: 'Floral like a Napa Valley Sauvignon Blanc, with the mineral complexity of a Chablis. A lingering natural sweetness with zero bitterness.',
    jp: '玉露のような旨みに、蘭の花のような清らかな香りが重なる。余韻は長く、甘みが続く。',
    fr: 'Un blanc de Bourgogne floral, avec une finale minérale. La douceur persiste en bouche.',
    uk: 'Like a delicate Darjeeling first flush — floral, bright, with a honeyed finish reminiscent of a Highland single malt.',
    ae: 'A refined depth like aged cardamom, with jasmine-like floral notes and a honey-smooth aftertaste.'
  },
  confidence: 97
};

function renderResult() {
  var t = I18N.t.bind(I18N);
  var imageData = sessionStorage.getItem('currentTeaImage') || '';
  var tea = MOCK_TEA;

  sessionStorage.setItem('currentTeaData', JSON.stringify(tea));

  Store.saveRecent({
    id: tea.id,
    icon: '🍃',
    name: tea.name,
    nameEn: tea.nameEn,
    category: tea.category,
    confidence: tea.confidence
  });

  var imageHTML = imageData
    ? '<img src="' + imageData + '" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-md);" alt="">'
    : '<span style="font-size:3rem;">🍃</span>';

  return `
    <div class="page active">
      <div class="result-header">
        <div class="result-thumb">${imageHTML}</div>
        <div class="result-info">
          <h2>${tea.name}</h2>
          <p class="en-name">${tea.nameEn}</p>
          <div class="result-meta">
            <span>${tea.category}</span>
            <span>${tea.origin}</span>
            <span>${tea.craft || ''}</span>
          </div>
          <div class="confidence-badge">
            ✅ ${t('result_confidence')} ${tea.confidence}%
          </div>
        </div>
      </div>

      <div class="flavor-tags">
        ${tea.flavorTags.map(function(tag) { return '<span class="flavor-tag">' + tag + '</span>'; }).join('')}
      </div>

      <div class="action-cards">
        <div class="action-card accent" onclick="router.navigate('flavor')">
          <span class="ac-icon">🌐</span>
          <div class="ac-text">
            <h4>${t('result_btn_flavor')}</h4>
            <p>${t('result_btn_flavor_desc')}</p>
          </div>
        </div>
        <div class="action-card normal" onclick="router.navigate('tasting')">
          <span class="ac-icon">📋</span>
          <div class="ac-text">
            <h4>${t('result_btn_tasting')}</h4>
            <p>${t('result_btn_tasting_desc')}</p>
          </div>
        </div>
      </div>

      <div style="display:flex;gap:12px;margin-top:16px;">
        <button class="btn btn-outline" style="flex:1;" onclick="Utils.showToast(I18N.t('result_saved'),'success')">${t('result_btn_save')}</button>
        <button class="btn btn-primary" style="flex:1;" onclick="Utils.showToast(I18N.t('result_shared'),'success')">${t('result_btn_share')}</button>
      </div>
    </div>
  `;
}
