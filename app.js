// CableCAD Enhanced Version - 包含所有6個功能增強
// 功能1: 本地參數記憶
// 功能2: 可指定路徑儲存
// 功能3: 左右兩側線色模擬
// 功能4: 熱縮套管與線色模擬獨立
// 功能5: 熱縮套管固定比例
// 功能6: 線材顏色可設定

// ===== 資料模型 =====
const cableData = {
    cable: {
        spec: 'RVV（8P * 24AWG）* 50條',
        length: 1000,
        color: '#000000'
    },
    left: {
        connector: {
            model: 'KSS ET0.26-8LE',
            image: null,
            rotation: 0,
            flipH: false,
            flipV: false,
            pinCount: 8,
            pins: [],
            note: ''
        },
        shrink: {
            color: '#4A90E2',
            length: 100,
            note: ''
        }
    },
    right: {
        connector: {
            model: 'KSS ET0.26-8LE',
            image: null,
            rotation: 0,
            flipH: false,
            flipV: false,
            pinCount: 8,
            pins: [],
            note: ''
        },
        shrink: {
            color: '#4A90E2',
            length: 100,
            note: ''
        }
    }
};

// 預設顏色列表
const defaultColors = ['#000000', '#0000FF', '#FFFF00', '#FF0000', '#00FF00', '#FFFFFF', '#FFA500', '#800080', '#FFC0CB', '#A52A2A'];

// ===== 功能1: LocalStorage 儲存和讀取 =====
function saveToLocalStorage() {
    try {
        // 需要將 image 物件轉換為 base64
        const dataToSave = JSON.parse(JSON.stringify(cableData));
        // 移除 image 物件（太大，不適合存在 localStorage）
        dataToSave.left.connector.image = null;
        dataToSave.right.connector.image = null;
        localStorage.setItem('cableCAD_data', JSON.stringify(dataToSave));
    } catch (e) {
        console.error('儲存設定失敗:', e);
    }
}

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem('cableCAD_data');
        if (saved) {
            const loadedData = JSON.parse(saved);
            // 合併載入的數據
            Object.assign(cableData, loadedData);
            return true;
        }
    } catch (e) {
        console.error('載入設定失敗:', e);
    }
    return false;
}

function clearLocalStorage() {
    localStorage.removeItem('cableCAD_data');
    location.reload();
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // 嘗試從 localStorage 載入
    const loaded = loadFromLocalStorage();

    if (loaded) {
        // 更新 UI 顯示載入的值
        updateUIFromData();
    }

    // 初始化左側針腳
    initializePins('left', cableData.left.connector.pinCount);
    // 初始化右側針腳
    initializePins('right', cableData.right.connector.pinCount);

    // 綁定事件監聽器
    bindEventListeners();

    // 初始繪製
    drawCable();
}

function updateUIFromData() {
    document.getElementById('cableSpec').value = cableData.cable.spec;
    document.getElementById('cableLength').value = cableData.cable.length;
    document.getElementById('cableColor').value = cableData.cable.color;

    document.getElementById('leftConnectorModel').value = cableData.left.connector.model;
    document.getElementById('leftPinCount').value = cableData.left.connector.pinCount;
    document.getElementById('leftConnectorNote').value = cableData.left.connector.note;
    document.getElementById('leftShrinkColor').value = cableData.left.shrink.color;
    document.getElementById('leftShrinkLength').value = cableData.left.shrink.length;
    document.getElementById('leftShrinkNote').value = cableData.left.shrink.note;

    // 載入左側連接器圖片變換設定
    document.getElementById('leftRotation').value = cableData.left.connector.rotation || 0;
    document.getElementById('leftFlipH').checked = cableData.left.connector.flipH || false;
    document.getElementById('leftFlipV').checked = cableData.left.connector.flipV || false;

    document.getElementById('rightConnectorModel').value = cableData.right.connector.model;
    document.getElementById('rightPinCount').value = cableData.right.connector.pinCount;
    document.getElementById('rightConnectorNote').value = cableData.right.connector.note;
    document.getElementById('rightShrinkColor').value = cableData.right.shrink.color;
    document.getElementById('rightShrinkLength').value = cableData.right.shrink.length;
    document.getElementById('rightShrinkNote').value = cableData.right.shrink.note;

    // 載入右側連接器圖片變換設定
    document.getElementById('rightRotation').value = cableData.right.connector.rotation || 0;
    document.getElementById('rightFlipH').checked = cableData.right.connector.flipH || false;
    document.getElementById('rightFlipV').checked = cableData.right.connector.flipV || false;
}

