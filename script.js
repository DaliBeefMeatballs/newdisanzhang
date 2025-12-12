// 数据定义
const movieData = {
    labels: [
        "哪吒之魔童降世", "流浪地球", "复仇者联盟4:终局之战", 
        "疯狂的外星人", "飞驰人生", "烈火英雄", "蜘蛛侠:英雄远征", 
        "速度与激情:特别行动", "扫毒2天地对决", "大黄蜂","惊奇队长", 
        "比悲伤更悲伤的故事", "哥斯拉2:怪兽之王", "阿丽塔:战斗天使", 
        "银河补习班"
    ],
    data: [48.57, 46.18, 42.05, 21.83, 17.03, 16.70, 14.01, 13.84, 12.85, 11.38, 10.25, 9.46, 9.27, 8.88, 8.64]
};

const alipayData = {
    labels: ["购物", "人情往来", "餐饮美食", "通信物流", "生活日用", "交通出行", "休闲娱乐", "其他"],
    data: [800/3000, 100/3000, 1000/3000, 200/3000, 300/3000, 200/3000, 200/3000, 200/3000]
};

const carData = {
    speed: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200],
    distance: [0.5, 2.0, 4.4, 7.9, 12.3, 17.7, 24.1, 31.5, 39.9, 49.2, 59.5, 70.8, 83.1, 96.4, 110.7, 126.0, 142.2, 159.4, 177.6, 196.8]
};

const englishScoreData = {
    classes: ["高二1班", "高二2班", "高二3班", "高二4班", "高二5班", "高二6班"],
    boys: [90.5, 89.5, 88.7, 88.5, 85.2, 86.6],
    girls: [92.7, 87.0, 90.5, 85.0, 89.5, 89.8],
    avg: 88.5
};

// 图表实例
let trigChart, movieChart, pieChart, scatterChart, barChart;

// 高级图表状态
let chartState = {
    trigFunction: 'both',
    movieSort: 'desc',
    movieFilter: 15,
    pieView: 'normal',
    showPercentage: true,
    showRegression: true,
    dataPointStyle: 'circle',
    genderDisplay: 'both',
    showAvgLine: true,
    currentAnimation: 'none',
    chartAnimations: {
        trig: true,
        movie: true,
        pie: true,
        scatter: true,
        bar: true
    },
    // 新增状态
    zoomLevel: {
        trig: 1,
        movie: 1,
        scatter: 1
    },
    highlighted: {
        movie: null,
        pie: null,
        bar: null
    },
    animationProgress: {
        trig: 0,
        scatter: 0
    },
    dataFilters: {
        movieMin: 0,
        movieMax: 50,
        speedMin: 10,
        speedMax: 200
    }
};

// 实时数据生成器
const realTimeData = {
    trig: {
        x: [],
        sin: [],
        cos: []
    },
    car: {
        frames: [],
        currentFrame: 0
    }
};

// 初始化所有图表
document.addEventListener('DOMContentLoaded', function() {
    initTrigChart();
    initMovieChart();
    initPieChart();
    initScatterChart();
    initBarChart();
});

// 三角函数图表 - 简洁版（仅正弦和余弦）
function initTrigChart() {
    const ctx = document.getElementById('trigChart').getContext('2d');
    
    // 生成数据点
    const xData = [];
    const sinData = [];
    const cosData = [];
    
    // 显示一个完整周期 [-π, π]
    for (let x = -Math.PI; x <= Math.PI; x += 0.05) {
        xData.push(x);
        sinData.push(Math.sin(x));
        cosData.push(Math.cos(x));
    }
    
    trigChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: xData.map(x => {
                if (x === 0) return '0';
                if (x === Math.PI) return 'π';
                if (x === -Math.PI) return '-π';
                if (x === Math.PI/2) return 'π/2';
                if (x === -Math.PI/2) return '-π/2';
                return x.toFixed(2);
            }),
            datasets: [
                {
                    label: '正弦函数 sin(x)',
                    data: sinData,
                    borderColor: '#FF6B6B',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    hidden: chartState.trigFunction !== 'sin' && chartState.trigFunction !== 'both',
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    fill: false
                },
                {
                    label: '余弦函数 cos(x)',
                    data: cosData,
                    borderColor: '#4ECDC4',
                    backgroundColor: 'rgba(78, 205, 196, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    hidden: chartState.trigFunction !== 'cos' && chartState.trigFunction !== 'both',
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 13,
                            weight: 'bold'
                        },
                        color: '#2d3748'
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.85)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#667eea',
                    borderWidth: 2,
                    cornerRadius: 8,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                label += context.parsed.y.toFixed(4);
                            }
                            return label;
                        },
                        title: function(tooltipItems) {
                            const x = tooltipItems[0].parsed.x;
                            return `x = ${x.toFixed(4)}`;
                        }
                    }
                },
                title: {
                    display: true,
                    text: '三角函数图像 (sin(x), cos(x))',
                    font: {
                        size: 18,
                        weight: 'bold'
                    },
                    padding: 20,
                    color: '#2d3748'
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '角度 (弧度)',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.15)',
                        borderDash: [5, 5],
                        lineWidth: 1
                    },
                    ticks: {
                        callback: function(value) {
                            if (value === 0) return '0';
                            if (value === Math.PI) return 'π';
                            if (value === -Math.PI) return '-π';
                            if (value === Math.PI/2) return 'π/2';
                            if (value === -Math.PI/2) return '-π/2';
                            if (value === 2*Math.PI) return '2π';
                            if (value === -2*Math.PI) return '-2π';
                            return value.toFixed(2);
                        },
                        font: {
                            size: 11
                        },
                        maxTicksLimit: 15
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '函数值',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.15)',
                        borderDash: [5, 5],
                        lineWidth: 1
                    },
                    suggestedMin: -2.5,
                    suggestedMax: 2.5,
                    ticks: {
                        font: {
                            size: 11
                        },
                        callback: function(value) {
                            if (value === 0) return '0';
                            if (value === 1) return '1';
                            if (value === -1) return '-1';
                            return value.toFixed(1);
                        }
                    }
                }
            },
            elements: {
                point: {
                    hoverRadius: 8,
                    hoverBorderWidth: 3
                }
            }
        }
    });
}

