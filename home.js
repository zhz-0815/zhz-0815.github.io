const $=s=>document.querySelector(s)
const en=location.search==='?en'
const t=(zh,eng)=>en?eng:zh
document.documentElement.lang=t('zh-CN','en')
const icons=[
'M3 5h18v14H3z M3 6l9 7 9-7',
'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h5',
'M12 3Q7 1 2 4v16q5-3 10 0 5-3 10 0V4Q17 1 12 3v17',
'M12 1 1 7l11 6 11-6z M1 12l11 6 11-6 M1 17l11 6 11-6',
'M2 8V3h5 M17 3h5v5 M22 16v5h-5 M7 21H2v-5 M12 7a5 5 0 1 0 .01 0 M12 4v4 M12 16v4 M4 12h4 M16 12h4',
'M9 20 2 17V4l7 3 6-3 7 3v13l-7-3z M9 7v13 M15 17v-3 M15 13q-4-4-4-7a4 4 0 1 1 8 0q0 3-4 7z M15 6h.1',
'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
'M12 7a5 5 0 1 0 .01 0 M12 1v2 M12 21v2 M1 12h2 M21 12h2 M4 4l2 2 M18 18l2 2 M4 20l2-2 M18 6l2-2']
const icon=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${i>=3&&i<=5?1.35:1.7}" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[i]}"/></svg>`
const ids=['home','research','news','papers','education','projects','awards','more']
const labels=t(['主页','研究方向','近期动态','学术论文','教育经历','科研项目','荣誉奖励','校园经历'],['Home','Research','News','Papers','Education','Projects','Awards','Activities'])
$('nav').innerHTML=ids.map((id,i)=>`<a href="#${id}">${labels[i]}</a>`).join('')
const section=(i,body)=>`<section class="wrap" id="${ids[i]}"><h2>${labels[i]}</h2>${body}</section>`
const rows=list=>list.map(([date,title,info='',desc=''])=>`<div class="row"><div class="date">${date}</div><div>${info?'<h3>'+title+'</h3><small>'+info+'</small>':title}${desc?'<p>'+desc+'</p>':''}</div></div>`).join('')
const interests=[
[t('多模态图像融合','Multimodal image fusion'),t('研究空间域与频率域的特征交互，融合红外与可见光图像的互补信息，在复杂退化场景中保留目标结构与场景细节。','I combine spatial and frequency features from infrared and visible images to preserve object structure and scene detail under degradation.')],
[t('多模态目标检测','Multimodal object detection'),t('在低照度、雾霾等条件下评估各模态的质量，结合多光谱视频的时空信息，提升微小目标与未知目标的检测能力。','I assess modality quality in low light and haze and model multispectral video across space and time to detect small and unknown objects.')],
[t('跨视角目标定位','Cross-view localization'),t('匹配无人机与卫星影像中的跨模态特征，结合空间几何约束与语义关联，减小视角和尺度变化对定位精度的影响。','I match drone and satellite imagery using geometry and semantic relationships to localize objects across viewpoints and scales.')]]
const papers=[
['Pattern Recognition · 2026','Degradation-Conditioned Hierarchical Mixture-of-Experts for Robust Infrared-Visible Object Detection','Zhang H, Yang Y, Cong B','Pattern Recognition'],
['Expert Systems with Applications · 2026','HSFCNet: Hierarchical Spatial-Frequency Collaborative Network for Multimodal Remote Sensing Semantic Segmentation','Wang F, Yang Y, Zhang H','Expert Systems with Applications, 134594'],
['Neurocomputing · 2026','Segmentation guided edge enhanced teacher-student for industrial anomaly detection','Yang Y, Li C, Zhang H','Neurocomputing, 133391'],
['Neurocomputing · 2026','WAMNet: Wavelet-enhanced asymmetric mamba network for semantic segmentation of multimodal remote sensing images','Wang F, Yang Y, Zhang H','Neurocomputing, 133665'],
['IEEE Transations on Geoscience and Remote Sensing· 2025','CESFusion: Cross-frequency enhanced spatial–spectral fusion network for hyperspectral and multispectral image fusion','Zhang H, Yang Y, Li C','IEEE Transactions on Geoscience and Remote Sensing, 63, 1–15'],
['JSTARS · 2025','DCANet: A dual-branch cross-scale feature aggregation network for remote sensing image semantic segmentation','Yang Y, Wang F, Zhang H','IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing, 18, 15958–15971'],
['ICME · 2024','DA-LGNet: Enhancing spatial-spectral feature representation with dual-attention local-general network for Hyperspectral images and Multispectral images Fusion','Zhang H, Yang Y, Jing Z','IEEE International Conference on Multimedia and Expo, 1–6 · CCF-B'],
['TCE · 2024','Digitalization of 3-D human bodies: a survey','Yang Y, Zhang H, Fernández A B','IEEE Transactions on Consumer Electronics, 70(1), 3152–3166'],
['GRSL · 2023','MLKAF-Net: multiscale large kernel attention network for hyperspectral and multispectral image fusion','Zhang H, Yang Y, Zhang J','IEEE Geoscience and Remote Sensing Letters, 21, 1–5']]
const projects=[
[t('2022.09 – 至今','2022.09 – Present'),t('面向复杂场景的多模态图像融合方法研究','Multimodal image fusion in complex scenes'),t('博士课题','Doctoral research'),t('针对模态信息不完整的问题，构建互补融合框架，为目标检测与分割提供融合特征。','Developing a framework that combines incomplete modalities for detection and segmentation.')],
['2025.01 – 2027.12',t('多光谱视频中的未知目标检测与特征分析','Unknown object detection and feature analysis in multispectral video'),t('国家自然科学基金青年基金项目 · 技术骨干','NSFC Young Scientists Fund · Core researcher'),t('参与项目申请、方案设计与实验，研究未知目标发现、跨光谱特征表征与目标动态特性。','Contributed to the proposal, design and experiments on object discovery, cross-spectral representations and motion analysis.')],
['2025.01 – 2027.12',t('急危重症疾病早期预警、诊治新技术研究','Early warning, diagnosis and treatment of critical illness'),t('温州市重大科技攻关项目 · 技术骨干','Wenzhou major science and technology project · Core researcher'),t('参与申请、方案设计和答辩，与临床团队合作开发急性冠脉综合征早期预警算法与产品。','Contributed to the proposal and defense and worked with clinicians on early warning systems for acute coronary syndrome.')],
['2024.03 – 2025.03',t('基于 Transformer 的多光谱图像融合方法研究','Transformer-based multispectral image fusion'),t('校研究生科研创新项目 · 独立主持','Graduate research innovation project · Principal investigator'),t('负责从申请到结题的全过程，研究精细化特征提取、自适应跨模态交互与高效多尺度融合。','Led the project from proposal through completion, studying feature extraction, adaptive interaction and multiscale fusion.')],
['2023.10 – 2025.09',t('低空无人机多光谱视频目标检测方法研究','Object detection in multispectral video from low-altitude UAVs'),t('天津市自然科学基金青年项目 · 技术骨干','Tianjin Natural Science Foundation youth project · Core researcher'),t('参与项目申请、方案设计、实验及结题报告，研究微小目标特征增强、多光谱协同感知和视频时序关联。','Contributed to the proposal, design, experiments and final report on small objects, multispectral sensing and temporal association.')]]
$('main').innerHTML=`<section id="home"><canvas aria-hidden="true"></canvas><div class="wrap profile">
<img src="portrait.jpg" alt="张浩正"><div class="bio">
<div class="tag">${t('博士研究生','PhD Candidate')}</div>
<h1>${t('张浩正<span>Haozheng Zhang</span>','Haozheng Zhang<span>张浩正</span>')}</h1>
<p>${t('我目前在<strong>天津理工大学</strong>计算机科学与工程学院攻读计算机科学与技术博士学位（硕博连读），主要研究多模态图像融合、目标检测与跨视角定位。2022 年，我在<strong>金陵科技学院</strong>获得网络工程专业工学学士学位。','I am pursuing a PhD in Computer Science and Technology at <strong>Tianjin University of Technology</strong>. My research focuses on multimodal image fusion, object detection and cross-view localization. I received my bachelor’s degree in Network Engineering from <strong>Jinling Institute of Technology</strong> in 2022.')}</p>
<div class="actions"><a href="#papers">${icon(2)}${labels[3]}</a><a href="mailto:15651758166@163.com">${icon(0)}15651758166@163.com</a></div></div></div></section>`
+section(1,'<div class="grid">'+interests.map(([title,body],i)=>`<article>${icon(i+3)}<h3>${title}</h3><p>${body}</p></article>`).join('')+'</div>')
+section(2,rows([
['2026',t('红外与可见光目标检测研究成果发表于 <b>Pattern Recognition</b>。','Our infrared-visible detection work appeared in <b>Pattern Recognition</b>.')],
['2025',t('高光谱与多光谱图像融合论文 <b>CESFusion</b> 发表于 IEEE TGRS。','<b>CESFusion</b> appeared in IEEE TGRS.')],
['2025.03',t('独立主持的研究生科研创新项目顺利结题。','Completed my graduate research innovation project.')],
['2024',t('图像融合论文 <b>DA-LGNet</b> 发表于 IEEE ICME。','<b>DA-LGNet</b> appeared at IEEE ICME.')]]))
+section(3,`<div class="tools"><input type="search" placeholder="${t('检索标题、作者、刊会或年份','Search title, author, venue or year')}"><button id="reset">${t('重置','Reset')}</button><small aria-live="polite"></small></div><div id="results"></div>
<details><summary>${t('在投论文（3 篇）','Manuscripts under review (3)')}</summary>${rows([['Neural Networks',t('鲁棒红外与可见光图像融合 · 一审已返修','Robust infrared-visible fusion · Revised')],['Neurocomputing',t('多模态图像融合 · 一审已返修','Multimodal fusion · Revised')],['Pattern Recognition',t('恶劣天气下的红外与可见光图像融合 · 已投稿','Infrared-visible fusion in adverse weather · Submitted')]])}</details>
<h3>${t('公开发明专利','Published patent applications')}</h3>`+rows([['2024105672070',t('一种基于多尺度视觉注意力的高光谱图像与多光谱图像融合方法','Hyperspectral and multispectral image fusion using multiscale visual attention')],['202510980602',t('一种基于空间-频率交互的多模态图像融合方法','Multimodal image fusion using spatial-frequency interaction')]]))
+section(4,rows([['2022.09 – 2027.06',t('天津理工大学 · 计算机科学与技术','Tianjin University of Technology · Computer Science and Technology'),t('计算机科学与工程学院 · 硕博连读，预计 2027 年 6 月毕业','School of Computer Science and Engineering · Integrated master’s and PhD program, expected June 2027')],['2018.09 – 2022.06',t('金陵科技学院 · 网络工程','Jinling Institute of Technology · Network Engineering'),t('网络与通信工程学院 · 工学学士','School of Network and Communication Engineering · BEng')]]))
+section(5,rows(projects))
+section(6,t('国家励志奖学金、校级一等奖学金（2 次）、优秀学生共产党员（2 次）、优秀团员（2 次）、优秀学生干部、优秀社团社长。','National Encouragement Scholarship, university first-class scholarship (twice), outstanding student Party member (twice), outstanding Youth League member (twice), outstanding student leader and outstanding club president.'))
+section(7,rows([['2018.09 – 2022.06',t('2018 级网络工程班 · 学习委员','Network Engineering Class of 2018 · Academic representative'),t('传达教学安排，汇总同学的学习问题，协助教师跟进解决。','Coordinated course announcements and worked with instructors on student feedback.')],['2019.09 – 2020.06',t('金陵科技学院乒乓球社团 · 社长','Jinling Institute of Technology Table Tennis Club · President'),t('负责社团日常运营，组织训练与校内交流活动。','Managed club operations, training and campus events.')]])+`<p>${t('个人技能','Skills')} · Python、MATLAB、C++ · ${t('计算机三级网络技术、二级 C 语言','NCRE Level 3 Networking, Level 2 C')} · CET-6 (546) · CET-4 (486)</p>`)

function search(){
 const query=$('input').value.trim().toLowerCase()
 const hits=papers.filter(p=>p.join(' ').toLowerCase().includes(query))
 $('.tools small').textContent=t('共 '+hits.length+' 篇',hits.length+' results')
 $('#results').innerHTML=rows(hits.map(([venue,title,authors,journal])=>[venue,title,authors.replace('Zhang H','<strong>Zhang H</strong>')+', et al.',journal]))
}
$('input').oninput=search
$('#reset').onclick=()=>{$('input').value='';search();$('input').focus()}
search()
$('#language').textContent=t('English','中文')
$('#language').onclick=()=>location.search=en?'':'en'
$('#menu').onclick=()=>$('nav').classList.toggle('open')
$('header').addEventListener('click',e=>{if(e.target.closest('a'))$('nav').classList.remove('open')})
function highlight(){
 const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2
 const target=ids.find(id=>'#'+id===location.hash)
 const current=bottom?(target&&$('#'+target).getBoundingClientRect().top>=75?target:'more'):ids.filter(id=>$('#'+id).getBoundingClientRect().top<=115).pop()||'home'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
}
window.addEventListener('scroll',highlight)
window.addEventListener('hashchange',highlight)
highlight()
function theme(dark){
 document.documentElement.classList.toggle('dark',dark)
 $('#theme').innerHTML=icon(dark?7:6)
 $('#theme').ariaLabel=dark?t('日间模式','Light mode'):t('夜间模式','Dark mode')
}
theme(localStorage.theme==='dark')
$('#theme').onclick=()=>{const dark=!document.documentElement.classList.contains('dark');theme(dark);localStorage.theme=dark?'dark':'light'}
function terrain(){
 const canvas=$('canvas'),ctx=canvas.getContext('2d')
 const w=canvas.width=canvas.clientWidth*2,h=canvas.height=canvas.clientHeight*2
 const g=ctx.createLinearGradient(0,0,w,0)
 g.addColorStop(0,'#4289eb00');g.addColorStop(.6,'#4289eb24');g.addColorStop(1,'#4289eb68')
 ctx.strokeStyle=g;ctx.lineWidth=1.4
 function point(i,j){
 const x=i/64,y=j/34
 const ridge=(a,b,c)=>Math.exp(-((x-a)**2/b+(y-c)**2/.14))
 ctx.lineTo(w*x,h*(.75+.42*y-.49*ridge(.88,.027,.27)-.19*ridge(.52,.027,.48)+.063*Math.sin(11*x+4*y)))
 }
 for(let j=0;j<=34;j++){ctx.beginPath();for(let i=0;i<=64;i++)point(i,j);ctx.stroke()}
 for(let i=0;i<=64;i++){ctx.beginPath();for(let j=0;j<=34;j++)point(i,j);ctx.stroke()}
}
terrain()
window.addEventListener('resize',terrain)

