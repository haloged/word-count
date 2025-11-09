document.addEventListener('DOMContentLoaded', () => {
    // DOM元素
    const contentArea = document.getElementById('content');
    const totalCharsEl = document.getElementById('total-chars');
    const wordCountEl = document.getElementById('word-count');
    const chineseCountEl = document.getElementById('chinese-count');
    const pureChineseCountEl = document.getElementById('pure-chinese-count');
    const maxCharsInput = document.getElementById('max-chars');
    const clearBtn = document.getElementById('clear-btn');
    const analyzeBtn = document.getElementById('analyze-btn');
    const warningEl = document.getElementById('warning');
    const analysisSection = document.getElementById('analysis-section');
    const analysisGrid = document.getElementById('analysis-grid');
    const suggestionsList = document.getElementById('suggestions-list');
    const analysisHeader = document.getElementById('analysis-header');
    
    // 初始化统计
    updateStats();
    
    // 事件监听
    contentArea.addEventListener('input', updateStats);
    maxCharsInput.addEventListener('change', updateStats);
    clearBtn.addEventListener('click', clearContent);
    analyzeBtn.addEventListener('click', toggleAnalysis);
    analysisHeader.addEventListener('click', toggleAnalysis);
    
    // 更新统计信息
    function updateStats() {
        const text = contentArea.value;
        const maxChars = parseInt(maxCharsInput.value) ;
        
        // 1. 总字符数（含空格）
        const totalChars = text.length;
        totalCharsEl.textContent = totalChars;
        
        // 2. 有效字数（不含空格、制表符、换行符）
        const noSpaceText = text.replace(/[\s\r\n]+/g, '');
        const wordCount = noSpaceText.length;
        wordCountEl.textContent = wordCount;
        
        // 3. 中文字数（含中文标点）
        const chineseChars = text.match(/[\u4e00-\u9fa5\u3000-\u303F\uFF00-\uFFEF]/g) || [];
        chineseCountEl.textContent = chineseChars.length;
        
        // 4. 纯净中文字数（不含任何标点符号，只保留汉字）
        // 汉字Unicode范围：基本汉字 \u4e00-\u9fa5，扩展A \u3400-\u4dbf
        const pureChinese = text.match(/[\u4e00-\u9fa5\u3400-\u4dbf]/g) || [];
        pureChineseCountEl.textContent = pureChinese.length;
        
        // 5. 检查字数限制
        checkWordLimit(wordCount, maxChars);
        
        // 如果分析面板已打开，更新分析内容
        if (analysisSection.classList.contains('show')) {
            showDetailedAnalysis();
        }
    }
    
    // 检查字数限制
    function checkWordLimit(currentCount, maxLimit) {
        if (currentCount > maxLimit) {
            warningEl.textContent = `⚠️ 超过字数限制！当前 ${currentCount} / ${maxLimit} 字`;
            warningEl.classList.add('show');
            contentArea.style.borderColor = '#e53e3e';
            contentArea.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.3)';
        } else {
            warningEl.classList.remove('show');
            contentArea.style.borderColor = '#4a6fa5';
            contentArea.style.boxShadow = '';
        }
    }
    
    // 清空内容
    function clearContent() {
        contentArea.value = '';
        updateStats();
        contentArea.focus();
    }
    
    // 切换分析显示
    function toggleAnalysis() {
        const text = contentArea.value;
        if (!text.trim() && !analysisSection.classList.contains('show')) {
            alert('请输入一些文字内容再进行分析！');
            return;
        }
        
        analysisSection.classList.toggle('show');
        analyzeBtn.classList.toggle('active');
        
        if (analysisSection.classList.contains('show')) {
            showDetailedAnalysis();
        }
    }
    
    // 详细分析功能
    function showDetailedAnalysis() {
        const text = contentArea.value;
        if (!text.trim()) return;
        
        // 计算各种字符类型
        const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
        const chinesePunctuation = (text.match(/[\u3000-\u303F\uFF00-\uFFEF]/g) || []).length;
        const englishChars = (text.match(/[a-zA-Z]/g) || []).length;
        const numbers = (text.match(/\d/g) || []).length;
        const spaces = (text.match(/\s/g) || []).length;
        const otherSymbols = text.length - chineseChars - chinesePunctuation - englishChars - numbers - spaces;
        const totalChars = text.length;
        
        // 计算纯净中文（不含标点的汉字）
        const pureChinese = (text.match(/[\u4e00-\u9fa5\u3400-\u4dbf]/g) || []).length;
        
        // 填充分析内容 - 改为百分比显示
        analysisGrid.innerHTML = `
            <div class="analysis-item chinese">
                <div class="analysis-label">汉字数量</div>
                <div class="analysis-value">${chineseChars}</div>
                <div class="analysis-percent">${totalChars > 0 ? ((chineseChars / totalChars) * 100).toFixed(1) : 0}%</div>
            </div>
            <div class="analysis-item chinese">
                <div class="analysis-label">中文标点</div>
                <div class="analysis-value">${chinesePunctuation}</div>
                <div class="analysis-percent">${totalChars > 0 ? ((chinesePunctuation / totalChars) * 100).toFixed(1) : 0}%</div>
            </div>
            <div class="analysis-item english">
                <div class="analysis-label">英文字母</div>
                <div class="analysis-value">${englishChars}</div>
                <div class="analysis-percent">${totalChars > 0 ? ((englishChars / totalChars) * 100).toFixed(1) : 0}%</div>
            </div>
            <div class="analysis-item numbers">
                <div class="analysis-label">数字字符</div>
                <div class="analysis-value">${numbers}</div>
                <div class="analysis-percent">${totalChars > 0 ? ((numbers / totalChars) * 100).toFixed(1) : 0}%</div>
            </div>
            <div class="analysis-item symbols">
                <div class="analysis-label">其他符号</div>
                <div class="analysis-value">${otherSymbols}</div>
                <div class="analysis-percent">${totalChars > 0 ? ((otherSymbols / totalChars) * 100).toFixed(1) : 0}%</div>
            </div>
            <div class="analysis-item">
                <div class="analysis-label">空格/换行</div>
                <div class="analysis-value">${spaces}</div>
                <div class="analysis-percent">${totalChars > 0 ? ((spaces / totalChars) * 100).toFixed(1) : 0}%</div>
            </div>
            <div class="analysis-item chinese">
                <div class="analysis-label">纯净中文</div>
                <div class="analysis-value">${pureChinese}</div>
                <div class="analysis-percent">${totalChars > 0 ? ((pureChinese / totalChars) * 100).toFixed(1) : 0}%</div>
            </div>
            <div class="analysis-item">
                <div class="analysis-label">英文单词</div>
                <div class="analysis-value">${countEnglishWords(text)}</div>
                <div class="analysis-percent">${englishChars > 0 ? ((countEnglishWords(text) / (englishChars || 1)) * 100).toFixed(1) : 0}%</div>
            </div>
        `;
        
        // 生成优化建议
        const suggestions = [];
        const currentWordCount = parseInt(wordCountEl.textContent || '0');
        const maxLimit = parseInt(maxCharsInput.value || '500');
        
        if (chinesePunctuation > 15 && totalChars > 0 && (chinesePunctuation / totalChars) > 0.1) {
            suggestions.push({ 
                text: `中文标点比例较高 (${((chinesePunctuation / totalChars) * 100).toFixed(1)}%)，考虑精简标点以提升阅读流畅度`, 
                icon: 'fas fa-pen',
                color: '#2c5282'
            });
        }
        
        if (totalChars > 0 && spaces > totalChars * 0.2) {
            suggestions.push({ 
                text: `空格比例较高 (${((spaces / totalChars) * 100).toFixed(1)}%)，检查是否有不必要的空格`, 
                icon: 'fas fa-space-bar',
                color: '#2c5282'
            });
        }
        
        if (englishChars > 0 && chineseChars > 0 && (englishChars / (englishChars + chineseChars)) > 0.5) {
            suggestions.push({ 
                text: '英文内容比例高于中文，确认是否符合目标读者的语言习惯', 
                icon: 'fas fa-language',
                color: '#2c5282'
            });
        }
        
        // 修复bug: 只有当实际字数超过限制时才显示警告
        if (currentWordCount > maxLimit) {
            suggestions.push({ 
                text: `当前字数(${currentWordCount})已超过限制(${maxLimit})，建议精简${currentWordCount - maxLimit}字`, 
                icon: 'fas fa-exclamation-triangle',
                color: '#e53e3e'
            });
        } else {
            suggestions.push({
                text: `字数在限制范围内，当前 ${currentWordCount} / ${maxLimit} 字，还可输入 ${maxLimit - currentWordCount} 字`,
                icon: 'fas fa-check-circle',
                color: '#38a169'
            });
        }
        
        if (chineseChars > 0 && pureChinese > 0 && (pureChinese / chineseChars) < 0.8) {
            suggestions.push({
                text: `纯净中文比例较低 (${((pureChinese / chineseChars) * 100).toFixed(1)}%)，考虑减少中文标点使用`,
                icon: 'fas fa-filter',
                color: '#e74c3c'
            });
        }
        
        if (suggestions.length === 0) {
            suggestions.push({
                text: '文本结构良好，各类字符比例合理',
                icon: 'fas fa-check-circle',
                color: '#38a169'
            });
        }
        
        // 填充建议
        if (suggestionsList) {
            suggestionsList.innerHTML = '';
            suggestions.forEach(s => {
                const item = document.createElement('div');
                item.className = 'suggestion-item';
                item.innerHTML = `
                    <i class="${s.icon}" style="color: ${s.color}"></i>
                    <span>${s.text}</span>
                `;
                suggestionsList.appendChild(item);
            });
        } else {
            console.error('suggestionsList element not found');
        }
    }
    
    // 计算英文单词数量
    function countEnglishWords(text) {
        // 匹配英文单词（连续的英文字母，至少2个字符）
        const words = text.match(/\b[a-zA-Z]{2,}\b/g) || [];
        return words.length;
    }
    
    // 初始聚焦
    contentArea.focus();
});