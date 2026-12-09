import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { watchJobs } from './firebaseData';

const colors = {
  primary: '#0F2547',
  white: '#FFFFFF',
  primaryContainer: '#D7E2FF',
  secondary: '#1D4ED8',
  secondaryContainer: '#DBEAFE',
  tertiaryContainer: '#E0F2FE',
  background: '#F7F9FB',
  low: '#F1F5F9',
  text: '#0F2547',
  muted: '#475569',
  outline: '#64748B',
  border: '#CBD5E1',
  success: '#15803D',
  successContainer: '#DCFCE7',
  successText: '#14532D',
  warningContainer: '#FEF3C7',
  warningText: '#78350F',
};

const jobs = [
  {
    id: 'frontend-intern',
    title: 'Frontend Engineering Intern',
    company: 'Northstar Cloud',
    location: 'Remote (US)',
    workMode: 'Remote',
    category: 'Software Eng',
    pay: '$34/hr',
    stipend: '$34/hr',
    duration: '12 weeks',
    durationWeeks: 12,
    certificate: true,
    kind: 'Internship',
    tags: ['React', 'TypeScript'],
    match: '94%',
    posted: '2 days ago',
    summary: 'Build accessible React and TypeScript dashboard interfaces alongside senior product engineers.',
    requirements: ['Pursuing a B.S. or M.S. in Computer Science or a related field.', 'Hands-on experience with React, TypeScript, and modern CSS.', 'Understanding of semantic HTML, keyboard navigation, and API integration.'],
    preferredSkills: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vitest / Playwright'],
  },
  {
    id: 'backend-engineer',
    title: 'Junior Backend Engineer',
    company: 'MetricFlow',
    location: 'Seattle, WA',
    workMode: 'On-site',
    category: 'Software Eng',
    pay: '$96,000/yr',
    kind: 'Full-Time',
    tags: ['Python', 'PostgreSQL', 'Go'],
    match: '89%',
    posted: '1 day ago',
    summary: 'Design reliable data services and APIs used by analytics teams across MetricFlow.',
    requirements: ['Experience building APIs with Python or Go.', 'Familiarity with relational databases and SQL.', 'Comfort reviewing code and collaborating across teams.'],
    preferredSkills: ['Python', 'PostgreSQL', 'Go', 'REST APIs'],
  },
  {
    id: 'product-designer',
    title: 'Associate Product Designer',
    company: 'Vellum Systems',
    location: 'Austin, TX · Hybrid',
    workMode: 'Hybrid',
    category: 'Product Design',
    pay: '$88,000/yr',
    kind: 'Full-Time',
    tags: ['Figma', 'Design Systems'],
    match: '88%',
    posted: '4 days ago',
    summary: 'Create clear workflows and maintain the design system for Vellum’s collaboration products.',
    requirements: ['A portfolio showing product design work.', 'Experience with Figma and prototyping.', 'Strong written and visual communication.'],
    preferredSkills: ['Figma', 'Design Systems', 'Prototyping'],
  },
  {
    id: 'data-analyst-intern',
    title: 'Data Analyst Intern',
    company: 'ClearBridge FinTech',
    location: 'New York, NY',
    workMode: 'On-site',
    category: 'Data & AI',
    pay: '$31/hr',
    stipend: '$31/hr',
    duration: '10 weeks',
    durationWeeks: 10,
    certificate: true,
    kind: 'Internship',
    tags: ['SQL', 'Python'],
    match: '91%',
    posted: '1 day ago',
    summary: 'Analyze product and financial data and share useful findings with the research team.',
    requirements: ['Coursework in statistics, data science, or a related field.', 'Working knowledge of SQL and Python.', 'Clear communication of analytical results.'],
    preferredSkills: ['SQL', 'Python', 'Statistics', 'Data visualization'],
  },
  {
    id: 'ux-design-intern',
    title: 'UX Design Intern',
    company: 'BrightPath Studio',
    location: 'Remote (US)',
    workMode: 'Remote',
    category: 'Product Design',
    pay: 'Unpaid',
    stipend: 'Unpaid',
    duration: '8 weeks',
    durationWeeks: 8,
    certificate: true,
    kind: 'Internship',
    tags: ['Figma', 'User Research'],
    match: '86%',
    posted: '3 days ago',
    summary: 'Support user research and prototype improvements for a nonprofit learning platform.',
    requirements: ['Interest in UX or interaction design.', 'Basic Figma skills and willingness to learn.', 'Availability for weekly mentor feedback.'],
    preferredSkills: ['Figma', 'User Research', 'Prototyping'],
  },
  {
    id: 'finance-ops-intern',
    title: 'Finance Operations Intern',
    company: 'Apex Growth Partners',
    location: 'Austin, TX · Hybrid',
    workMode: 'Hybrid',
    category: 'Finance & Ops',
    pay: '$22/hr',
    stipend: '$22/hr',
    duration: '16 weeks',
    durationWeeks: 16,
    certificate: false,
    kind: 'Internship',
    tags: ['Excel', 'Forecasting'],
    match: '83%',
    posted: '5 days ago',
    summary: 'Help the finance team prepare forecasts and improve recurring reporting workflows.',
    requirements: ['Currently enrolled in finance, business, or economics.', 'Comfort with spreadsheets and basic financial analysis.', 'Attention to detail and reliable communication.'],
    preferredSkills: ['Excel', 'Forecasting', 'Financial analysis'],
  },
];

function Label({ children, style }) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

function Copy({ children, style }) {
  return <Text style={[styles.copy, style]}>{children}</Text>;
}

function Title({ children, level = 2, style }) {
  const titleStyle = level === 1 ? styles.title1 : level === 3 ? styles.title3 : styles.title2;
  return <Text style={[titleStyle, style]}>{children}</Text>;
}

function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

function Action({ title, onPress, variant = 'primary', style }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        variant === 'outline' ? styles.actionOutline : variant === 'soft' ? styles.actionSoft : styles.actionPrimary,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.actionText, variant !== 'primary' && styles.actionTextDark]}>{title}</Text>
    </Pressable>
  );
}

function Tag({ children, tone = 'blue' }) {
  const toneStyle = tone === 'success'
    ? styles.tagSuccess
    : tone === 'warning'
      ? styles.tagWarning
      : tone === 'sky'
        ? styles.tagSky
        : styles.tagBlue;
  return <Text style={[styles.tag, toneStyle]}>{children}</Text>;
}

function PageHeading({ title, subtitle, action, onAction }) {
  return (
    <View style={styles.pageHeading}>
      <View style={styles.flex}>
        <Title level={1}>{title}</Title>
        {subtitle ? <Copy style={styles.muted}>{subtitle}</Copy> : null}
      </View>
      {action ? <Pressable onPress={onAction}><Text style={styles.link}>{action}</Text></Pressable> : null}
    </View>
  );
}

function Field({ label, value, onChangeText, placeholder, multiline = false, keyboardType, editable = true }) {
  return (
    <View style={styles.field}>
      <Label>{label}</Label>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
        keyboardType={keyboardType}
        editable={editable}
        multiline={multiline}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.outline}
        style={[styles.input, multiline && styles.multiline]}
        textAlignVertical={multiline ? 'top' : 'center'}
        value={value}
      />
    </View>
  );
}