// ===== 針腳初始化 =====
function initializePins(side, count) {
    const container = document.getElementById(`${side}PinDefinitions`);
    container.innerHTML = '';

    const pinArray = [];

    // 參考圖片的針腳定義（8針）
    const defaultPinNames = ['OUT +', 'OUT +', 'IN -', 'IN -', 'EXT_EN', 'GND', 'GND', 'VIN'];
    const defaultPinColors = ['#0000FF', '#0000FF', '#FFFF00', '#FFFF00', '#FFA500', '#00FF00', '#808080', '#FF0000'];

    // 如果有已儲存的針腳資料，使用它們
    const savedPins = cableData[side].connector.pins;

    for (let i = 0; i < count; i++) {
        const pin = savedPins[i] || {
            number: `P${i + 1}`,
            color: i < defaultPinColors.length ? defaultPinColors[i] : defaultColors[i % defaultColors.length],
            name: i < defaultPinNames.length ? defaultPinNames[i] : '',
            isNC: false
        };
        pinArray.push(pin);

        const pinRow = createPinRow(pin, side, i);
        container.appendChild(pinRow);
    }

    cableData[side].connector.pins = pinArray;
}

function createPinRow(pin, side, index) {
    const row = document.createElement('div');
    row.className = 'pin-row';

    // 針腳編號
    const label = document.createElement('label');
    label.textContent = pin.number;
    row.appendChild(label);

    // 顏色選擇
    const colorInput = document.createElement('input');
    colorInput.type = 'color';
    colorInput.value = pin.color;
    colorInput.addEventListener('change', (e) => {
        cableData[side].connector.pins[index].color = e.target.value;
        drawCable();
        saveToLocalStorage();
    });
    row.appendChild(colorInput);

    // 名稱輸入
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.value = pin.name;
    nameInput.placeholder = '線名稱';
    nameInput.addEventListener('input', (e) => {
        cableData[side].connector.pins[index].name = e.target.value;
        drawCable();
        saveToLocalStorage();
    });
    row.appendChild(nameInput);

    // NC 勾選
    const ncCheckbox = document.createElement('input');
    ncCheckbox.type = 'checkbox';
    ncCheckbox.checked = pin.isNC;
    ncCheckbox.title = 'NC (無連接)';
    ncCheckbox.addEventListener('change', (e) => {
        cableData[side].connector.pins[index].isNC = e.target.checked;
        if (e.target.checked) {
            nameInput.value = 'NC';
            cableData[side].connector.pins[index].name = 'NC';
        }
        drawCable();
        saveToLocalStorage();
    });
    row.appendChild(ncCheckbox);

    return row;
}