// 电影票房图表
function initMovieChart() {
    const ctx = document.getElementById('movieChart').getContext('2d');
    
    // 处理数据
    const processedData = processMovieData();
    
    movieChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: processedData.labels,
            datasets: [{
                label: '票房(亿元)',
                data: processedData.data,
                backgroundColor: processedData.data.map((value, index) => {
                    const hue = 40 + (index * 15) % 60; // 生成暖色调
                    return `hsla(${hue}, 80%, 60%, 0.8)`;
                }),
                borderColor: processedData.data.map((value, index) => {
                    const hue = 40 + (index * 15) % 60;
                    return `hsla(${hue}, 80%, 50%, 1)`;
                }),
                borderWidth: 2,
                borderRadius: 4,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            animation: {
                duration: chartState.chartAnimations.movie ? 800 : 0,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#FFD93D',
                    borderWidth: 2,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            const rank = processedData.labels.indexOf(context.label) + 1;
                            return `排名 #${rank} | 票房: ${context.parsed.x} 亿元`;
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: true
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '总票房(亿元)',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)',
                        drawBorder: false
                    },
                    beginAtZero: true
                },
                y: {
                    title: {
                        display: true,
                        text: '电影名称',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    }
                }
            }
        }
    });
}

function processMovieData() {
    const movies = movieData.labels.map((label, index) => ({
        label: label,
        value: movieData.data[index]
    }));
    
    // 排序
    movies.sort((a, b) => {
        return chartState.movieSort === 'desc' ? b.value - a.value : a.value - b.value;
    });
    
    // 过滤
    const filtered = movies.slice(0, chartState.movieFilter);
    
    return {
        labels: filtered.map(m => m.label),
        data: filtered.map(m => m.value)
    };
}

// 三角函数重置功能
function resetTrigChart() {
    // 重置三角函数图状态
    chartState.trigFunction = 'both';
    chartState.zoomLevel.trig = 1;
    
    // 重新初始化三角函数图
    if (trigChart) {
        trigChart.destroy();
    }
    
    // 重置按钮状态
    const trigContainer = document.querySelector('[data-chart="trig"]');
    if (trigContainer) {
        const buttons = trigContainer.querySelectorAll('.control-btn');
        buttons.forEach(btn => btn.classList.remove('active'));
        
        // 激活默认按钮
        const defaultBtn = trigContainer.querySelector('.control-btn:nth-child(1)');
        if (defaultBtn) {
            defaultBtn.classList.add('active');
        }
        
        // 激活同时显示按钮
        const bothBtn = trigContainer.querySelector('[onclick*="both"]');
        if (bothBtn) {
            bothBtn.classList.add('active');
        }
    }
    
    // 重新初始化图表
    setTimeout(() => {
        initTrigChart();
        showNotification('三角函数图已重置！', 'success');
    }, 100);
}

// 支付宝饼图
function initPieChart() {
    const ctx = document.getElementById('pieChart').getContext('2d');
    
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', '#FF9A3D', '#6A89CC', '#C44569'];
    
    pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: alipayData.labels,
            datasets: [{
                data: alipayData.data,
                backgroundColor: colors,
                borderColor: colors.map(color => color),
                borderWidth: 2,
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: chartState.chartAnimations.pie ? 1200 : 0,
                easing: 'easeOutQuart'
            },
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#667eea',
                    borderWidth: 2,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed;
                            const percentage = (value * 100).toFixed(1);
                            const amount = (value * 3000).toFixed(0);
                            return `${context.label}: ${percentage}% (${amount}元)`;
                        }
                    }
                }
            },
            interaction: {
                mode: 'point',
                intersect: true
            }
        }
    });
    
    updatePieChart();
}

// 汽车速度散点图
function initScatterChart() {
    const ctx = document.getElementById('scatterChart').getContext('2d');
    
    scatterChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: '制动距离',
                data: carData.speed.map((speed, index) => ({
                    x: speed,
                    y: carData.distance[index]
                })),
                backgroundColor: carData.speed.map((speed, index) => {
                    // 根据制动距离设置颜色渐变
                    const distance = carData.distance[index];
                    const intensity = Math.min(distance / 200, 1);
                    return `hsla(${330 - intensity * 270}, 80%, 60%, 0.8)`;
                }),
                borderColor: carData.speed.map((speed, index) => {
                    const distance = carData.distance[index];
                    const intensity = Math.min(distance / 200, 1);
                    return `hsla(${330 - intensity * 270}, 80%, 50%, 1)`;
                }),
                pointRadius: chartState.dataPointStyle === 'circle' ? 6 : 10,
                pointStyle: chartState.dataPointStyle,
                pointHoverRadius: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: chartState.chartAnimations.scatter ? 800 : 0,
                easing: 'easeOutQuart'
            },
            plugins: {
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#FF6B6B',
                    borderWidth: 2,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return `速度: ${context.parsed.x}km/h, 制动距离: ${context.parsed.y}m`;
                        },
                        afterLabel: function(context) {
                            const speed = context.parsed.x;
                            const distance = context.parsed.y;
                            const reactionTime = (distance / speed * 3.6).toFixed(1);
                            return `预估反应时间: ${reactionTime}秒`;
                        }
                    }
                }
            },
            interaction: {
                mode: 'point',
                intersect: true
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '速度(km/h)',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)',
                        borderDash: [5, 5]
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '制动距离(m)',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)',
                        borderDash: [5, 5]
                    }
                }
            }
        }
    });
}

// 英语成绩柱形图
function initBarChart() {
    const ctx = document.getElementById('barChart').getContext('2d');
    
    barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: englishScoreData.classes,
            datasets: [
                {
                    label: '男生平均成绩',
                    data: englishScoreData.boys,
                    backgroundColor: englishScoreData.boys.map(score => {
                        const intensity = (score - 80) / 20;
                        return `hsla(210, 80%, ${60 + intensity * 20}%, 0.8)`;
                    }),
                    borderColor: englishScoreData.boys.map(score => {
                        const intensity = (score - 80) / 20;
                        return `hsla(210, 80%, ${50 + intensity * 20}%, 1)`;
                    }),
                    borderWidth: 2,
                    borderRadius: 4,
                    borderSkipped: false,
                    hidden: chartState.genderDisplay === 'girls'
                },
                {
                    label: '女生平均成绩',
                    data: englishScoreData.girls,
                    backgroundColor: englishScoreData.girls.map(score => {
                        const intensity = (score - 80) / 20;
                        return `hsla(330, 80%, ${60 + intensity * 20}%, 0.8)`;
                    }),
                    borderColor: englishScoreData.girls.map(score => {
                        const intensity = (score - 80) / 20;
                        return `hsla(330, 80%, ${50 + intensity * 20}%, 1)`;
                    }),
                    borderWidth: 2,
                    borderRadius: 4,
                    borderSkipped: false,
                    hidden: chartState.genderDisplay === 'boys'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: chartState.chartAnimations.bar ? 600 : 0,
                easing: 'easeOutQuart'
            },
            plugins: {
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#667eea',
                    borderWidth: 2,
                    cornerRadius: 8
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '班级',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '分数',
                        color: '#4a5568',
                        font: { size: 14, weight: 'bold' }
                    },
                    min: 80,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)',
                        borderDash: [5, 5]
                    }
                }
            }
        }
    });
    
    updateBarChart();
}