function JobCard({ job, onDetails, onApply, isSaved, onToggleSave }) {
  return (
    <Card style={styles.jobCard}>
      <View style={styles.jobHeading}>
        <Pressable accessibilityRole="button" onPress={onDetails} style={styles.companyLogo}>
          <Text style={styles.companyLogoText}>{job.company.slice(0, 1)}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onDetails} style={styles.flex}>
          <Title level={3}>{job.title}</Title>
          <Copy style={styles.muted}>{job.company} · {job.location}</Copy>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={isSaved ? 'Remove saved job' : 'Save job'} onPress={onToggleSave} hitSlop={8}>
          <Text style={styles.bookmark}>{isSaved ? '★' : '☆'}</Text>
        </Pressable>
      </View>
      <View style={styles.wrapRow}>
        <Tag tone={job.kind === 'Internship' ? 'sky' : 'blue'}>{job.kind}</Tag>
        <Tag>{job.match} Match</Tag>
        {job.tags.map((tag) => <Tag key={tag} tone="neutral">{tag}</Tag>)}
      </View>
      {job.kind === 'Internship' ? <InternshipFacts job={job} /> : null}
      <View style={styles.jobMeta}>
        <Text style={styles.mono}>{job.pay}</Text>
        <Copy style={styles.muted}>{job.posted}</Copy>
      </View>
      <View style={styles.actionRow}>
        <Action title="Details" variant="outline" onPress={onDetails} style={styles.flex} />
        <Action title="Apply now" onPress={onApply} style={styles.flex} />
      </View>
    </Card>
  );
}

function InternshipFacts({ job }) {
  return (
    <View style={styles.internshipFacts}>
      <View style={styles.fact}>
        <Label style={styles.muted}>Stipend</Label>
        <Text style={styles.factValue}>{job.stipend}</Text>
      </View>
      <View style={styles.fact}>
        <Label style={styles.muted}>Duration</Label>
        <Text style={styles.factValue}>{job.duration}</Text>
      </View>
      <View style={styles.fact}>
        <Label style={styles.muted}>Certificate</Label>
        <Text style={styles.factValue}>{job.certificate ? 'Provided' : 'Not provided'}</Text>
      </View>
    </View>
  );
}

