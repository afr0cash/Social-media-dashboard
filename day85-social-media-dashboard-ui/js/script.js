// Social Media Dashboard UI

class SocialMediaDashboard {
  constructor() {
    this.init();
  }

  init() {
    this.renderStats();
    this.renderPlatforms();
    this.renderEngagementChart();
    this.renderActivity();
    this.renderPosts();
  }

  renderStats() {
    const stats = [
      {
        label: "Total Followers",
        value: "124.5K",
        change: "+12.5%",
        isPositive: true,
        icon: "👥",
        iconBg: "var(--accent-blue)",
      },
      {
        label: "Total Engagement",
        value: "8.2K",
        change: "+8.1%",
        isPositive: true,
        icon: "❤️",
        iconBg: "var(--accent-pink)",
      },
      {
        label: "Total Reach",
        value: "45.3K",
        change: "+15.3%",
        isPositive: true,
        icon: "📊",
        iconBg: "var(--accent-green)",
      },
      {
        label: "Total Impressions",
        value: "234.7K",
        change: "+5.2%",
        isPositive: true,
        icon: "👁️",
        iconBg: "var(--accent-purple)",
      },
    ];

    const container = document.getElementById("stats-grid");
    container.innerHTML = stats
      .map(
        (stat) => `
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">${stat.label}</span>
          <div class="stat-icon" style="background: ${stat.iconBg}">
            ${stat.icon}
          </div>
        </div>
        <div class="stat-value">${stat.value}</div>
        <div class="stat-change ${stat.isPositive ? "positive" : "negative"}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
          ${stat.change}
        </div>
      </div>
    `
      )
      .join("");
  }