// 三角函数切换函数
function toggleTrigFunction(func) {
    chartState.trigFunction = func;
    
    // 更新按钮状态
    document.querySelectorAll('#trigChart').closest('.chart-container').querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // 更新图表
    trigChart.data.datasets[0].hidden = func !== 'sin' && func !== 'both';
    trigChart.data.datasets[1].hidden = func !== 'cos' && func !== 'both';
    trigChart.update();
}

// 电影排序和过滤
function sortMovies(order) {
    chartState.movieSort = order;
    
    // 更新按钮状态
    event.target.closest('.controls').querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    updateMovieChart();
}

function filterMovies(count) {
    chartState.movieFilter = count;
    
    // 更新按钮状态
    event.target.closest('.controls').querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    updateMovieChart();
}

function updateMovieChart() {
    const processedData = processMovieData();
    movieChart.data.labels = processedData.labels;
    movieChart.data.datasets[0].data = processedData.data;
    movieChart.update();
}

// 饼图视图切换
function changePieView(view) {
    chartState.pieView = view;
    
    // 更新按钮状态
    event.target.closest('.controls').querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    updatePieChart();
}

function togglePercentage() {
    chartState.showPercentage = !chartState.showPercentage;
    updatePieChart();
}

function updatePieChart() {
    // 设置饼图的分离效果
    if (chartState.pieView === 'exploded') {
        pieChart.data.datasets[0].offset = Array(pieChart.data.labels.length).fill(15);
        pieChart.options.plugins.tooltip.callbacks.label = function(context) {
            const value = context.parsed;
            const percentage = (value * 100).toFixed(1);
            return `${context.label}: ${percentage}%`;
        };
    } else {
        pieChart.data.datasets[0].offset = Array(pieChart.data.labels.length).fill(0);
        pieChart.options.plugins.tooltip.callbacks.label = function(context) {
            const value = context.parsed;
            const amount = (value * 3000).toFixed(0);
            return `${context.label}: ${amount}元`;
        };
    }
    
    pieChart.update();
}

// 散点图交互
function toggleRegressionLine() {
    chartState.showRegression = !chartState.showRegression;
    
    // 这里可以添加趋势线逻辑
    event.target.classList.toggle('active');
}

function toggleDataPoints() {
    chartState.dataPointStyle = chartState.dataPointStyle === 'circle' ? 'rect' : 'circle';
    scatterChart.data.datasets[0].pointRadius = chartState.dataPointStyle === 'circle' ? 5 : 8;
    scatterChart.data.datasets[0].pointStyle = chartState.dataPointStyle;
    scatterChart.update();
    
    event.target.classList.toggle('active');
}

// 柱形图交互
function toggleGender(gender) {
    chartState.genderDisplay = gender;
    
    // 更新按钮状态
    event.target.closest('.controls').querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    updateBarChart();
}

function toggleAvgLine() {
    chartState.showAvgLine = !chartState.showAvgLine;
    
    // 这里可以添加平均线逻辑
    event.target.classList.toggle('active');
}

function updateBarChart() {
    barChart.data.datasets[0].hidden = chartState.genderDisplay === 'girls';
    barChart.data.datasets[1].hidden = chartState.genderDisplay === 'boys';
    
    // 添加平均线注解
    if (chartState.showAvgLine) {
        if (!barChart.options.plugins.annotation) {
            barChart.options.plugins.annotation = {
                annotations: {}
            };
        }
        
        barChart.options.plugins.annotation.annotations = {
            avgLine: {
                type: 'line',
                yMin: englishScoreData.avg,
                yMax: englishScoreData.avg,
                borderColor: 'red',
                borderWidth: 2,
                borderDash: [5, 5],
                label: {
                    content: `全体平均成绩: ${englishScoreData.avg}`,
                    enabled: true,
                    position: 'end'
                }
            }
        };
    } else {
        barChart.options.plugins.annotation = {};
    }
    
    barChart.update();
}

// 新增的交互功能

// 1. 动画控制
function toggleAnimations() {
    Object.keys(chartState.chartAnimations).forEach(key => {
        chartState.chartAnimations[key] = !chartState.chartAnimations[key];
    });
    
    const btn = document.getElementById('animationsBtn');
    if (btn) {
        btn.textContent = chartState.chartAnimations.trig ? '关闭动画' : '开启动画';
        btn.classList.toggle('active');
    }
    
    // 重新初始化所有图表以应用动画设置
    if (trigChart) trigChart.destroy();
    if (movieChart) movieChart.destroy();
    if (pieChart) pieChart.destroy();
    if (scatterChart) scatterChart.destroy();
    if (barChart) barChart.destroy();
    
    setTimeout(() => {
        initTrigChart();
        initMovieChart();
        initPieChart();
        initScatterChart();
        initBarChart();
    }, 100);
}

// 2. 数据导出
function exportData() {
    const data = {
        movieData: movieData,
        alipayData: alipayData,
        carData: carData,
        englishScoreData: englishScoreData
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'visualization-data.json';
    link.click();
    
    // 显示导出成功提示
    showNotification('数据导出成功！', 'success');
}

// 3. 截图功能
function takeScreenshot() {
    const container = document.querySelector('.container');
    
    html2canvas(container, {
        scale: 2,
        useCORS: true,
        logging: false
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'visualization-screenshot.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        showNotification('截图保存成功！', 'success');
    }).catch(error => {
        console.error('截图失败:', error);
        showNotification('截图失败，请重试', 'error');
    });
}

// 4. 主题切换
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeBtn');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        if (btn) btn.textContent = '深色模式';
    } else {
        body.classList.add('dark-theme');
        if (btn) btn.textContent = '浅色模式';
    }
}

// 5. 显示通知
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        transform: translateX(300px);
        transition: transform 0.3s ease;
        background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#4299e1'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(300px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 6. 图表重置功能
