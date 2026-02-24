import { Carousel, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ArrowRightOutlined, UserOutlined, AppstoreOutlined, FileTextOutlined, BugOutlined, DownOutlined } from '@ant-design/icons';
import './index.less';
 
const Portal = () => {
  const navigate = useNavigate();
 
  const handleModuleClick = (moduleName: string) => {
    navigate('/login');
  };
 
  const moduleItems = [
    {
      title: 'AI研发知识问答',
      description: '基于研发知识库的专业问答',
      icon: <FileTextOutlined />,
      color: '#1890ff',
    },
    {
      title: 'AI智能问答',
      description: '基于大模型的通用对话',
      icon: <UserOutlined />,
      color: '#52c41a',
    },
    {
      title: 'AI代码生成',
      description: '智能辅助代码生成与优化',
      icon: <AppstoreOutlined />,
      color: '#722ed1',
    },
    {
      title: 'AI测试用例生成',
      description: '自动化测试用例智能生成',
      icon: <BugOutlined />,
      color: '#fa541c',
    },
  ];
 
  const departmentLinks = [
    { name: '智慧农业研究院', description: '农业智能技术研究' },
    { name: '算法研发部', description: 'AI算法研发与创新' },
    { name: '软件开发部', description: '智能软件系统开发' },
    { name: '测试部', description: '产品质量保障' },
    { name: '产品部', description: '产品规划与设计' },
    { name: '运维部', description: '系统运维与保障' },
  ];
 
  const scrollToContent = () => {
    document.querySelector('.portal-modules')?.scrollIntoView({ behavior: 'smooth' });
  };
 
  const currentYear = new Date().getFullYear();
 
  return (
    <div className='portal-container'>
      {/* 顶部固定导航栏 */}
      <div className='portal-navbar'>
        <div className='navbar-content'>
          <div className='navbar-brand'>
            <h2>潍柴雷沃智慧农业</h2>
          </div>
          <nav className='navbar-nav'>
            <a href='#' className='nav-item'>首页</a>
            <a href='#' className='nav-item'>产品中心</a>
            <a href='#' className='nav-item'>解决方案</a>
            <a href='#' className='nav-item'>技术支持</a>
          </nav>
          <div className='navbar-actions'>
            <Button type='primary' onClick={() => navigate('/login')}>
              登录
            </Button>
          </div>
        </div>
      </div>
 
      {/* 顶部轮播图 */}
      <div className='portal-carousel'>
        <Carousel autoplay dots={true} autoplaySpeed={6000} pauseOnHover={false} effect="fade">
          <div className='carousel-item carousel-slide-1'>
            <div className='carousel-content'>
              <h1>智慧农业 AI 引擎</h1>
              <p>赋能农业科技创新，驱动产业数字化转型</p>
              <Button type='primary' size='large' icon={<ArrowRightOutlined />}>
                了解更多
              </Button>
            </div>
          </div>
          <div className='carousel-item carousel-slide-2'>
            <div className='carousel-content'>
              <h1>智慧农业 AI 引擎</h1>
              <p>赋能农业科技创新，驱动产业数字化转型</p>
              <Button type='primary' size='large' icon={<ArrowRightOutlined />}>
                了解更多
              </Button>
            </div>
          </div>
          <div className='carousel-item carousel-slide-3'>
            <div className='carousel-content'>
              <h1>智慧农业 AI 引擎</h1>
              <p>赋能农业科技创新，驱动产业数字化转型</p>
              <Button type='primary' size='large' icon={<ArrowRightOutlined />}>
                了解更多
              </Button>
            </div>
          </div>
          <div className='carousel-item carousel-slide-4'>
            <div className='carousel-content'>
              <h1>智慧农业 AI 引擎</h1>
              <p>赋能农业科技创新，驱动产业数字化转型</p>
              <Button type='primary' size='large' icon={<ArrowRightOutlined />}>
                了解更多
              </Button>
            </div>
          </div>
        </Carousel>
        
        {/* 下滑按钮 */}
        <div className='scroll-down' onClick={scrollToContent}>
          <DownOutlined />
          <span>向下滑动</span>
        </div>
      </div>
 
      {/* 四个功能模块 */}
      <div className='portal-modules'>
        <div className='section-header'>
          <h2>智能服务模块</h2>
          <p>为您提供的全方位AI智能服务</p>
        </div>
        <div className='modules-grid'>
          {moduleItems.map((item, index) => (
            <div
              key={index}
              className='module-card'
              onClick={() => handleModuleClick(item.title)}
              style={{ borderColor: item.color }}
            >
              <div className='module-icon' style={{ color: item.color }}>
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Button type='link' style={{ color: item.color }}>
                立即体验 <ArrowRightOutlined />
              </Button>
            </div>
          ))}
        </div>
      </div>
 
      {/* 底部部门链接 */}
      <div className='portal-departments'>
        <div className='section-header'>
          <h2>部门知识库</h2>
          <p>智慧院各部门内部文件与知识库</p>
        </div>
        <div className='departments-grid'>
          {departmentLinks.map((dept, index) => (
            <div key={index} className='department-card'>
              <h3>{dept.name}</h3>
              <p>{dept.description}</p>
              <Button type='link'>进入知识库 →</Button>
            </div>
          ))}
        </div>
      </div>
 
      {/* 页脚 */}
      <div className='portal-footer'>
        <div className='footer-content'>
          <p>{currentYear} © Copyright 潍柴雷沃智慧农业科技股份有限公司 版权所有 [京ICP备12040986号]</p>
          <p>鲁公网安备 37070402000076号</p>
          <p className='footer-links'>
            <a href='#'>法律声明</a> | <a href='#'>网站地图</a>
          </p>
          <p className='footer-links'>
            友情链接 <ArrowRightOutlined /> <a href='https://www.lovol.com/' target='_blank' rel='noopener noreferrer'>潍柴雷沃智慧农业科技股份有限公司</a>
          </p>
        </div>
      </div>
    </div>
  );
};
 
export default Portal;
