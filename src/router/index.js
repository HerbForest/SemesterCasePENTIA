import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [

		{
			path: '/',
			redirect: '/login',
		},

		{
			path: '/login',
			name: 'login',
			component: () => import('@/views/LoginView.vue'),
		},

		{
			path: '/buyer',
			component: () => import('@/layout/BuyerLayout.vue'),
			children: [
				{
					path: 'home',
					name: 'buyerHomePage',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerHomePageView.vue'),
				},
				{
					path: 'byggeplan',
					name: 'byggeplan',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerBuildPlanView.vue'),
				},
				{
					path: 'mere',
					name: 'mere',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerMorePageView.vue'),
				},
				{
					path: 'kontakt',
					name: 'kontakt',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerBuilderContactView.vue'),
				},
				{
					path: 'dokumenter',
					name: 'dokumenter',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerDocumentView.vue'),
				},
				{
					path: 'profil',
					name: 'profil',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerProfileView.vue'),
				},
				{
					path: 'beskeder',
					name: 'beskeder',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerMessageView.vue'),
				},
				{
					path: 'settings',
					name: 'settings',
					meta: { requiresAuth: true, role: 'bygherre' },
					component: () => import('@/views/buyerViews/BuyerSettingsView.vue'),
				},
			],
		},





		{
			path: '/builder',
			component: () => import('@/layout/BuilderLayout.vue'),
			children: [
				{
					path: 'homepage',
					name: 'builderHomePage',
					component: () => import('@/views/builderViews/BuilderHomePageView.vue'),
					meta: { pageName: 'byggeleder portal', requiresAuth: true, role: 'byggeleder' },
				},
				{
					path: 'bygger/:id',
					name: 'buildLeaderBuildPage',
					component: () => import('@/views/builderViews/BuildLeadersBuildPageView.vue'),
					meta: { pageName: 'Lars og Mette', requiresAuth: true, role: 'byggeleder'  },
				},
				{
					path: 'byggeplan',
					name: 'builderByggeplan',
					component: () => import('@/views/builderViews/BuilderBuildPlanView.vue'),
					meta: { pageName: 'Oversigt over alle projekter', requiresAuth: true, role: 'byggeleder' },
				},
				{
					path: 'beskeder',
					name: 'builderBeskeder',
					component: () => import('@/views/builderViews/BuilderMessengerView.vue'),
					meta: { pageName: 'Alle samtaler', requiresAuth: true, role: 'byggeleder'  },
				},
				{
					path: 'chat/:id',
					name: 'builderChat',
					component: () => import('@/views/builderViews/BuilderChatView.vue'),
					meta: { pageName: 'Samtale', requiresAuth: true, role: 'byggeleder' },
				},
				{
					path: 'menu',
					name: 'builderMenu',
					component: () => import('@/views/builderViews/BuilderSettingsView.vue'),
					meta: { pageName: 'Indstillinger & support', requiresAuth: true, role: 'byggeleder' },
				},
				{
					path: 'upload/:id',
					name: 'builderUpload',
					component: () => import('@/views/builderViews/BuilderUploadView.vue'),
					meta: { pageName: 'Upload nye filer', requiresAuth: true, role: 'byggeleder' },
				},
				{
					path: 'images/:projectId',
					name: 'builderImages',
					component: () => import('@/views/builderViews/BuilderImageFolderView.vue'),
					meta: { pageName: 'Fotomapper', requiresAuth: true, role: 'byggeleder' },
				},
				{
					path: 'documents/:id',
					name: 'builderDocuments',
					component: () => import('@/views/builderViews/BuilderDocumentView.vue'),
					meta: { pageName: 'Dokumenter', requiresAuth: true, role: 'byggeleder' },
				},
			],
		},
	],

	scrollBehavior() {
		window.scrollTo(0, 0);
		return { top: 0 };
	}
});

router.beforeEach(async (to) => {
    const authStore = useAuthStore();

    await authStore.authReady;

    if (to.meta.requiresAuth && !authStore.user) {
        return '/login';
    }

    if (to.meta.role && to.meta.role !== authStore.role) {
        if (authStore.role === 'byggeleder') {
            return '/builder/homepage';
        } else {
            return '/buyer/home';
        }
    }
});


export default router;