function resetAllCharts() {
    chartState = {
        trigFunction: 'both',
        movieSort: 'desc',
        movieFilter: 15,
        pieView: 'normal',
        showPercentage: true,
        showRegression: true,
        dataPointStyle: 'circle',
        genderDisplay: 'both',
        showAvgLine: true,
        currentAnimation: 'none',
        chartAnimations: {
            trig: true,
            movie: true,
            pie: true,
            scatter: true,
            bar: true
        }
    };
    
    // 重置按钮状态
    document.querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 激活默认按钮
    const defaultBtns = document.querySelectorAll('.control-btn:nth-child(1)');
    defaultBtns.forEach(btn => btn.classList.add('active'));
    
    // 重新初始化图表
    if (trigChart) trigChart.destroy();
    if (movieChart) movieChart.destroy();
    if (pieChart) pieChart.destroy();
    if (scatterChart) scatterChart.destroy();
    if (barChart) barChart.destroy();
    
    setTimeout(() => {
        initTrigChart();
        initMovieChart();
        initPieChart();
        initScatterChart();
        initBarChart();
    }, 100);
    
    showNotification('所有图表已重置！', 'success');
}

// 7. 平滑滚动到图表
function scrollToChart(chartId) {
    const element = document.getElementById(chartId).closest('.chart-container');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// 8. 添加键盘快捷键
document.addEventListener('keydown', function(event) {
    // Ctrl + 1-5: 切换到对应图表
    if (event.ctrlKey && event.key >= '1' && event.key <= '5') {
        const chartIds = ['trigChart', 'movieChart', 'pieChart', 'scatterChart', 'barChart'];
        const index = parseInt(event.key) - 1;
        scrollToChart(chartIds[index]);
    }
    
    // R: 重置所有图表
    if (event.key === 'r' && event.ctrlKey) {
        event.preventDefault();
        resetAllCharts();
    }
    
    // E: 导出数据
    if (event.key === 'e' && event.ctrlKey) {
        event.preventDefault();
        exportData();
    }
    
    // S: 截图
    if (event.key === 's' && event.ctrlKey) {
        event.preventDefault();
        takeScreenshot();
    }
    
    // T: 切换主题
    if (event.key === 't' && event.ctrlKey) {
        event.preventDefault();
        toggleTheme();
    }
});

// 新增的交互功能

// 1. 动画控制
function toggleAnimations() {
    Object.keys(chartState.chartAnimations).forEach(key => {
        chartState.chartAnimations[key] = !chartState.chartAnimations[key];
    });
    
    const btn = document.getElementById('animationsBtn');
    if (btn) {
        btn.textContent = chartState.chartAnimations.trig ? '关闭动画' : '开启动画';
        btn.classList.toggle('active');
    }
    
    // 重新初始化所有图表以应用动画设置
    if (trigChart) trigChart.destroy();
    if (movieChart) movieChart.destroy();
    if (pieChart) pieChart.destroy();
    if (scatterChart) scatterChart.destroy();
    if (barChart) barChart.destroy();
    
    setTimeout(() => {
        initTrigChart();
        initMovieChart();
        initPieChart();
        initScatterChart();
        initBarChart();
    }, 100);
}

// 2. 数据导出
function exportData() {
    const data = {
        movieData: movieData,
        alipayData: alipayData,
        carData: carData,
        englishScoreData: englishScoreData
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'visualization-data.json';
    link.click();
    
    // 显示导出成功提示
    showNotification('数据导出成功！', 'success');
}

// 3. 截图功能
function takeScreenshot() {
    const container = document.querySelector('.container');
    
    html2canvas(container, {
        scale: 2,
        useCORS: true,
        logging: false
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'visualization-screenshot.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        showNotification('截图保存成功！', 'success');
    }).catch(error => {
        console.error('截图失败:', error);
        showNotification('截图失败，请重试', 'error');
    });
}

// 4. 主题切换
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeBtn');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        if (btn) btn.textContent = '深色模式';
    } else {
        body.classList.add('dark-theme');
        if (btn) btn.textContent = '浅色模式';
    }
}

// 5. 显示通知
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        transform: translateX(300px);
        transition: transform 0.3s ease;
        background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#4299e1'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(300px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 6. 图表重置功能
function resetAllCharts() {
    chartState = {
        trigFunction: 'both',
        movieSort: 'desc',
        movieFilter: 15,
        pieView: 'normal',
        showPercentage: true,
        showRegression: true,
        dataPointStyle: 'circle',
        genderDisplay: 'both',
        showAvgLine: true,
        currentAnimation: 'none',
        chartAnimations: {
            trig: true,
            movie: true,
            pie: true,
            scatter: true,
            bar: true
        }
    };
    
    // 重置按钮状态
    document.querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 激活默认按钮
    const defaultBtns = document.querySelectorAll('.control-btn:nth-child(1)');
    defaultBtns.forEach(btn => btn.classList.add('active'));
    
    // 重新初始化图表
    if (trigChart) trigChart.destroy();
    if (movieChart) movieChart.destroy();
    if (pieChart) pieChart.destroy();
    if (scatterChart) scatterChart.destroy();
    if (barChart) barChart.destroy();
    
    setTimeout(() => {
        initTrigChart();
        initMovieChart();
        initPieChart();
        initScatterChart();
        initBarChart();
    }, 100);
    
    showNotification('所有图表已重置！', 'success');
}