// ===== 事件監聽器 =====
function bindEventListeners() {
    // 線材規格
    document.getElementById('cableSpec').addEventListener('input', (e) => {
        cableData.cable.spec = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('cableLength').addEventListener('input', (e) => {
        cableData.cable.length = parseInt(e.target.value) || 0;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('cableColor').addEventListener('input', (e) => {
        cableData.cable.color = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    // 左側連接器
    document.getElementById('leftConnectorModel').addEventListener('input', (e) => {
        cableData.left.connector.model = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('leftConnectorImage').addEventListener('change', (e) => {
        handleImageUpload(e, 'left');
    });

    document.getElementById('leftPinCount').addEventListener('input', (e) => {
        const count = parseInt(e.target.value) || 1;
        cableData.left.connector.pinCount = count;
        initializePins('left', count);
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('leftConnectorNote').addEventListener('input', (e) => {
        cableData.left.connector.note = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('leftShrinkColor').addEventListener('input', (e) => {
        cableData.left.shrink.color = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('leftShrinkLength').addEventListener('input', (e) => {
        cableData.left.shrink.length = parseInt(e.target.value) || 0;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('leftShrinkNote').addEventListener('input', (e) => {
        cableData.left.shrink.note = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    // 右側連接器
    document.getElementById('rightConnectorModel').addEventListener('input', (e) => {
        cableData.right.connector.model = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('rightConnectorImage').addEventListener('change', (e) => {
        handleImageUpload(e, 'right');
    });

    document.getElementById('rightPinCount').addEventListener('input', (e) => {
        const count = parseInt(e.target.value) || 1;
        cableData.right.connector.pinCount = count;
        initializePins('right', count);
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('rightConnectorNote').addEventListener('input', (e) => {
        cableData.right.connector.note = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('rightShrinkColor').addEventListener('input', (e) => {
        cableData.right.shrink.color = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('rightShrinkLength').addEventListener('input', (e) => {
        cableData.right.shrink.length = parseInt(e.target.value) || 0;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('rightShrinkNote').addEventListener('input', (e) => {
        cableData.right.shrink.note = e.target.value;
        drawCable();
        saveToLocalStorage();
    });

    // 左側連接器圖片變換
    document.getElementById('leftRotation').addEventListener('change', (e) => {
        cableData.left.connector.rotation = parseInt(e.target.value);
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('leftFlipH').addEventListener('change', (e) => {
        cableData.left.connector.flipH = e.target.checked;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('leftFlipV').addEventListener('change', (e) => {
        cableData.left.connector.flipV = e.target.checked;
        drawCable();
        saveToLocalStorage();
    });

    // 右側連接器圖片變換
    document.getElementById('rightRotation').addEventListener('change', (e) => {
        cableData.right.connector.rotation = parseInt(e.target.value);
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('rightFlipH').addEventListener('change', (e) => {
        cableData.right.connector.flipH = e.target.checked;
        drawCable();
        saveToLocalStorage();
    });

    document.getElementById('rightFlipV').addEventListener('change', (e) => {
        cableData.right.connector.flipV = e.target.checked;
        drawCable();
        saveToLocalStorage();
    });


    // 匯出按鈕
    document.getElementById('exportPNG').addEventListener('click', () => exportImage('png'));
    document.getElementById('exportJPG').addEventListener('click', () => exportImage('jpg'));
}

// ===== 圖片上傳處理 =====
function handleImageUpload(event, side) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            cableData[side].connector.image = img;

            // 顯示預覽
            const preview = document.getElementById(`${side}ImagePreview`);
            preview.innerHTML = '';
            const previewImg = document.createElement('img');
            previewImg.src = e.target.result;
            preview.appendChild(previewImg);

            drawCable();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// ===== Canvas 繪圖 =====
function drawCable() {
    const canvas = document.getElementById('cableCanvas');
    const ctx = canvas.getContext('2d');

    // 設定 Canvas 尺寸
    const width = 1400;
    const height = 600;
    canvas.width = width;
    canvas.height = height;

    // 清空畫布
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // 計算布局
    const layout = {
        leftConnectorX: 200,
        rightConnectorX: width - 200,
        centerY: height / 2
    };

    // 繪製總長度標註（頂部）
    drawLengthAnnotation(ctx, layout, cableData.cable.length);

    // 繪製左側連接器（返回線材連接點）
    const leftConnection = drawConnector(ctx, layout.leftConnectorX, layout.centerY, 'left', cableData.left);

    // 繪製右側連接器（返回線材連接點）
    const rightConnection = drawConnector(ctx, layout.rightConnectorX, layout.centerY, 'right', cableData.right);

    // 繪製線材主體（連接兩側）
    drawCableBody(ctx, layout, leftConnection, rightConnection);

    // 繪製線材規格註解（底部中央）
    drawCableSpec(ctx, width / 2, height - 40);
}

// 繪製箭頭輔助函數
function drawArrow(ctx, fromX, fromY, toX, toY, color) {
    const headlen = 8;
    const angle = Math.atan2(toY - fromY, toX - fromX);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6),
        toY - headlen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6),
        toY - headlen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
}

// 繪製總長度標註
function drawLengthAnnotation(ctx, layout, length) {
    const y = 80;
    const leftX = layout.leftConnectorX + 60;
    const rightX = layout.rightConnectorX - 60;

    ctx.strokeStyle = '#2c3e50';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(leftX, y);
    ctx.lineTo(rightX, y);
    ctx.stroke();

    drawArrow(ctx, leftX + 20, y, leftX, y, '#2c3e50');
    drawArrow(ctx, rightX - 20, y, rightX, y, '#2c3e50');

    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`L= ${length}`, (leftX + rightX) / 2, y - 8);
    ctx.textBaseline = 'alphabetic';
}

// 功能3,4,5: 重新設計的 drawConnector - 熱縮套管與線色模擬獨立、固定比例
function drawConnector(ctx, x, y, side, data) {
    const WIRE_DISPLAY_WIDTH = 40;  // 線色模擬區固定寬度
    const SHRINK_DISPLAY_WIDTH = 40;  // 熱縮套管固定顯示寬度

    // 計算各區域位置
    let connectorX = x;
    let wireDisplayX, shrinkX;

    if (side === 'left') {
        wireDisplayX = connectorX + 40;
        shrinkX = wireDisplayX + WIRE_DISPLAY_WIDTH;
    } else {
        // 右側：連接器 → 線色模擬 → 熱縮套管 → 線材主體
        wireDisplayX = connectorX - 40 - WIRE_DISPLAY_WIDTH;
        shrinkX = wireDisplayX - SHRINK_DISPLAY_WIDTH;
    }

    // 1. 繪製連接器
    if (data.connector.image) {
        const imgWidth = 70;
        const imgHeight = 70;

        // 儲存當前繪圖狀態
        ctx.save();

        // 移動到連接器中心點
        ctx.translate(connectorX, y);

        // 應用旋轉
        if (data.connector.rotation) {
            ctx.rotate((data.connector.rotation * Math.PI) / 180);
        }

        // 應用鏡像
        const scaleX = data.connector.flipH ? -1 : 1;
        const scaleY = data.connector.flipV ? -1 : 1;
        ctx.scale(scaleX, scaleY);

        // 繪製圖片（中心對齊）
        ctx.drawImage(
            data.connector.image,
            -imgWidth / 2,
            -imgHeight / 2,
            imgWidth,
            imgHeight
        );

        // 恢復繪圖狀態
        ctx.restore();
    } else {
        ctx.fillStyle = '#999999';
        ctx.strokeStyle = '#333333';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(connectorX, y, 35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }

    // 2. 繪製線色模擬區（彩色線材）
    const activePins = data.connector.pins.filter(p => !p.isNC);
    if (activePins.length > 0) {
        const lineSpacing = 3;
        const startY = y - ((activePins.length - 1) * lineSpacing) / 2;

        activePins.forEach((pin, index) => {
            const pinY = startY + (index * lineSpacing);
            ctx.strokeStyle = pin.color;
            ctx.lineWidth = 2.5;
            ctx.lineCap = 'round';
            ctx.beginPath();

            if (side === 'left') {
                ctx.moveTo(connectorX + 35, pinY);
                ctx.lineTo(wireDisplayX + WIRE_DISPLAY_WIDTH, pinY);
            } else {
                ctx.moveTo(wireDisplayX, pinY);
                ctx.lineTo(connectorX - 35, pinY);
            }
            ctx.stroke();
        });

        // 出線數量標註
        const wireDisplayCenterX = wireDisplayX + WIRE_DISPLAY_WIDTH / 2;
        const wireDisplayCenterY = y - ((activePins.length - 1) * lineSpacing) / 2 - 15;

        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(activePins.length.toString(), wireDisplayCenterX, wireDisplayCenterY);
    }

    // 3. 繪製熱縮套管（固定顯示寬度）
    if (data.shrink.length > 0) {
        ctx.fillStyle = data.shrink.color;
        ctx.fillRect(shrinkX, y - 15, SHRINK_DISPLAY_WIDTH, 30);

        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 1;
        ctx.strokeRect(shrinkX, y - 15, SHRINK_DISPLAY_WIDTH, 30);

        // 熱縮套管長度標註
        const shrinkCenterX = shrinkX + SHRINK_DISPLAY_WIDTH / 2;
        const shrinkBottomY = y + 15;

        ctx.strokeStyle = '#666666';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(shrinkCenterX, shrinkBottomY);
        ctx.lineTo(shrinkCenterX, shrinkBottomY + 20);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 13px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(data.shrink.length.toString(), shrinkCenterX, shrinkBottomY + 35);

        // 熱縮套管備註（如果有）
        if (data.shrink.note) {
            ctx.font = '10px Arial';
            ctx.fillStyle = '#888888';
            ctx.textAlign = 'center';
            wrapText(ctx, data.shrink.note, shrinkCenterX, shrinkBottomY + 50, 80, 12);
        }
    }

    // 4. 連接器型號標註
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(data.connector.model, connectorX, y + 75);

    // 5. 針腳定義
    const pinStartY = y - (data.connector.pins.length * 8);

    data.connector.pins.forEach((pin, index) => {
        const pinY = pinStartY + (index * 16);

        if (side === 'left') {
            const colorBoxX = connectorX - 120;
            const textStartX = colorBoxX + 20;

            if (!pin.isNC) {
                ctx.fillStyle = pin.color;
                ctx.fillRect(colorBoxX, pinY - 9, 14, 14);
                ctx.strokeStyle = '#333333';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(colorBoxX, pinY - 9, 14, 14);
            }

            ctx.font = '12px Arial';
            ctx.textAlign = 'left';
            ctx.fillStyle = '#2c3e50';
            ctx.fillText(`${pin.number}: ${pin.name}`, textStartX, pinY);
        } else {
            const textStartX = connectorX + 90;

            if (!pin.isNC) {
                ctx.fillStyle = pin.color;
                ctx.fillRect(textStartX, pinY - 9, 14, 14);
                ctx.strokeStyle = '#333333';
                ctx.lineWidth = 1.5;
                ctx.strokeRect(textStartX, pinY - 9, 14, 14);
            }

            ctx.font = '12px Arial';
            ctx.textAlign = 'left';
            ctx.fillStyle = '#2c3e50';
            const textX = pin.isNC ? textStartX : textStartX + 20;
            ctx.fillText(`${pin.number}: ${pin.name}`, textX, pinY);
        }
    });

    // 6. 備註
    if (data.connector.note) {
        ctx.font = '11px Arial';
        ctx.fillStyle = '#666666';
        ctx.textAlign = 'center';
        wrapText(ctx, data.connector.note, connectorX, y + 95, 220, 15);
    }

    // 返回線材主體連接點位置
    return {
        cableConnectionX: side === 'left' ? shrinkX + SHRINK_DISPLAY_WIDTH : shrinkX
    };
}

// 功能6: 使用設定的線材顏色繪製線材主體
function drawCableBody(ctx, layout, leftConnection, rightConnection) {
    const y = layout.centerY;

    ctx.strokeStyle = cableData.cable.color;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(leftConnection.cableConnectionX, y);
    ctx.lineTo(rightConnection.cableConnectionX, y);
    ctx.stroke();
}

// 繪製線材規格
function drawCableSpec(ctx, x, y) {
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`線規&數量：${cableData.cable.spec}`, x, y);

    ctx.fillStyle = '#666666';
    ctx.font = '12px Arial';
    ctx.fillText('單位: mm', x + 400, y);
}

// 文字換行輔助函數
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split('');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n];
        const metrics = ctx.measureText(testLine);

        if (metrics.width > maxWidth && n > 0) {
            ctx.fillText(line, x, currentY);
            line = words[n];
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, currentY);
}

// ===== 功能2: 匯出功能（使用 File System Access API） =====
async function exportImage(format) {
    const canvas = document.getElementById('cableCanvas');

    // 檢查是否支援 File System Access API
    if ('showSaveFilePicker' in window) {
        try {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
            const opts = {
                suggestedName: `CableCAD_${timestamp}.${format}`,
                types: [{
                    description: format === 'png' ? 'PNG Image' : 'JPEG Image',
                    accept: {
                        [format === 'png' ? 'image/png' : 'image/jpeg']: [`.${format}`]
                    }
                }]
            };

            const handle = await window.showSaveFilePicker(opts);
            const writable = await handle.createWritable();

            const blob = await new Promise(resolve => {
                if (format === 'jpg') {
                    const tempCanvas = document.createElement('canvas');
                    tempCanvas.width = canvas.width;
                    tempCanvas.height = canvas.height;
                    const tempCtx = tempCanvas.getContext('2d');
                    tempCtx.fillStyle = '#FFFFFF';
                    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
                    tempCtx.drawImage(canvas, 0, 0);
                    tempCanvas.toBlob(resolve, 'image/jpeg', 0.95);
                } else {
                    canvas.toBlob(resolve, 'image/png');
                }
            });

            await writable.write(blob);
            await writable.close();

            alert('圖片已成功儲存！');
        } catch (err) {
            if (err.name !== 'AbortError') {
                console.error('儲存失敗:', err);
                fallbackExport(canvas, format);
            }
        }
    } else {
        // 降級處理：使用傳統下載方式
        fallbackExport(canvas, format);
    }
}

function fallbackExport(canvas, format) {
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `CableCAD_${timestamp}.${format}`;

    if (format === 'jpg') {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.fillStyle = '#FFFFFF';
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        tempCtx.drawImage(canvas, 0, 0);
        link.href = tempCanvas.toDataURL('image/jpeg', 0.95);
    } else {
        link.href = canvas.toDataURL('image/png');
    }

    link.click();
}