  renderPlatforms() {
    const platforms = [
      {
        name: "Facebook",
        icon: "f",
        iconBg: "var(--accent-facebook)",
        followers: "45.2K",
        engagement: "3.2K",
        reach: "12.5K",
        growth: "+8.5%",
        isPositive: true,
      },
      {
        name: "Twitter",
        icon: "𝕏",
        iconBg: "var(--accent-twitter)",
        followers: "28.7K",
        engagement: "2.1K",
        reach: "8.3K",
        growth: "+12.3%",
        isPositive: true,
      },
      {
        name: "Instagram",
        icon: "📷",
        iconBg: "var(--accent-instagram)",
        followers: "32.4K",
        engagement: "4.5K",
        reach: "15.2K",
        growth: "+15.7%",
        isPositive: true,
      },
      {
        name: "LinkedIn",
        icon: "in",
        iconBg: "var(--accent-linkedin)",
        followers: "18.2K",
        engagement: "1.8K",
        reach: "9.1K",
        growth: "+6.2%",
        isPositive: true,
      },
    ];

    const container = document.getElementById("platforms-grid");
    container.innerHTML = platforms
      .map(
        (platform) => `
      <div class="platform-card">
        <div class="platform-header">
          <div class="platform-info">
            <div class="platform-icon" style="background: ${platform.iconBg}">
              ${platform.icon}
            </div>
            <div class="platform-name">${platform.name}</div>
          </div>
          <div class="platform-growth ${platform.isPositive ? "positive" : "negative"}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
            ${platform.growth}
          </div>
        </div>
        <div class="platform-metrics">
          <div class="platform-metric">
            <div class="metric-value">${platform.followers}</div>
            <div class="metric-label">Followers</div>
          </div>
          <div class="platform-metric">
            <div class="metric-value">${platform.engagement}</div>
            <div class="metric-label">Engagement</div>
          </div>
          <div class="platform-metric">
            <div class="metric-value">${platform.reach}</div>
            <div class="metric-label">Reach</div>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  renderEngagementChart() {
    const data = [
      { day: "Mon", likes: 65, comments: 45, shares: 30 },
      { day: "Tue", likes: 78, comments: 52, shares: 35 },
      { day: "Wed", likes: 82, comments: 58, shares: 42 },
      { day: "Thu", likes: 70, comments: 48, shares: 38 },
      { day: "Fri", likes: 90, comments: 65, shares: 50 },
      { day: "Sat", likes: 95, comments: 72, shares: 55 },
      { day: "Sun", likes: 88, comments: 60, shares: 48 },
    ];

    const maxValue = Math.max(
      ...data.map((d) => d.likes + d.comments + d.shares)
    );

    const container = document.getElementById("engagement-chart");
    container.innerHTML = data
      .map((item) => {
        const likesHeight = (item.likes / maxValue) * 100;
        const commentsHeight = (item.comments / maxValue) * 100;
        const sharesHeight = (item.shares / maxValue) * 100;

        return `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1;">
          <div style="display: flex; align-items: flex-end; gap: 2px; height: 200px; width: 100%;">
            <div class="chart-bar" style="height: ${likesHeight}%; background: var(--accent-blue);" title="Likes: ${item.likes}"></div>
            <div class="chart-bar" style="height: ${commentsHeight}%; background: var(--accent-green);" title="Comments: ${item.comments}"></div>
            <div class="chart-bar" style="height: ${sharesHeight}%; background: var(--accent-purple);" title="Shares: ${item.shares}"></div>
          </div>
          <div class="chart-bar-label">${item.day}</div>
        </div>
      `;
      })
      .join("");
  }

  renderActivity() {
    const activities = [
      {
        icon: "❤️",
        iconBg: "var(--accent-pink)",
        text: "New post on Instagram reached 10K likes",
        time: "2 minutes ago",
      },
      {
        icon: "📝",
        iconBg: "var(--accent-blue)",
        text: "Scheduled post published on Facebook",
        time: "15 minutes ago",
      },
      {
        icon: "👥",
        iconBg: "var(--accent-green)",
        text: "Gained 250 new followers on Twitter",
        time: "1 hour ago",
      },
      {
        icon: "💬",
        iconBg: "var(--accent-purple)",
        text: "New comment on LinkedIn post",
        time: "2 hours ago",
      },
      {
        icon: "📊",
        iconBg: "var(--accent-orange)",
        text: "Weekly analytics report generated",
        time: "3 hours ago",
      },
    ];

    const container = document.getElementById("activity-list");
    container.innerHTML = activities
      .map(
        (activity) => `
      <div class="activity-item">
        <div class="activity-icon" style="background: ${activity.iconBg}">
          ${activity.icon}
        </div>
        <div class="activity-content">
          <div class="activity-text">${activity.text}</div>
          <div class="activity-time">${activity.time}</div>
        </div>
      </div>
    `
      )
      .join("");
  }

  renderPosts() {
    const posts = [
      {
        platform: "Instagram",
        platformIcon: "📷",
        platformBg: "var(--accent-instagram)",
        title: "Sunset at the Beach",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop",
        likes: 12450,
        comments: 342,
        shares: 89,
      },
      {
        platform: "Facebook",
        platformIcon: "f",
        platformBg: "var(--accent-facebook)",
        title: "Product Launch Announcement",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
        likes: 8920,
        comments: 156,
        shares: 234,
      },
      {
        platform: "Twitter",
        platformIcon: "𝕏",
        platformBg: "var(--accent-twitter)",
        title: "Tech Conference Highlights",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
        likes: 3456,
        comments: 89,
        shares: 123,
      },
      {
        platform: "LinkedIn",
        platformIcon: "in",
        platformBg: "var(--accent-linkedin)",
        title: "Industry Insights Article",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
        likes: 5678,
        comments: 234,
        shares: 45,
      },
      {
        platform: "Instagram",
        platformIcon: "📷",
        platformBg: "var(--accent-instagram)",
        title: "Behind the Scenes",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop",
        likes: 9876,
        comments: 456,
        shares: 178,
      },
      {
        platform: "Facebook",
        platformIcon: "f",
        platformBg: "var(--accent-facebook)",
        title: "Customer Success Story",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
        likes: 11234,
        comments: 267,
        shares: 156,
      },
    ];

    const container = document.getElementById("posts-grid");
    container.innerHTML = posts
      .map(
        (post) => `
      <div class="post-card">
        <img src="${post.image}" alt="${post.title}" class="post-image" onerror="this.style.background='var(--bg-tertiary)'; this.style.display='flex'; this.style.alignItems='center'; this.style.justifyContent='center'; this.innerHTML='📷';" />
        <div class="post-content">
          <div class="post-header">
            <div class="post-platform" style="background: ${post.platformBg}">
              ${post.platformIcon}
            </div>
            <div class="post-title">${post.title}</div>
          </div>
          <div class="post-stats">
            <div class="post-stat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              ${this.formatNumber(post.likes)}
            </div>
            <div class="post-stat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              ${this.formatNumber(post.comments)}
            </div>
            <div class="post-stat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="17 1 21 5 17 9"></polyline>
                <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                <polyline points="7 23 3 19 7 15"></polyline>
                <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
              </svg>
              ${this.formatNumber(post.shares)}
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  formatNumber(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  }
}

// Initialize the dashboard
const dashboard = new SocialMediaDashboard();