// 7. 平滑滚动到图表
function scrollToChart(chartId) {
    const element = document.getElementById(chartId).closest('.chart-container');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// 8. 添加键盘快捷键
document.addEventListener('keydown', function(event) {
    // Ctrl + 1-5: 切换到对应图表
    if (event.ctrlKey && event.key >= '1' && event.key <= '5') {
        const chartIds = ['trigChart', 'movieChart', 'pieChart', 'scatterChart', 'barChart'];
        const index = parseInt(event.key) - 1;
        scrollToChart(chartIds[index]);
    }
    
    // R: 重置所有图表
    if (event.key === 'r' && event.ctrlKey) {
        event.preventDefault();
        resetAllCharts();
    }
    
    // E: 导出数据
    if (event.key === 'e' && event.ctrlKey) {
        event.preventDefault();
        exportData();
    }
    
    // S: 截图
    if (event.key === 's' && event.ctrlKey) {
        event.preventDefault();
        takeScreenshot();
    }
    
    // T: 切换主题
    if (event.key === 't' && event.ctrlKey) {
        event.preventDefault();
        toggleTheme();
    }
});

// 响应式调整
window.addEventListener('resize', function() {
    if (trigChart) trigChart.resize();
    if (movieChart) movieChart.resize();
    if (pieChart) pieChart.resize();
    if (scatterChart) scatterChart.resize();
    if (barChart) barChart.resize();
});

// 页面加载完成后添加全局控制栏
window.addEventListener('load', function() {
    addGlobalControls();
});

// 添加全局控制栏
function addGlobalControls() {
    const header = document.querySelector('header');
    if (!header) return;
    
    // 检查是否已经存在全局控制栏，避免重复添加
    if (header.querySelector('.global-controls')) {
        return;
    }
    
    const globalControls = document.createElement('div');
    globalControls.className = 'global-controls';
    globalControls.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 15px; margin-top: 20px; flex-wrap: wrap;">
            <button class="control-btn" id="animationsBtn" onclick="toggleAnimations()">✨ 动画效果</button>
            <button class="control-btn" onclick="exportData()">📥 导出数据</button>
            <button class="control-btn" onclick="takeScreenshot()">📸 截图保存</button>
            <button class="control-btn" id="themeBtn" onclick="toggleTheme()">🌙 深色模式</button>
            <button class="control-btn" onclick="resetAllCharts()">🔄 重置所有</button>
            <button class="control-btn" onclick="showDataFilters()">🔍 数据筛选</button>
        </div>
        <div style="text-align: center; margin-top: 10px; color: rgba(255,255,255,0.7); font-size: 12px;">
            快捷键提示: Ctrl+1-5(切换图表) | Ctrl+R(重置) | Ctrl+E(导出) | Ctrl+S(截图) | Ctrl+T(主题)
        </div>
    `;
    
    header.appendChild(globalControls);
}

// ==================== 高级交互功能 ====================

// 9. 图表缩放功能
function zoomChart(chartType, direction) {
    const currentZoom = chartState.zoomLevel[chartType] || 1;
    
    if (direction === 'in') {
        chartState.zoomLevel[chartType] = Math.min(currentZoom * 1.5, 3);
    } else {
        chartState.zoomLevel[chartType] = Math.max(currentZoom / 1.5, 0.5);
    }
    
    // 更新按钮状态
    event.target.closest('.controls').querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // 重新渲染图表
    updateChartZoom(chartType);
}

function updateChartZoom(chartType) {
    const zoom = chartState.zoomLevel[chartType];
    
    switch(chartType) {
        case 'trig':
            if (trigChart) {
                trigChart.options.scales.x.max = Math.PI * zoom;
                trigChart.options.scales.x.min = -Math.PI * zoom;
                trigChart.update();
            }
            break;
        case 'scatter':
            if (scatterChart) {
                scatterChart.options.scales.x.max = 200 * zoom;
                scatterChart.options.scales.y.max = 200 * zoom;
                scatterChart.update();
            }
            break;
    }
}

// 10. 高亮功能
function highlightTopMovie() {
    const topMovie = movieData.labels[0];
    chartState.highlighted.movie = topMovie;
    
    // 更新按钮状态
    event.target.classList.add('active');
    
    showNotification(`高亮显示榜首电影: ${topMovie}`, 'success');
}

function highlightCategory(category) {
    chartState.highlighted.pie = category;
    
    // 更新饼图高亮
    if (pieChart) {
        const index = alipayData.labels.indexOf(category);
        if (index !== -1) {
            pieChart.data.datasets[0].backgroundColor = alipayData.labels.map((label, i) => {
                const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', '#FF9A3D', '#6A89CC', '#C44569'];
                return i === index ? '#FF0000' : colors[i];
            });
            pieChart.update();
        }
    }
    
    event.target.classList.add('active');
    showNotification(`高亮显示消费类别: ${category}`, 'success');
}

function highlightBestClass() {
    let bestClass = '';
    let bestScore = 0;
    
    englishScoreData.classes.forEach((className, index) => {
        const total = (englishScoreData.boys[index] + englishScoreData.girls[index]) / 2;
        if (total > bestScore) {
            bestScore = total;
            bestClass = className;
        }
    });
    
    chartState.highlighted.bar = bestClass;
    event.target.classList.add('active');
    showNotification(`高亮显示最佳班级: ${bestClass}`, 'success');
}

// 11. 动画效果
function animatePie() {
    if (!pieChart) return;
    
    let rotation = 0;
    const animation = setInterval(() => {
        rotation += 10;
        pieChart.options.rotation = rotation;
        pieChart.update();
        
        if (rotation >= 360) {
            clearInterval(animation);
            pieChart.options.rotation = 0;
            pieChart.update();
        }
    }, 100);
    
    event.target.classList.add('active');
    showNotification('饼图旋转动画开始！', 'info');
}

function playSpeedAnimation() {
    if (!scatterChart) return;
    
    chartState.animationProgress.scatter = 0;
    const totalFrames = 50;
    const frameDuration = 100;
    
    const animation = setInterval(() => {
        const progress = chartState.animationProgress.scatter / totalFrames;
        
        // 更新散点图数据
        scatterChart.data.datasets[0].data = carData.speed.slice(0, Math.floor(progress * carData.speed.length))
            .map((speed, index) => ({
                x: speed,
                y: carData.distance[index]
            }));
        
        scatterChart.update();
        
        chartState.animationProgress.scatter++;
        
        if (chartState.animationProgress.scatter > totalFrames) {
            clearInterval(animation);
            // 恢复完整数据
            scatterChart.data.datasets[0].data = carData.speed.map((speed, index) => ({
                x: speed,
                y: carData.distance[index]
            }));
            scatterChart.update();
            showNotification('速度模拟动画完成！', 'success');
        }
    }, frameDuration);
    
    event.target.classList.add('active');
}

// 12. 安全区域显示
function showSafetyZones() {
    if (!scatterChart) return;
    
    // 添加安全区域注解
    if (!scatterChart.options.plugins.annotation) {
        scatterChart.options.plugins.annotation = {
            annotations: {}
        };
    }
    
    scatterChart.options.plugins.annotation.annotations = {
        safeZone1: {
            type: 'box',
            xMin: 0,
            xMax: 60,
            yMin: 0,
            yMax: 25,
            backgroundColor: 'rgba(144, 238, 144, 0.2)',
            borderColor: 'rgba(144, 238, 144, 0.8)',
            borderWidth: 2,
            label: {
                content: '安全区域',
                enabled: true,
                position: 'start'
            }
        },
        safeZone2: {
            type: 'box',
            xMin: 60,
            xMax: 100,
            yMin: 25,
            yMax: 60,
            backgroundColor: 'rgba(255, 255, 0, 0.2)',
            borderColor: 'rgba(255, 255, 0, 0.8)',
            borderWidth: 2,
            label: {
                content: '注意区域',
                enabled: true,
                position: 'end'
            }
        },
        dangerZone: {
            type: 'box',
            xMin: 100,
            xMax: 200,
            yMin: 60,
            yMax: 200,
            backgroundColor: 'rgba(255, 0, 0, 0.2)',
            borderColor: 'rgba(255, 0, 0, 0.8)',
            borderWidth: 2,
            label: {
                content: '危险区域',
                enabled: true,
                position: 'end'
            }
        }
    };
    
    scatterChart.update();
    event.target.classList.add('active');
    showNotification('安全区域已显示', 'info');
}

// 13. 数据筛选功能
function showDataFilters() {
    // 创建筛选弹窗
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; max-width: 500px; width: 90%;">
            <h3 style="margin-bottom: 20px; color: #333;">🔍 数据筛选</h3>
            
            <div style="margin-bottom: 20px;">
                <label>电影票房范围 (亿元):</label>
                <div style="display: flex; gap: 10px; margin-top: 5px;">
                    <input type="number" id="movieMin" value="${chartState.dataFilters.movieMin}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    <span style="line-height: 35px;">-</span>
                    <input type="number" id="movieMax" value="${chartState.dataFilters.movieMax}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <label>汽车速度范围 (km/h):</label>
                <div style="display: flex; gap: 10px; margin-top: 5px;">
                    <input type="number" id="speedMin" value="${chartState.dataFilters.speedMin}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    <span style="line-height: 35px;">-</span>
                    <input type="number" id="speedMax" value="${chartState.dataFilters.speedMax}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                </div>
            </div>
            
            <div style="display: flex; gap: 10px; justify-content: flex-end;">
                <button onclick="closeModal()" style="padding: 10px 20px; border: 1px solid #ddd; background: white; border-radius: 4px; cursor: pointer;">取消</button>
                <button onclick="applyFilters()" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 4px; cursor: pointer;">应用筛选</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 关闭弹窗函数
    window.closeModal = function() {
        document.body.removeChild(modal);
    };
    
    // 应用筛选函数
    window.applyFilters = function() {
        chartState.dataFilters.movieMin = parseInt(document.getElementById('movieMin').value) || 0;
        chartState.dataFilters.movieMax = parseInt(document.getElementById('movieMax').value) || 50;
        chartState.dataFilters.speedMin = parseInt(document.getElementById('speedMin').value) || 10;
        chartState.dataFilters.speedMax = parseInt(document.getElementById('speedMax').value) || 200;
        
        updateMovieChart();
        updateScatterChart();
        
        closeModal();
        showNotification('数据筛选已应用', 'success');
    };
}

function updateScatterChart() {
    if (!scatterChart) return;
    
    const filteredData = carData.speed
        .map((speed, index) => ({
            x: speed,
            y: carData.distance[index]
        }))
        .filter(point => 
            point.x >= chartState.dataFilters.speedMin && 
            point.x <= chartState.dataFilters.speedMax
        );
    
    scatterChart.data.datasets[0].data = filteredData;
    scatterChart.update();
}

// 14. 滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 15. 实时数据更新演示
function startRealTimeDemo() {
    let counter = 0;
    
    const interval = setInterval(() => {
        const x = -Math.PI + (counter * 0.1);
        const sinY = Math.sin(x);
        const cosY = Math.cos(x);
        
        // 添加到实时数据
        realTimeData.trig.x.push(x.toFixed(2));
        realTimeData.trig.sin.push(sinY);
        realTimeData.trig.cos.push(cosY);
        
        // 保持数据长度
        if (realTimeData.trig.x.length > 20) {
            realTimeData.trig.x.shift();
            realTimeData.trig.sin.shift();
            realTimeData.trig.cos.shift();
        }
        
        // 更新图表
        if (trigChart) {
            trigChart.data.labels = realTimeData.trig.x;
            trigChart.data.datasets[0].data = realTimeData.trig.sin;
            trigChart.data.datasets[1].data = realTimeData.trig.cos;
            trigChart.update();
        }
        
        counter++;
        
        if (counter > 100) {
            clearInterval(interval);
            showNotification('实时数据演示结束', 'info');
        }
    }, 200);
}

// 页面加载完成后初始化高级功能
document.addEventListener('DOMContentLoaded', function() {
    // 添加高级交互事件监听
    addAdvancedInteractions();
    
    // 初始化触摸支持
    initTouchSupport();
    
    // 开始实时数据演示
    setTimeout(startRealTimeDemo, 2000);
});

// 添加高级交互事件
function addAdvancedInteractions() {
    // 图表悬停效果
    document.querySelectorAll('.chart-container').forEach(container => {
        container.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        container.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 双击重置图表
    document.querySelectorAll('.chart-wrapper').forEach(wrapper => {
        wrapper.addEventListener('dblclick', function() {
            const chartType = this.closest('.chart-container').dataset.chart;
            if (chartType) {
                chartState.zoomLevel[chartType] = 1;
                updateChartZoom(chartType);
                showNotification(`已重置 ${chartType} 图表`, 'info');
            }
        });
    });
}

// 触摸支持
function initTouchSupport() {
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // 水平滑动切换图表
        if (Math.abs(deltaX) > 50 && Math.abs(deltaY) < 50) {
            const activeChart = document.querySelector('.chart-container:hover');
            if (activeChart) {
                const chartType = activeChart.dataset.chart;
                if (chartType && deltaX > 0) {
                    // 向右滑动 - 放大
                    zoomChart(chartType, 'in');
                } else if (chartType && deltaX < 0) {
                    // 向左滑动 - 缩小
                    zoomChart(chartType, 'out');
                }
            }
        }
    });
}

// 性能优化 - 懒加载图表
function lazyLoadCharts() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const chartContainer = entry.target;
                const chartType = chartContainer.dataset.chart;
                
                // 延迟加载图表
                setTimeout(() => {
                    if (!window[chartType + 'Chart']) {
                        switch(chartType) {
                            case 'trig':
                                initTrigChart();
                                break;
                            case 'movie':
                                initMovieChart();
                                break;
                            case 'pie':
                                initPieChart();
                                break;
                            case 'scatter':
                                initScatterChart();
                                break;
                            case 'bar':
                                initBarChart();
                                break;
                        }
                    }
                }, 300);
                
                observer.unobserve(chartContainer);
            }
        });
    }, {
        threshold: 0.3
    });
    
    // 观察所有图表容器
    document.querySelectorAll('.chart-container').forEach(container => {
        observer.observe(container);
    });
}

// 页面加载完成后添加全局控制栏
window.addEventListener('load', function() {
    addGlobalControls();
});

// 添加全局控制栏
function addGlobalControls() {
    const header = document.querySelector('header');
    if (!header) return;
    
    // 检查是否已经存在全局控制栏，避免重复添加
    if (header.querySelector('.global-controls')) {
        return;
    }
    
    const globalControls = document.createElement('div');
    globalControls.className = 'global-controls';
    globalControls.innerHTML = `
        <div style="display: flex; justify-content: center; gap: 15px; margin-top: 20px; flex-wrap: wrap;">
            <button class="control-btn" id="animationsBtn" onclick="toggleAnimations()">✨ 动画效果</button>
            <button class="control-btn" onclick="exportData()">📥 导出数据</button>
            <button class="control-btn" onclick="takeScreenshot()">📸 截图保存</button>
            <button class="control-btn" id="themeBtn" onclick="toggleTheme()">🌙 深色模式</button>
            <button class="control-btn" onclick="resetAllCharts()">🔄 重置所有</button>
            <button class="control-btn" onclick="showDataFilters()">🔍 数据筛选</button>
        </div>
        <div style="text-align: center; margin-top: 10px; color: rgba(255,255,255,0.7); font-size: 12px;">
            快捷键提示: Ctrl+1-5(切换图表) | Ctrl+R(重置) | Ctrl+E(导出) | Ctrl+S(截图) | Ctrl+T(主题)
        </div>
    `;
    
    header.appendChild(globalControls);
}

// ==================== 高级交互功能 ====================

// 9. 图表缩放功能
function zoomChart(chartType, direction) {
    const currentZoom = chartState.zoomLevel[chartType] || 1;
    
    if (direction === 'in') {
        chartState.zoomLevel[chartType] = Math.min(currentZoom * 1.5, 3);
    } else {
        chartState.zoomLevel[chartType] = Math.max(currentZoom / 1.5, 0.5);
    }
    
    // 更新按钮状态
    event.target.closest('.controls').querySelectorAll('.control-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // 重新渲染图表
    updateChartZoom(chartType);
}

function updateChartZoom(chartType) {
    const zoom = chartState.zoomLevel[chartType];
    
    switch(chartType) {
        case 'trig':
            if (trigChart) {
                trigChart.options.scales.x.max = Math.PI * zoom;
                trigChart.options.scales.x.min = -Math.PI * zoom;
                trigChart.update();
            }
            break;
        case 'scatter':
            if (scatterChart) {
                scatterChart.options.scales.x.max = 200 * zoom;
                scatterChart.options.scales.y.max = 200 * zoom;
                scatterChart.update();
            }
            break;
    }
}

// 10. 高亮功能
function highlightTopMovie() {
    const topMovie = movieData.labels[0];
    chartState.highlighted.movie = topMovie;
    
    // 更新按钮状态
    event.target.classList.add('active');
    
    showNotification(`高亮显示榜首电影: ${topMovie}`, 'success');
}

function highlightCategory(category) {
    chartState.highlighted.pie = category;
    
    // 更新饼图高亮
    if (pieChart) {
        const index = alipayData.labels.indexOf(category);
        if (index !== -1) {
            pieChart.data.datasets[0].backgroundColor = alipayData.labels.map((label, i) => {
                const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', '#FF9A3D', '#6A89CC', '#C44569'];
                return i === index ? '#FF0000' : colors[i];
            });
            pieChart.update();
        }
    }
    
    event.target.classList.add('active');
    showNotification(`高亮显示消费类别: ${category}`, 'success');
}

function highlightBestClass() {
    let bestClass = '';
    let bestScore = 0;
    
    englishScoreData.classes.forEach((className, index) => {
        const total = (englishScoreData.boys[index] + englishScoreData.girls[index]) / 2;
        if (total > bestScore) {
            bestScore = total;
            bestClass = className;
        }
    });
    
    chartState.highlighted.bar = bestClass;
    event.target.classList.add('active');
    showNotification(`高亮显示最佳班级: ${bestClass}`, 'success');
}

// 11. 动画效果
function animatePie() {
    if (!pieChart) return;
    
    let rotation = 0;
    const animation = setInterval(() => {
        rotation += 10;
        pieChart.options.rotation = rotation;
        pieChart.update();
        
        if (rotation >= 360) {
            clearInterval(animation);
            pieChart.options.rotation = 0;
            pieChart.update();
        }
    }, 100);
    
    event.target.classList.add('active');
    showNotification('饼图旋转动画开始！', 'info');
}

function playSpeedAnimation() {
    if (!scatterChart) return;
    
    chartState.animationProgress.scatter = 0;
    const totalFrames = 50;
    const frameDuration = 100;
    
    const animation = setInterval(() => {
        const progress = chartState.animationProgress.scatter / totalFrames;
        
        // 更新散点图数据
        scatterChart.data.datasets[0].data = carData.speed.slice(0, Math.floor(progress * carData.speed.length))
            .map((speed, index) => ({
                x: speed,
                y: carData.distance[index]
            }));
        
        scatterChart.update();
        
        chartState.animationProgress.scatter++;
        
        if (chartState.animationProgress.scatter > totalFrames) {
            clearInterval(animation);
            // 恢复完整数据
            scatterChart.data.datasets[0].data = carData.speed.map((speed, index) => ({
                x: speed,
                y: carData.distance[index]
            }));
            scatterChart.update();
            showNotification('速度模拟动画完成！', 'success');
        }
    }, frameDuration);
    
    event.target.classList.add('active');
}

// 12. 安全区域显示
function showSafetyZones() {
    if (!scatterChart) return;
    
    // 添加安全区域注解
    if (!scatterChart.options.plugins.annotation) {
        scatterChart.options.plugins.annotation = {
            annotations: {}
        };
    }
    
    scatterChart.options.plugins.annotation.annotations = {
        safeZone1: {
            type: 'box',
            xMin: 0,
            xMax: 60,
            yMin: 0,
            yMax: 25,
            backgroundColor: 'rgba(144, 238, 144, 0.2)',
            borderColor: 'rgba(144, 238, 144, 0.8)',
            borderWidth: 2,
            label: {
                content: '安全区域',
                enabled: true,
                position: 'start'
            }
        },
        safeZone2: {
            type: 'box',
            xMin: 60,
            xMax: 100,
            yMin: 25,
            yMax: 60,
            backgroundColor: 'rgba(255, 255, 0, 0.2)',
            borderColor: 'rgba(255, 255, 0, 0.8)',
            borderWidth: 2,
            label: {
                content: '注意区域',
                enabled: true,
                position: 'end'
            }
        },
        dangerZone: {
            type: 'box',
            xMin: 100,
            xMax: 200,
            yMin: 60,
            yMax: 200,
            backgroundColor: 'rgba(255, 0, 0, 0.2)',
            borderColor: 'rgba(255, 0, 0, 0.8)',
            borderWidth: 2,
            label: {
                content: '危险区域',
                enabled: true,
                position: 'end'
            }
        }
    };
    
    scatterChart.update();
    event.target.classList.add('active');
    showNotification('安全区域已显示', 'info');
}

// 13. 数据筛选功能
function showDataFilters() {
    // 创建筛选弹窗
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; max-width: 500px; width: 90%;">
            <h3 style="margin-bottom: 20px; color: #333;">🔍 数据筛选</h3>
            
            <div style="margin-bottom: 20px;">
                <label>电影票房范围 (亿元):</label>
                <div style="display: flex; gap: 10px; margin-top: 5px;">
                    <input type="number" id="movieMin" value="${chartState.dataFilters.movieMin}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    <span style="line-height: 35px;">-</span>
                    <input type="number" id="movieMax" value="${chartState.dataFilters.movieMax}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                </div>
            </div>
            
            <div style="margin-bottom: 20px;">
                <label>汽车速度范围 (km/h):</label>
                <div style="display: flex; gap: 10px; margin-top: 5px;">
                    <input type="number" id="speedMin" value="${chartState.dataFilters.speedMin}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    <span style="line-height: 35px;">-</span>
                    <input type="number" id="speedMax" value="${chartState.dataFilters.speedMax}" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                </div>
            </div>
            
            <div style="display: flex; gap: 10px; justify-content: flex-end;">
                <button onclick="closeModal()" style="padding: 10px 20px; border: 1px solid #ddd; background: white; border-radius: 4px; cursor: pointer;">取消</button>
                <button onclick="applyFilters()" style="padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 4px; cursor: pointer;">应用筛选</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 关闭弹窗函数
    window.closeModal = function() {
        document.body.removeChild(modal);
    };
    
    // 应用筛选函数
    window.applyFilters = function() {
        chartState.dataFilters.movieMin = parseInt(document.getElementById('movieMin').value) || 0;
        chartState.dataFilters.movieMax = parseInt(document.getElementById('movieMax').value) || 50;
        chartState.dataFilters.speedMin = parseInt(document.getElementById('speedMin').value) || 10;
        chartState.dataFilters.speedMax = parseInt(document.getElementById('speedMax').value) || 200;
        
        updateMovieChart();
        updateScatterChart();
        
        closeModal();
        showNotification('数据筛选已应用', 'success');
    };
}

function updateScatterChart() {
    if (!scatterChart) return;
    
    const filteredData = carData.speed
        .map((speed, index) => ({
            x: speed,
            y: carData.distance[index]
        }))
        .filter(point => 
            point.x >= chartState.dataFilters.speedMin && 
            point.x <= chartState.dataFilters.speedMax
        );
    
    scatterChart.data.datasets[0].data = filteredData;
    scatterChart.update();
}

// 14. 滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 15. 实时数据更新演示
function startRealTimeDemo() {
    let counter = 0;
    
    const interval = setInterval(() => {
        const x = -Math.PI + (counter * 0.1);
        const sinY = Math.sin(x);
        const cosY = Math.cos(x);
        
        // 添加到实时数据
        realTimeData.trig.x.push(x.toFixed(2));
        realTimeData.trig.sin.push(sinY);
        realTimeData.trig.cos.push(cosY);
        
        // 保持数据长度
        if (realTimeData.trig.x.length > 20) {
            realTimeData.trig.x.shift();
            realTimeData.trig.sin.shift();
            realTimeData.trig.cos.shift();
        }
        
        // 更新图表
        if (trigChart) {
            trigChart.data.labels = realTimeData.trig.x;
            trigChart.data.datasets[0].data = realTimeData.trig.sin;
            trigChart.data.datasets[1].data = realTimeData.trig.cos;
            trigChart.update();
        }
        
        counter++;
        
        if (counter > 100) {
            clearInterval(interval);
            showNotification('实时数据演示结束', 'info');
        }
    }, 200);
}

// 页面加载完成后初始化高级功能
document.addEventListener('DOMContentLoaded', function() {
    // 添加高级交互事件监听
    addAdvancedInteractions();
    
    // 初始化触摸支持
    initTouchSupport();
    
    // 开始实时数据演示
    setTimeout(startRealTimeDemo, 2000);
});

// 添加高级交互事件
function addAdvancedInteractions() {
    // 图表悬停效果
    document.querySelectorAll('.chart-container').forEach(container => {
        container.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        container.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 双击重置图表
    document.querySelectorAll('.chart-wrapper').forEach(wrapper => {
        wrapper.addEventListener('dblclick', function() {
            const chartType = this.closest('.chart-container').dataset.chart;
            if (chartType) {
                chartState.zoomLevel[chartType] = 1;
                updateChartZoom(chartType);
                showNotification(`已重置 ${chartType} 图表`, 'info');
            }
        });
    });
}

// 触摸支持
function initTouchSupport() {
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // 水平滑动切换图表
        if (Math.abs(deltaX) > 50 && Math.abs(deltaY) < 50) {
            const activeChart = document.querySelector('.chart-container:hover');
            if (activeChart) {
                const chartType = activeChart.dataset.chart;
                if (chartType && deltaX > 0) {
                    // 向右滑动 - 放大
                    zoomChart(chartType, 'in');
                } else if (chartType && deltaX < 0) {
                    // 向左滑动 - 缩小
                    zoomChart(chartType, 'out');
                }
            }
        }
    });
}

// 性能优化 - 懒加载图表
function lazyLoadCharts() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const chartContainer = entry.target;
                const chartType = chartContainer.dataset.chart;
                
                // 延迟加载图表
                setTimeout(() => {
                    if (!window[chartType + 'Chart']) {
                        switch(chartType) {
                            case 'trig':
                                initTrigChart();
                                break;
                            case 'movie':
                                initMovieChart();
                                break;
                            case 'pie':
                                initPieChart();
                                break;
                            case 'scatter':
                                initScatterChart();
                                break;
                            case 'bar':
                                initBarChart();
                                break;
                        }
                    }
                }, 300);
                
                observer.unobserve(chartContainer);
            }
        });
    }, {
        threshold: 0.3
    });
    
    // 观察所有图表容器
    document.querySelectorAll('.chart-container').forEach(container => {
        observer.observe(container);
    });
}