function AppHeader({ navigate, authUser }) {
  return (
    <View style={styles.header}>
      <Pressable accessibilityRole="button" onPress={() => navigate('Home')} style={styles.brand}>
        <View style={styles.brandMark}><Text style={styles.brandMarkText}>✣</Text></View>
        <Text style={styles.brandName}>CareerNest</Text>
      </Pressable>
      <View style={styles.headerTools}>
        <Pressable accessibilityRole="button" accessibilityLabel="Notifications" onPress={() => navigate('Notifications')} style={styles.headerIcon}>
          <Text style={styles.headerIconText}>♧</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Messages" onPress={() => navigate('Chat')} style={styles.headerIcon}>
          <Text style={styles.headerIconText}>✉</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={authUser ? 'Profile' : 'Sign in'}
          onPress={() => navigate(authUser ? 'Profile' : 'login')}
          style={styles.signInButton}
        >
          <Text style={styles.signInText}>{authUser ? 'Profile' : 'Sign in'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

function BottomNav({ screen, navigate }) {
  const items = [
    { screen: 'Home', label: 'Home', glyph: '⌂' },
    { screen: 'Job Search', label: 'Search', glyph: '⌕', params: { type: 'Jobs' } },
    { screen: 'Dashboard', label: 'Dashboard', glyph: '▦' },
    { screen: 'Saved Jobs', label: 'Saved', glyph: '☆' },
    { screen: 'Profile', label: 'Profile', glyph: '◉' },
  ];
  return (
    <View style={styles.bottomNav}>
      {items.map((item) => {
        const active = screen === item.screen
          || (['Job Detail', 'Apply'].includes(screen) && item.screen === 'Home')
          || (['Applications', 'Application Detail'].includes(screen) && item.screen === 'Dashboard')
          || (screen === 'Settings' && item.screen === 'Profile');
        return (
          <Pressable key={item.screen} accessibilityRole="button" onPress={() => navigate(item.screen, item.params)} style={styles.navItem}>
            <Text style={[styles.navGlyph, active && styles.navActive]}>{item.glyph}</Text>
            <Text style={[styles.navLabel, active && styles.navActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function ListingTabs({ active, onSelect }) {
  return (
    <View style={styles.listingTabs}>
      {['Jobs', 'Internships'].map((tab) => (
        <Pressable
          key={tab}
          accessibilityRole="tab"
          accessibilityState={{ selected: active === tab }}
          onPress={() => onSelect(tab)}
          style={[styles.listingTab, active === tab && styles.listingTabActive]}
        >
          <Text style={[styles.listingTabText, active === tab && styles.listingTabTextActive]}>{tab}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function FilterGroup({ label, options, value, onChange }) {
  return (
    <View style={styles.filterGroup}>
      <Label>{label}</Label>
      <View style={styles.wrapRow}>
        {options.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: value === option }}
            onPress={() => onChange(option)}
            style={[styles.filterChip, value === option && styles.filterChipActive]}
          >
            <Text style={[styles.filterChipText, value === option && styles.filterChipTextActive]}>{option}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function HomeScreen({ navigate, savedJobs, toggleSaved, jobsList, authUser }) {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const categories = [
    ['Software Eng', '842 open roles', '⌘'],
    ['Product Design', '315 open roles', '◇'],
    ['Data & AI', '490 open roles', '⌁'],
    ['Finance & Ops', '274 open roles', '$'],
  ];
  const featuredJobs = jobsList.filter((job) => job.kind !== 'Internship').slice(0, 2);
  const featuredInternships = jobsList.filter((job) => job.kind === 'Internship').slice(0, 2);
  return (
    <View style={styles.page}>
      <ListingTabs active="Jobs" onSelect={(type) => navigate('Job Search', { type })} />
      <View style={styles.hero}>
        <Tag>Verified early-career & internship network</Tag>
        <Title level={1} style={styles.heroTitle}>Launch your career with roles built for graduates.</Title>
        <Copy style={styles.heroCopy}>Discover paid internships, new-grad fellowships, and entry-level roles from vetted teams.</Copy>
        <Field label="Job title, skill, or company" value={query} onChangeText={setQuery} placeholder="Search opportunities" />
        <Field label="Location" value={location} onChangeText={setLocation} placeholder="City, state, or Remote" />
        <View style={styles.actionRow}>
          <Action title="Search jobs" onPress={() => navigate('Job Search', { type: 'Jobs', query, location })} style={styles.flex} />
          <Action title="Filter internships" variant="outline" onPress={() => navigate('Job Search', { type: 'Internships' })} style={styles.flex} />
        </View>
        <View style={styles.statsRow}>
          <Metric value="2,480+" label="Open internships" />
          <Metric value="640" label="Hiring partners" />
          <Metric value="4.2 days" label="Avg. response" />
        </View>
      </View>
      <View style={styles.section}>
        <PageHeading title="Explore by category" action="View all" onAction={() => navigate('Job Search', { type: 'Jobs' })} />
        <Copy style={styles.muted}>Curated tracks tailored to your degree and portfolio.</Copy>
        {categories.map(([name, count, glyph]) => (
          <Pressable
            key={name}
            onPress={() => navigate('Job Search', {
              type: jobsList.some((job) => job.category === name && job.kind !== 'Internship') ? 'Jobs' : 'Internships',
              category: name,
            })}
            style={styles.category}
          >
            <View style={styles.categoryIcon}><Text style={styles.categoryGlyph}>{glyph}</Text></View>
            <View style={styles.flex}><Title level={3}>{name}</Title><Copy style={styles.muted}>{count}</Copy></View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.section}>
        <PageHeading title="Featured jobs" action="See all" onAction={() => navigate('Job Search', { type: 'Jobs' })} />
        {featuredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={savedJobs.includes(job.id)}
            onToggleSave={() => toggleSaved(job.id)}
            onDetails={() => navigate('Job Detail', job)}
            onApply={() => navigate('Apply', job)}
          />
        ))}
      </View>
      <View style={styles.section}>
        <PageHeading title="Featured Internships" action="See all" onAction={() => navigate('Job Search', { type: 'Internships' })} />
        {featuredInternships.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={savedJobs.includes(job.id)}
            onToggleSave={() => toggleSaved(job.id)}
            onDetails={() => navigate('Job Detail', job)}
            onApply={() => navigate('Apply', job)}
          />
        ))}
      </View>
      <Card style={styles.homeCta}>
        <Title level={2} style={styles.whiteText}>Ready to take the next step?</Title>
        <Copy style={styles.lightText}>{authUser ? 'Track applications and manage your saved roles.' : 'Sign in to track applications and save roles.'}</Copy>
        <Action title={authUser ? 'Open dashboard' : 'Sign in to CareerNest'} onPress={() => navigate(authUser ? 'Dashboard' : 'login')} />
      </Card>
    </View>
  );
}

function Metric({ value, label }) {
  return <View style={styles.metric}><Text style={styles.metricValue}>{value}</Text><Copy style={styles.muted}>{label}</Copy></View>;
}

function JobSearchScreen({ navigate, savedJobs, toggleSaved, initialFilters, jobsList }) {
  const [tab, setTab] = useState(initialFilters.type === 'Internships' ? 'Internships' : 'Jobs');
  const [query, setQuery] = useState(initialFilters.query || '');
  const [location, setLocation] = useState(initialFilters.location || '');
  const [category, setCategory] = useState(initialFilters.category || 'All categories');
  const [payFilter, setPayFilter] = useState('Any');
  const [workMode, setWorkMode] = useState('Any');
  const [duration, setDuration] = useState('Any');
  const categories = ['All categories', ...new Set(jobsList.map((job) => job.category))];
  const searchText = query.trim().toLowerCase();
  const locationText = location.trim().toLowerCase();
  const filteredJobs = jobsList.filter((job) => {
    if (tab === 'Internships' ? job.kind !== 'Internship' : job.kind === 'Internship') return false;
    if (category !== 'All categories' && job.category !== category) return false;
    if (searchText && ![job.title, job.company, job.category, ...job.tags].join(' ').toLowerCase().includes(searchText)) return false;
    if (locationText && !job.location.toLowerCase().includes(locationText)) return false;
    if (tab === 'Internships') {
      if (payFilter === 'Paid' && job.stipend === 'Unpaid') return false;
      if (payFilter === 'Unpaid' && job.stipend !== 'Unpaid') return false;
      if (workMode !== 'Any' && job.workMode !== workMode) return false;
      if (duration === 'Up to 8 weeks' && job.durationWeeks > 8) return false;
      if (duration === '9–12 weeks' && (job.durationWeeks < 9 || job.durationWeeks > 12)) return false;
      if (duration === '13+ weeks' && job.durationWeeks < 13) return false;
    }
    return true;
  });
  return (
    <View style={styles.page}>
      <PageHeading title="Find your next role" subtitle="Explore opportunities matched to your goals." />
      <ListingTabs active={tab} onSelect={setTab} />
      <Card style={styles.searchFilters}>
        <Field label="Job title, skill, or company" value={query} onChangeText={setQuery} placeholder="Search opportunities" />
        <Field label="Location" value={location} onChangeText={setLocation} placeholder="City, state, or Remote" />
        <FilterGroup label="Category" options={categories} value={category} onChange={setCategory} />
        {tab === 'Internships' ? (
          <>
            <FilterGroup label="Compensation" options={['Any', 'Paid', 'Unpaid']} value={payFilter} onChange={setPayFilter} />
            <FilterGroup label="Work location" options={['Any', 'Remote', 'On-site', 'Hybrid']} value={workMode} onChange={setWorkMode} />
            <FilterGroup label="Duration" options={['Any', 'Up to 8 weeks', '9–12 weeks', '13+ weeks']} value={duration} onChange={setDuration} />
          </>
        ) : null}
      </Card>
      <Copy style={styles.muted}>{filteredJobs.length} {tab === 'Internships' ? 'internships' : 'jobs'} found</Copy>
      {filteredJobs.length ? filteredJobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isSaved={savedJobs.includes(job.id)}
          onToggleSave={() => toggleSaved(job.id)}
          onDetails={() => navigate('Job Detail', job)}
          onApply={() => navigate('Apply', job)}
        />
      )) : (
        <Card style={styles.emptyState}>
          <Title level={2}>No matching {tab.toLowerCase()} found</Title>
          <Copy style={styles.muted}>Try changing your search or clearing one of the filters.</Copy>
          <Action title="Clear filters" variant="outline" onPress={() => {
            setQuery('');
            setLocation('');
            setCategory('All categories');
            setPayFilter('Any');
            setWorkMode('Any');
            setDuration('Any');
          }} />
        </Card>
      )}
    </View>
  );
}

function DashboardScreen({ navigate, savedJobs, toggleSaved, applications, jobsList }) {
  const recommendedJobs = jobsList.filter((job) => job.kind !== 'Internship').slice(0, 2);
  const metrics = [
    ['Applications Sent', String(applications.length), 'View application history', 'all'],
    ['Interviews', String(applications.filter((application) => application.status === 'Accepted').length), 'View interview updates', 'interviews'],
    ['Saved Roles', String(savedJobs.length), 'View saved roles', 'saved'],
  ];
  return (
    <View style={styles.page}>
      <PageHeading title="Student Dashboard" subtitle="Your job search progress, in one place." action="Notifications" onAction={() => navigate('Notifications')} />
      <View style={styles.wrapRow}>
        {metrics.map(([label, value, note, target]) => (
          <Pressable
            key={label}
            accessibilityRole="button"
            onPress={() => target === 'saved' ? navigate('Saved Jobs') : navigate('Applications', { filter: target })}
            style={styles.statCardPressable}
          >
            <Card style={styles.statCard}>
              <Label style={styles.muted}>{label}</Label><Text style={styles.statValue}>{value}</Text><Copy style={styles.muted}>{note}</Copy>
            </Card>
          </Pressable>
        ))}
      </View>
      <Pressable onPress={() => navigate('Profile')} style={styles.strengthCard}>
        <View style={styles.between}><Text style={styles.strengthLabel}>Profile Strength</Text><Text style={styles.monoLight}>85%</Text></View>
        <View style={styles.progress}><View style={styles.progressFill} /></View>
        <Text style={styles.strengthLabel}>Add GitHub link to improve your profile →</Text>
      </Pressable>
      <View style={styles.section}>
        <PageHeading title="Recommended for your skills" action="See all matches" onAction={() => navigate('Job Search', { type: 'Jobs' })} />
        {recommendedJobs.map((job) => (
          <JobCard key={job.id} job={job} isSaved={savedJobs.includes(job.id)} onToggleSave={() => toggleSaved(job.id)} onDetails={() => navigate('Job Detail', job)} onApply={() => navigate('Apply', job)} />
        ))}
      </View>
      <View style={styles.section}>
        <PageHeading title="Recent applications" action="Track all" onAction={() => navigate('Applications', { filter: 'all' })} />
        {applications.slice(0, 3).map((item) => (
          <ApplicationItem key={item.id} item={item} onPress={() => navigate('Application Detail', item)} />
        ))}
      </View>
      <View style={styles.section}>
        <PageHeading title="Saved jobs" action="See saved" onAction={() => navigate('Saved Jobs')} />
        {savedJobs.length
          ? jobsList.filter((job) => savedJobs.includes(job.id)).slice(0, 2).map((job) => (
            <Pressable key={job.id} onPress={() => navigate('Job Detail', job)} style={styles.savedItem}>
              <View style={styles.flex}><Title level={3}>{job.title}</Title><Copy style={styles.muted}>{job.company} · {job.location}</Copy></View>
              <Text style={styles.bookmark}>★</Text>
            </Pressable>
          ))
          : <Copy style={styles.muted}>Save roles you like to keep them close at hand.</Copy>}
      </View>
    </View>
  );
}

function JobDetailScreen({ job, navigate, savedJobs, toggleSaved }) {
  const saved = savedJobs.includes(job.id);
  const shareJob = async () => {
    try {
      await Share.share({
        title: job.title,
        message: `${job.title} at ${job.company} — ${job.location}. ${job.kind === 'Internship' ? `${job.stipend}, ${job.duration}.` : job.pay}`,
      });
    } catch (error) {
      Alert.alert('Unable to share role', error.message || 'Please try sharing this role again.');
    }
  };
  return (
    <View style={styles.page}>
      <Pressable onPress={() => navigate('Job Search', { type: job.kind === 'Internship' ? 'Internships' : 'Jobs', category: job.category })}>
        <Text style={styles.link}>‹  Back to {job.kind === 'Internship' ? 'internships' : 'jobs'}</Text>
      </Pressable>
      <Card>
        <View style={styles.jobHeading}>
          <View style={styles.companyLogoLarge}><Text style={styles.companyLogoText}>{job.company.slice(0, 1)}</Text></View>
          <View style={styles.flex}><Title level={1}>{job.title}</Title><Copy style={styles.muted}>{job.company} · {job.location} · Posted {job.posted}</Copy></View>
        </View>
        <View style={styles.wrapRow}>
          <Tag tone={job.kind === 'Internship' ? 'sky' : 'blue'}>{job.kind}</Tag>
          <Tag>{job.match} match</Tag>
          <Tag tone="neutral">{job.category}</Tag>
        </View>
        {job.kind === 'Internship' ? <InternshipFacts job={job} /> : null}
        <View style={styles.actionRow}>
          <Action title={saved ? 'Saved role' : 'Save role'} variant="outline" style={styles.flex} onPress={() => toggleSaved(job.id)} />
          <Action title="Apply now" style={styles.flex} onPress={() => navigate('Apply', job)} />
          <Action title="Share" variant="outline" style={styles.flex} onPress={shareJob} />
        </View>
      </Card>
      <Card style={styles.contentCard}>
        <Title level={2}>About the role</Title>
        <Copy style={styles.longCopy}>{job.summary}</Copy>
        <View style={styles.divider} />
        <Title level={2}>Requirements</Title>
        {job.requirements.map((requirement) => <Copy key={requirement} style={styles.bullet}>•  {requirement}</Copy>)}
        <View style={styles.divider} />
        <Title level={2}>Preferred qualifications</Title>
        <View style={styles.wrapRow}>{job.preferredSkills.map((tag) => <Tag key={tag}>{tag}</Tag>)}</View>
      </Card>
      <Card>
        <Title level={2}>Compensation & details</Title>
        <Detail label={job.kind === 'Internship' ? 'Stipend' : 'Compensation'} value={job.kind === 'Internship' ? job.stipend : job.pay} />
        {job.kind === 'Internship' ? <Detail label="Duration" value={job.duration} /> : null}
        {job.kind === 'Internship' ? <Detail label="Certificate" value={job.certificate ? 'Provided' : 'Not provided'} /> : null}
        <Detail label="Location" value={job.location} />
        <Detail label="Work arrangement" value={job.workMode} />
        <View style={styles.matchBox}><Label>Your Skill Match: {job.match}</Label><Copy>Your profile matches the skills listed for this role.</Copy></View>
        <Action title="Apply now" onPress={() => navigate('Apply', job)} />
      </Card>
    </View>
  );
}

function Detail({ label, value }) {
  return <View style={styles.detailRow}><Copy style={styles.muted}>{label}</Copy><Text style={styles.mono}>{value}</Text></View>;
}

function ApplyScreen({ job, navigate, addApplication, profile }) {
  const [values, setValues] = useState({
    name: profile.name || '',
    email: profile.email || '',
    phone: '',
    portfolio: '',
    note: '',
    resume: '',
    university: profile.university || '',
    semester: '',
    availableMonths: '',
  });
  const update = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const submit = async () => {
    if (!values.name.trim() || !values.email.trim() || !values.phone.trim()) {
      Alert.alert('Missing details', 'Add your name, email, and phone number before submitting.');
      return;
    }
    if (job.kind === 'Internship' && (!values.university.trim() || !values.semester.trim() || !values.availableMonths.trim())) {
      Alert.alert('Missing internship details', 'Add your university, semester, and available months before submitting.');
      return;
    }
    const application = {
      id: `application-${Date.now()}`,
      title: job.title,
      company: job.company,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: 'Pending',
      jobId: job.id,
      email: values.email,
      phone: values.phone,
      portfolio: values.portfolio,
      resume: values.resume,
      note: values.note,
      university: job.kind === 'Internship' ? values.university : '',
      semester: job.kind === 'Internship' ? values.semester : '',
      availableMonths: job.kind === 'Internship' ? values.availableMonths : '',
    };
    const saved = await addApplication(application);
    if (!saved) return;
    Alert.alert('Application submitted', `Your application for ${job.title} is ready for recruiter review.`);
    navigate('Dashboard');
  };
  return (
    <View style={styles.page}>
      <PageHeading title={`Apply to ${job.company}`} subtitle={`Application #CN-${job.id.slice(0, 4).toUpperCase()}`} />
      <Card>
        <Label style={styles.link}>Applying for</Label>
        <Title level={2}>{job.title}</Title>
        <Copy style={styles.muted}>{job.company} · {job.location} · {job.kind === 'Internship' ? job.stipend : job.pay}</Copy>
      </Card>
      <Card style={styles.formCard}>
        <Field label="Full name" value={values.name} onChangeText={(value) => update('name', value)} placeholder="Your full name" />
        <Field label="Email address" value={values.email} onChangeText={(value) => update('email', value)} placeholder="you@example.com" keyboardType="email-address" />
        <Field label="Phone number" value={values.phone} onChangeText={(value) => update('phone', value)} placeholder="Phone number" keyboardType="phone-pad" />
        {job.kind === 'Internship' ? (
          <>
            <Field label="University" value={values.university} onChangeText={(value) => update('university', value)} placeholder="Your university" />
            <Field label="Semester" value={values.semester} onChangeText={(value) => update('semester', value)} placeholder="e.g. Fall 2026" />
            <Field label="Available months" value={values.availableMonths} onChangeText={(value) => update('availableMonths', value)} placeholder="e.g. May, June, July" />
          </>
        ) : null}
        <Field label="Portfolio or GitHub URL" value={values.portfolio} onChangeText={(value) => update('portfolio', value)} placeholder="https://" />
        <View style={styles.uploadBox}>
          <Text style={styles.uploadIcon}>↑</Text>
          <Title level={3}>{values.resume}</Title>
          <Copy style={styles.muted}>Resume / CV · PDF</Copy>
          <Field label="Resume filename or link" value={values.resume} onChangeText={(resume) => update('resume', resume)} placeholder="Resume PDF filename or link" />
        </View>
        <Field label="Why are you interested in this role?" value={values.note} onChangeText={(value) => update('note', value)} placeholder="Share a brief note on relevant projects or coursework..." multiline />
        <Action title="Submit application" onPress={submit} />
        <Action title="Cancel" variant="outline" onPress={() => navigate('Job Detail', job)} />
      </Card>
    </View>
  );
}

function ApplicationItem({ item, onPress }) {
  const tone = item.status === 'Accepted' ? 'success' : 'warning';
  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Card style={styles.applicationItem}>
        <View style={styles.flex}><Title level={3}>{item.title}</Title><Copy style={styles.muted}>{item.company} · {item.date}</Copy></View>
        <Tag tone={tone}>{item.status}</Tag>
      </Card>
    </Pressable>
  );
}

function ApplicationsScreen({ applications, filter, navigate }) {
  const visibleApplications = filter === 'interviews'
    ? applications.filter((application) => application.status === 'Accepted')
    : applications;
  return (
    <View style={styles.page}>
      <PageHeading
        title={filter === 'interviews' ? 'Interview updates' : 'Applications'}
        subtitle={`${visibleApplications.length} ${filter === 'interviews' ? 'interview updates' : 'applications'}`}
        action={filter === 'interviews' ? 'All applications' : undefined}
        onAction={() => navigate('Applications', { filter: 'all' })}
      />
      {visibleApplications.length ? visibleApplications.map((item) => (
        <ApplicationItem key={item.id} item={item} onPress={() => navigate('Application Detail', item)} />
      )) : (
        <Card style={styles.emptyState}>
          <Title level={2}>No applications yet</Title>
          <Copy style={styles.muted}>Apply to a role to keep its progress here.</Copy>
          <Action title="Find opportunities" onPress={() => navigate('Job Search', { type: 'Jobs' })} />
        </Card>
      )}
    </View>
  );
}

function ApplicationDetailScreen({ application, navigate, jobsList }) {
  const relatedJob = jobsList.find((job) => job.id === application.jobId);
  return (
    <View style={styles.page}>
      <Pressable onPress={() => navigate('Applications', { filter: 'all' })}>
        <Text style={styles.link}>‹  Back to applications</Text>
      </Pressable>
      <Card>
        <PageHeading title={application.title} subtitle={application.company} />
        <Detail label="Applied" value={application.date} />
        <Detail label="Status" value={application.status} />
        {application.university ? <Detail label="University" value={application.university} /> : null}
        {application.semester ? <Detail label="Semester" value={application.semester} /> : null}
        {application.availableMonths ? <Detail label="Available months" value={application.availableMonths} /> : null}
        {application.email ? <Detail label="Email" value={application.email} /> : null}
        {application.phone ? <Detail label="Phone" value={application.phone} /> : null}
      </Card>
      <View style={styles.actionRow}>
        {relatedJob ? <Action title="View role" variant="outline" style={styles.flex} onPress={() => navigate('Job Detail', relatedJob)} /> : null}
        <Action title="Message recruiter" style={styles.flex} onPress={() => navigate('Chat')} />
      </View>
    </View>
  );
}

function ProfileScreen({ navigate, profile, updateProfile, onLogout, authUser }) {
  const [draft, setDraft] = useState(profile);
  const [editingProfile, setEditingProfile] = useState(true);
  const [addingDegree, setAddingDegree] = useState(false);
  const [degreeDraft, setDegreeDraft] = useState({ school: '', degree: '', dates: '' });
  const [addingRole, setAddingRole] = useState(false);
  const [roleDraft, setRoleDraft] = useState({ title: '', company: '', dates: '', description: '' });
  const [editingSkills, setEditingSkills] = useState(false);
  const saveProfile = async () => {
    const saved = await updateProfile((current) => ({
      ...current,
      name: draft.name,
      email: draft.email,
      university: draft.university,
      skills: draft.skills,
    }));
    if (!saved) return;
    setEditingProfile(false);
    Alert.alert('Profile saved', 'Your profile changes have been saved.');
  };
  const addDegree = async () => {
    if (!degreeDraft.school.trim() || !degreeDraft.degree.trim()) {
      Alert.alert('Missing details', 'Add the school and degree before saving.');
      return;
    }
    const saved = await updateProfile((current) => ({ ...current, education: [...current.education, { ...degreeDraft, id: `${Date.now()}` }] }));
    if (!saved) return;
    setDegreeDraft({ school: '', degree: '', dates: '' });
    setAddingDegree(false);
  };
  const addRole = async () => {
    if (!roleDraft.title.trim() || !roleDraft.company.trim()) {
      Alert.alert('Missing details', 'Add the role and company before saving.');
      return;
    }
    const saved = await updateProfile((current) => ({ ...current, experience: [...current.experience, { ...roleDraft, id: `${Date.now()}` }] }));
    if (!saved) return;
    setRoleDraft({ title: '', company: '', dates: '', description: '' });
    setAddingRole(false);
  };
  const initials = draft.name.trim().split(/\s+/).slice(0, 2).map((part) => part.slice(0, 1)).join('').toUpperCase();
  const updateSkills = (value) => setDraft((current) => ({
    ...current,
    skills: value.split(',').map((skill) => skill.trim()).filter(Boolean),
  }));
  const logout = () => Alert.alert('Log out?', 'You will return to the sign-in screen.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Log out', style: 'destructive', onPress: onLogout },
  ]);
  return (
    <View style={styles.page}>
      <PageHeading title="Candidate Profile" subtitle="Keep your experience and skills up to date." action="Save" onAction={saveProfile} />
      <Card>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View>
          <View style={styles.flex}><Title level={2}>{draft.name || 'Your profile'}</Title></View>
        </View>
        {editingProfile ? (
          <>
            <Field label="Name" value={draft.name} onChangeText={(name) => setDraft((current) => ({ ...current, name }))} placeholder="Your name" />
            <Field label="Email" value={draft.email} onChangeText={(email) => setDraft((current) => ({ ...current, email }))} placeholder="you@example.com" keyboardType="email-address" editable={!authUser} />
            <Field label="University" value={draft.university} onChangeText={(university) => setDraft((current) => ({ ...current, university }))} placeholder="Your university" />
            <Action title="Done editing" variant="outline" onPress={() => setEditingProfile(false)} />
          </>
        ) : (
          <>
            {draft.email ? <Copy style={styles.muted}>{draft.email}</Copy> : null}
            {draft.university ? <Copy style={styles.muted}>{draft.university}</Copy> : null}
            <Action title="Edit profile" variant="outline" onPress={() => setEditingProfile(true)} />
          </>
        )}
        <Action title="Logout" variant="outline" onPress={logout} />
      </Card>
      <Card>
        <PageHeading title="Education" action={addingDegree ? 'Cancel' : '+ Add degree'} onAction={() => {
          if (addingDegree) setDegreeDraft({ school: '', degree: '', dates: '' });
          setAddingDegree((visible) => !visible);
        }} />
        {profile.education.map((degree) => (
          <View key={degree.id} style={styles.profileEntry}>
            <Title level={3}>{degree.school}</Title>
            <Copy style={styles.muted}>{degree.degree}</Copy>
            <Copy style={styles.monoMuted}>{degree.dates}</Copy>
          </View>
        ))}
        {addingDegree ? (
          <View style={styles.formCard}>
            <Field label="University or school" value={degreeDraft.school} onChangeText={(school) => setDegreeDraft((current) => ({ ...current, school }))} placeholder="School name" />
            <Field label="Degree" value={degreeDraft.degree} onChangeText={(degree) => setDegreeDraft((current) => ({ ...current, degree }))} placeholder="Degree or program" />
            <Field label="Dates" value={degreeDraft.dates} onChangeText={(dates) => setDegreeDraft((current) => ({ ...current, dates }))} placeholder="e.g. 2024–2028" />
            <Action title="Save degree" onPress={addDegree} />
          </View>
        ) : null}
      </Card>
      <Card>
        <PageHeading title="Experience" action={addingRole ? 'Cancel' : '+ Add role'} onAction={() => {
          if (addingRole) setRoleDraft({ title: '', company: '', dates: '', description: '' });
          setAddingRole((visible) => !visible);
        }} />
        {profile.experience.map((role) => (
          <View key={role.id} style={styles.profileEntry}>
            <Title level={3}>{role.title}</Title>
            <Copy style={styles.muted}>{role.company} · {role.dates}</Copy>
            <Copy style={styles.longCopy}>{role.description}</Copy>
          </View>
        ))}
        {addingRole ? (
          <View style={styles.formCard}>
            <Field label="Role title" value={roleDraft.title} onChangeText={(title) => setRoleDraft((current) => ({ ...current, title }))} placeholder="Job title" />
            <Field label="Company" value={roleDraft.company} onChangeText={(company) => setRoleDraft((current) => ({ ...current, company }))} placeholder="Company name" />
            <Field label="Dates" value={roleDraft.dates} onChangeText={(dates) => setRoleDraft((current) => ({ ...current, dates }))} placeholder="e.g. Jun 2026–Sep 2026" />
            <Field label="Description" value={roleDraft.description} onChangeText={(description) => setRoleDraft((current) => ({ ...current, description }))} placeholder="What did you work on?" multiline />
            <Action title="Save role" onPress={addRole} />
          </View>
        ) : null}
      </Card>
      <Card>
        <PageHeading title="Skills" action={editingSkills ? 'Done' : 'Edit skills'} onAction={() => setEditingSkills((editing) => !editing)} />
        <Field label="Skills" value={draft.skills.join(', ')} onChangeText={updateSkills} placeholder="Add skills separated by commas" />
        {editingSkills ? (
          <View style={styles.wrapRow}>
            {draft.skills.map((skill) => (
              <Pressable key={skill} onPress={() => setDraft((current) => ({ ...current, skills: current.skills.filter((entry) => entry !== skill) }))}>
                <Tag tone="warning">{skill} ×</Tag>
              </Pressable>
            ))}
          </View>
        ) : null}
      </Card>
    </View>
  );
}

function SavedJobsScreen({ navigate, savedJobs, toggleSaved, jobsList }) {
  const saved = jobsList.filter((job) => savedJobs.includes(job.id));
  return (
    <View style={styles.page}>
      <PageHeading title="Saved jobs" subtitle={`${saved.length} roles saved for later`} action="Find jobs" onAction={() => navigate('Job Search', { type: 'Jobs' })} />
      {saved.length ? saved.map((job) => (
        <JobCard key={job.id} job={job} isSaved onToggleSave={() => toggleSaved(job.id)} onDetails={() => navigate('Job Detail', job)} onApply={() => navigate('Apply', job)} />
      )) : (
        <Card style={styles.emptyState}>
          <Text style={styles.emptyIcon}>☆</Text>
          <Title level={2}>No saved roles yet</Title>
          <Copy style={styles.muted}>Tap the bookmark on a job to keep it here and come back when you're ready.</Copy>
          <Action title="Browse jobs" onPress={() => navigate('Job Search', { type: 'Jobs' })} />
        </Card>
      )}
    </View>
  );
}

function NotificationsScreen() {
  const [items, setItems] = useState([
    { id: 'interview', title: 'Interview invitation', detail: 'Northstar Cloud invited you to interview for Frontend Engineering Intern.', time: '2 hours ago', unread: true },
    { id: 'application', title: 'Application viewed', detail: 'Your application to Data Analyst Intern was viewed by the recruiter.', time: 'Yesterday', unread: true },
    { id: 'profile', title: 'Profile tip', detail: 'Add a portfolio link to improve your candidate profile.', time: 'Dec 5, 2026', unread: false },
  ]);
  const unread = items.filter((item) => item.unread).length;
  const markAllRead = () => setItems((current) => current.map((item) => ({ ...item, unread: false })));
  return (
    <View style={styles.page}>
      <PageHeading title="Notifications" subtitle={`${unread} unread updates`} action="Mark all read" onAction={markAllRead} />
      {items.map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          onPress={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, unread: false } : entry))}
        >
          <Card style={[styles.notification, item.unread && styles.notificationUnread]}>
            <View style={styles.notificationIcon}><Text style={styles.notificationGlyph}>{item.id === 'interview' ? '✓' : item.id === 'application' ? '▤' : '✦'}</Text></View>
            <View style={styles.flex}>
              <View style={styles.between}><Title level={3}>{item.title}</Title>{item.unread ? <View style={styles.unreadDot} /> : null}</View>
              <Copy style={styles.muted}>{item.detail}</Copy>
              <Copy style={styles.time}>{item.time}</Copy>
            </View>
          </Card>
        </Pressable>
      ))}
    </View>
  );
}

function SettingsScreen({ navigate, onLogout }) {
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [jobAlerts, setJobAlerts] = useState(true);
  const [profileVisible, setProfileVisible] = useState(true);
  const preferences = [
    ['Email updates', 'Application and recruiter updates by email.', emailUpdates, setEmailUpdates],
    ['Job alerts', 'Get notified about roles matching your skills.', jobAlerts, setJobAlerts],
    ['Profile visibility', 'Allow verified recruiters to find your profile.', profileVisible, setProfileVisible],
  ];
  return (
    <View style={styles.page}>
      <PageHeading title="Settings" subtitle="Manage your account and preferences." />
      <Card>
        <Title level={2}>Notifications</Title>
        {preferences.slice(0, 2).map(([title, detail, value, setValue]) => <Preference key={title} title={title} detail={detail} value={value} onChange={setValue} />)}
      </Card>
      <Card>
        <Title level={2}>Privacy & appearance</Title>
        {preferences.slice(2).map(([title, detail, value, setValue]) => <Preference key={title} title={title} detail={detail} value={value} onChange={setValue} />)}
      </Card>
      <Card>
        <Title level={2}>Account</Title>
        <SettingRow label="Personal profile" onPress={() => navigate('Profile')} />
        <SettingRow label="Log out" onPress={() => Alert.alert('Log out?', 'You will return to the sign-in screen.', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Log out', style: 'destructive', onPress: onLogout },
        ])} />
      </Card>
    </View>
  );
}

function Preference({ title, detail, value, onChange }) {
  return (
    <View style={styles.preference}>
      <View style={styles.flex}><Title level={3}>{title}</Title><Copy style={styles.muted}>{detail}</Copy></View>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: colors.border, true: colors.secondary }} thumbColor={colors.white} />
    </View>
  );
}

function SettingRow({ label, onPress }) {
  return <Pressable onPress={onPress} style={styles.settingRow}><Text style={styles.bodyText}>{label}</Text><Text style={styles.chevron}>›</Text></Pressable>;
}

function ChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi Ananya, thanks for applying. We would love to schedule a conversation about the internship.', mine: false, time: '10:24 AM' },
    { id: '2', text: 'Thank you! I would be happy to chat. I am available this Thursday afternoon.', mine: true, time: '10:31 AM' },
    { id: '3', text: 'Thursday at 2:00 PM works. I will send the calendar invite shortly.', mine: false, time: '10:36 AM' },
  ]);
  const send = () => {
    const text = message.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: `${Date.now()}`, text, mine: true, time: 'Now' }]);
    setMessage('');
  };
  return (
    <View style={styles.page}>
      <PageHeading title="Messages" subtitle="Keep your recruiter conversations in one place." />
      <Card style={styles.chatCard}>
        <View style={styles.chatHeader}>
          <View style={styles.companyLogo}><Text style={styles.companyLogoText}>N</Text></View>
          <View style={styles.flex}><Title level={3}>Northstar Cloud Recruiting</Title><Copy style={styles.muted}>Frontend Engineering Intern</Copy></View>
          <Tag tone="success">Active</Tag>
        </View>
        <ScrollView style={styles.messageList} contentContainerStyle={styles.messageContent} keyboardShouldPersistTaps="handled">
          {messages.map((item) => (
            <View key={item.id} style={[styles.messageBubble, item.mine ? styles.myMessage : styles.theirMessage]}>
              <Text style={[styles.messageText, item.mine && styles.myMessageText]}>{item.text}</Text>
              <Text style={[styles.messageTime, item.mine && styles.myMessageTime]}>{item.time}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.composer}>
          <TextInput value={message} onChangeText={setMessage} placeholder="Write a message..." placeholderTextColor={colors.outline} style={styles.composerInput} onSubmitEditing={send} returnKeyType="send" />
          <Pressable accessibilityRole="button" accessibilityLabel="Send message" onPress={send} style={styles.sendButton}><Text style={styles.sendText}>↑</Text></Pressable>
        </View>
      </Card>
    </View>
  );
}

export default function CareerScreens({
  screen,
  navigate,
  authUser,
  savedJobs,
  toggleSaved,
  profile,
  updateProfile,
  applications,
  addApplication,
  onLogout,
}) {
  const [jobsList, setJobsList] = useState(jobs);
  const [selectedJob, setSelectedJob] = useState(jobs[0]);
  const [searchFilters, setSearchFilters] = useState({ type: 'Jobs' });
  const [applicationFilter, setApplicationFilter] = useState('all');
  const [selectedApplication, setSelectedApplication] = useState(null);
  useEffect(() => watchJobs(
    (records) => setJobsList(records.length ? records : jobs),
    (error) => {
      setJobsList(jobs);
      Alert.alert('Job sync failed', `Showing sample jobs. ${error.message}`);
    },
  ), []);
  const route = (nextScreen, params) => {
    if ((nextScreen === 'Job Detail' || nextScreen === 'Apply') && params) {
      setSelectedJob(params);
    }
    if (nextScreen === 'Job Search') {
      setSearchFilters(params || { type: 'Jobs' });
    }
    if (nextScreen === 'Applications') {
      setApplicationFilter(params && params.filter ? params.filter : 'all');
    }
    if (nextScreen === 'Application Detail' && params) {
      setSelectedApplication(params);
    }
    navigate(nextScreen);
  };
  let content;
  switch (screen) {
    case 'Dashboard':
      content = <DashboardScreen navigate={route} savedJobs={savedJobs} toggleSaved={toggleSaved} applications={applications} jobsList={jobsList} />;
      break;
    case 'Job Detail':
      content = <JobDetailScreen job={selectedJob} navigate={route} savedJobs={savedJobs} toggleSaved={toggleSaved} />;
      break;
    case 'Apply':
      content = <ApplyScreen job={selectedJob} navigate={route} addApplication={addApplication} profile={profile} />;
      break;
    case 'Profile':
      content = <ProfileScreen navigate={route} profile={profile} updateProfile={updateProfile} onLogout={onLogout} authUser={authUser} />;
      break;
    case 'Saved Jobs':
      content = <SavedJobsScreen navigate={route} savedJobs={savedJobs} toggleSaved={toggleSaved} jobsList={jobsList} />;
      break;
    case 'Job Search':
      content = <JobSearchScreen key={JSON.stringify(searchFilters)} initialFilters={searchFilters} navigate={route} savedJobs={savedJobs} toggleSaved={toggleSaved} jobsList={jobsList} />;
      break;
    case 'Applications':
      content = <ApplicationsScreen applications={applications} filter={applicationFilter} navigate={route} />;
      break;
    case 'Application Detail':
      content = selectedApplication
        ? <ApplicationDetailScreen application={selectedApplication} navigate={route} jobsList={jobsList} />
        : <ApplicationsScreen applications={applications} filter="all" navigate={route} />;
      break;
    case 'Notifications':
      content = <NotificationsScreen />;
      break;
    case 'Settings':
      content = <SettingsScreen navigate={route} onLogout={onLogout} />;
      break;
    case 'Chat':
      content = <ChatScreen />;
      break;
    default:
      content = <HomeScreen navigate={route} savedJobs={savedJobs} toggleSaved={toggleSaved} jobsList={jobsList} authUser={authUser} />;
  }
  return (
    <View style={styles.app}>
      <AppHeader navigate={route} authUser={authUser} />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {content}
        {screen === 'Profile' || screen === 'Dashboard' ? (
          <Pressable accessibilityRole="button" onPress={() => route('Settings')} style={styles.settingsLink}>
            <Text style={styles.link}>Account settings</Text>
          </Pressable>
        ) : null}
      </ScrollView>
      <BottomNav screen={screen} navigate={route} />
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  header: { minHeight: 60, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: { width: 34, height: 34, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  brandMarkText: { color: colors.white, fontSize: 20 },
  brandName: { color: colors.text, fontSize: 18, fontFamily: 'InterTight_600SemiBold' },
  headerTools: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  headerIcon: { width: 34, height: 34, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  headerIconText: { color: colors.text, fontSize: 19 },
  signInButton: { paddingHorizontal: 11, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: colors.border },
  signInText: { color: colors.text, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  scrollContent: { flexGrow: 1, padding: 16, paddingBottom: 24, gap: 16 },
  page: { width: '100%', maxWidth: 960, alignSelf: 'center', gap: 16 },
  pageHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  title1: { color: colors.text, fontSize: 27, lineHeight: 34, letterSpacing: -0.5, fontFamily: 'InterTight_700Bold' },
  title2: { color: colors.text, fontSize: 20, lineHeight: 27, fontFamily: 'InterTight_600SemiBold' },
  title3: { color: colors.text, fontSize: 15, lineHeight: 21, fontFamily: 'Inter_600SemiBold' },
  copy: { color: colors.text, fontSize: 14, lineHeight: 21, fontFamily: 'Inter_400Regular' },
  muted: { color: colors.muted, fontSize: 12, lineHeight: 18, fontFamily: 'Inter_400Regular' },
  label: { color: colors.text, fontSize: 12, lineHeight: 17, fontFamily: 'Inter_600SemiBold' },
  link: { color: colors.secondary, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  bodyText: { color: colors.text, fontSize: 14, fontFamily: 'Inter_400Regular' },
  mono: { color: colors.text, fontSize: 13, fontFamily: 'RedHatMono_500Medium' },
  monoMuted: { color: colors.outline, fontSize: 11, fontFamily: 'RedHatMono_500Medium' },
  monoLight: { color: colors.white, fontSize: 13, fontFamily: 'RedHatMono_500Medium' },
  card: { padding: 16, gap: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.white },
  hero: { padding: 20, gap: 13, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.white },
  heroTitle: { fontSize: 32, lineHeight: 39 },
  heroCopy: { color: colors.muted, fontSize: 14, lineHeight: 22 },
  section: { gap: 11 },
  listingTabs: { flexDirection: 'row', gap: 6, padding: 4, borderRadius: 10, backgroundColor: colors.low },
  listingTab: { flex: 1, minHeight: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  listingTabActive: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  listingTabText: { color: colors.muted, fontSize: 14, fontFamily: 'Inter_600SemiBold' },
  listingTabTextActive: { color: colors.primary },
  searchFilters: { gap: 14 },
  filterGroup: { gap: 7 },
  filterChip: { paddingHorizontal: 10, paddingVertical: 7, borderWidth: 1, borderColor: colors.border, borderRadius: 999, backgroundColor: colors.white },
  filterChipActive: { borderColor: colors.secondary, backgroundColor: colors.secondaryContainer },
  filterChipText: { color: colors.muted, fontSize: 11, fontFamily: 'Inter_500Medium' },
  filterChipTextActive: { color: colors.primary, fontFamily: 'Inter_600SemiBold' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border },
  metric: { flex: 1, gap: 2 },
  metricValue: { color: colors.text, fontSize: 18, fontFamily: 'InterTight_600SemiBold' },
  action: { minHeight: 42, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  actionPrimary: { backgroundColor: colors.primary, borderColor: colors.primary },
  actionOutline: { backgroundColor: colors.white, borderColor: colors.border },
  actionSoft: { backgroundColor: colors.secondaryContainer, borderColor: colors.secondaryContainer },
  actionText: { color: colors.white, fontSize: 13, textAlign: 'center', fontFamily: 'Inter_600SemiBold' },
  actionTextDark: { color: colors.text },
  pressed: { opacity: 0.78 },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 999, overflow: 'hidden', backgroundColor: colors.secondaryContainer, color: colors.primary, fontSize: 11, fontFamily: 'Inter_600SemiBold' },
  tagBlue: { backgroundColor: colors.secondaryContainer, color: colors.primary },
  tagSky: { backgroundColor: colors.tertiaryContainer, color: '#0369A1' },
  tagSuccess: { backgroundColor: colors.successContainer, color: colors.successText },
  tagWarning: { backgroundColor: '#FEF3C7', color: '#78350F' },
  tagNeutral: { backgroundColor: colors.low, color: colors.muted },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  category: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderWidth: 1, borderColor: colors.border, borderRadius: 8, backgroundColor: colors.white },
  categoryIcon: { width: 38, height: 38, borderRadius: 8, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  categoryGlyph: { color: colors.primary, fontSize: 20 },
  chevron: { color: colors.outline, fontSize: 24 },
  jobCard: { gap: 12 },
  jobHeading: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  internshipFacts: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingVertical: 10, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.border },
  fact: { flex: 1, minWidth: '28%', gap: 2 },
  factValue: { color: colors.text, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  companyLogo: { width: 40, height: 40, borderRadius: 8, backgroundColor: colors.secondaryContainer, alignItems: 'center', justifyContent: 'center' },
  companyLogoLarge: { width: 54, height: 54, borderRadius: 10, backgroundColor: colors.secondaryContainer, alignItems: 'center', justifyContent: 'center' },
  companyLogoText: { color: colors.primary, fontSize: 19, fontFamily: 'InterTight_700Bold' },
  bookmark: { color: colors.secondary, fontSize: 21 },
  jobMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionRow: { flexDirection: 'row', gap: 8 },
  homeCta: { backgroundColor: colors.primary, borderColor: colors.primary },
  whiteText: { color: colors.white },
  lightText: { color: colors.primaryContainer },
  statCard: { flex: 1, padding: 13 },
  statCardPressable: { minWidth: '46%', flex: 1 },
  statValue: { color: colors.text, fontSize: 28, fontFamily: 'InterTight_700Bold' },
  strengthCard: { padding: 16, borderRadius: 12, backgroundColor: colors.primary, gap: 10 },
  strengthLabel: { color: colors.primaryContainer, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  progress: { height: 8, borderRadius: 8, overflow: 'hidden', backgroundColor: colors.secondary },
  progressFill: { width: '85%', height: '100%', backgroundColor: colors.tertiaryContainer },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  applicationItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  savedItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 13, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white },
  contentCard: { gap: 13 },
  longCopy: { color: colors.muted, fontSize: 13, lineHeight: 21 },
  bullet: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 2 },
  detailRow: { paddingVertical: 10, flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.border, gap: 8 },
  matchBox: { padding: 13, gap: 5, borderRadius: 8, backgroundColor: colors.secondaryContainer },
  field: { gap: 6 },
  input: { minHeight: 44, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: colors.border, borderRadius: 8, color: colors.text, backgroundColor: colors.white, fontSize: 14, fontFamily: 'Inter_400Regular' },
  multiline: { minHeight: 100, paddingTop: 12 },
  formCard: { gap: 14 },
  uploadBox: { padding: 18, alignItems: 'center', gap: 7, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.secondary, borderRadius: 12, backgroundColor: colors.low },
  uploadIcon: { color: colors.secondary, fontSize: 27 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  profileEntry: { gap: 4, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.border },
  avatar: { width: 66, height: 66, borderRadius: 33, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.primary, fontSize: 19, fontFamily: 'InterTight_700Bold' },
  emptyState: { alignItems: 'center', paddingVertical: 34 },
  emptyIcon: { color: colors.secondary, fontSize: 38 },
  notification: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  notificationUnread: { borderColor: colors.secondary, backgroundColor: '#FBFDFF' },
  notificationIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.secondaryContainer, alignItems: 'center', justifyContent: 'center' },
  notificationGlyph: { color: colors.primary, fontSize: 16 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.secondary },
  time: { color: colors.outline, fontSize: 11, marginTop: 6, fontFamily: 'Inter_400Regular' },
  preference: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingVertical: 11, borderTopWidth: 1, borderTopColor: colors.border },
  settingRow: { minHeight: 45, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: colors.border },
  chatCard: { minHeight: 500, flex: 1, padding: 12 },
  chatHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  messageList: { maxHeight: 430 },
  messageContent: { flexGrow: 1, justifyContent: 'flex-end', gap: 12, paddingVertical: 14 },
  messageBubble: { maxWidth: '84%', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, gap: 6 },
  theirMessage: { alignSelf: 'flex-start', backgroundColor: colors.low },
  myMessage: { alignSelf: 'flex-end', backgroundColor: colors.primary },
  messageText: { color: colors.text, fontSize: 13, lineHeight: 19, fontFamily: 'Inter_400Regular' },
  myMessageText: { color: colors.white },
  messageTime: { color: colors.outline, alignSelf: 'flex-end', fontSize: 10, fontFamily: 'Inter_400Regular' },
  myMessageTime: { color: colors.primaryContainer },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border },
  composerInput: { flex: 1, minHeight: 42, paddingHorizontal: 12, borderRadius: 8, backgroundColor: colors.low, color: colors.text, fontSize: 13, fontFamily: 'Inter_400Regular' },
  sendButton: { width: 40, height: 40, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  sendText: { color: colors.white, fontSize: 21, fontFamily: 'Inter_600SemiBold' },
  settingsLink: { alignItems: 'center', paddingVertical: 8 },
  bottomNav: { minHeight: 58, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border },
  navItem: { minWidth: 60, alignItems: 'center', justifyContent: 'center', gap: 2 },
  navGlyph: { color: colors.muted, fontSize: 19 },
  navLabel: { color: colors.muted, fontSize: 10, fontFamily: 'Inter_500Medium' },
  navActive: { color: colors.secondary, fontFamily: 'Inter_600SemiBold' },
});
