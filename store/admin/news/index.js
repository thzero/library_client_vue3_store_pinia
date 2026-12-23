import LibraryClientConstants from '@thzero/library_client/constants.js';

import LibraryClientUtility from '@thzero/library_client/utility/index.js';
import LibraryCommonUtility from '@thzero/library_common/utility/index.js';

import Response from '@thzero/library_common/response/index.js';

// An optional module: an app registers it from its store's _initModules as
//   addModule('adminNews', adminNews)
// The dispatchers below and the admin components both expect that key.
const store = {
	state: () => ({
		news: null
	}),
	actions: {
		async createAdminNews(correlationId, item) {
			const service = LibraryClientUtility.$injector.getService(LibraryClientConstants.InjectorKeys.SERVICE_ADMIN_NEWS);
			const response = await service.create(correlationId, item);
			this.$logger.debug('store.admin.news', 'createAdminNews', 'success', Response.hasSucceeded(response), correlationId);
			if (Response.hasSucceeded(response) && response.results) {
				this.$logger.debug('store.admin.news', 'createAdminNews', 'id', response.results.id, correlationId);
				// the list is null until the first search
				this.news = LibraryCommonUtility.updateArrayByObject(this.news ?? [], response.results);
				this.$logger.debug('store.admin.news', 'createAdminNews', 'count', this.news.length, correlationId);
			}
			return response;
		},
		async deleteAdminNews(correlationId, id) {
			const service = LibraryClientUtility.$injector.getService(LibraryClientConstants.InjectorKeys.SERVICE_ADMIN_NEWS);
			const response = await service.delete(correlationId, id);
			this.$logger.debug('store.admin.news', 'deleteAdminNews', 'success', Response.hasSucceeded(response), correlationId);
			if (Response.hasSucceeded(response)) {
				// deleteArrayById removes in place and returns nothing; assigning its
				// result is what emptied the list
				LibraryCommonUtility.deleteArrayById(this.news, id);
				// and drop it from the public news list too
				await LibraryClientUtility.$store.dispatcher.news.delete(correlationId, id);
			}
			return response;
		},
		async searchAdminNews(correlationId, params) {
			const service = LibraryClientUtility.$injector.getService(LibraryClientConstants.InjectorKeys.SERVICE_ADMIN_NEWS);
			const response = await service.search(correlationId, params);
			this.$logger.debug('store.admin.news', 'searchAdminNews', 'success', Response.hasSucceeded(response), correlationId);
			const list = response.success && response.results ? response.results.data : null;
			this.$logger.debug('store.admin.news', 'searchAdminNews', 'count', Array.isArray(list) ? list.length : null, correlationId);
			this.news = list;
		},
		async updateAdminNews(correlationId, item) {
			const service = LibraryClientUtility.$injector.getService(LibraryClientConstants.InjectorKeys.SERVICE_ADMIN_NEWS);
			const response = await service.update(correlationId, item);
			this.$logger.debug('store.admin.news', 'updateAdminNews', 'success', Response.hasSucceeded(response), correlationId);
			if (Response.hasSucceeded(response) && response.results) {
				this.$logger.debug('store.admin.news', 'updateAdminNews', 'id', response.results.id, correlationId);
				this.news = LibraryCommonUtility.updateArrayByObject(this.news ?? [], response.results);
				this.$logger.debug('store.admin.news', 'updateAdminNews', 'count', this.news.length, correlationId);
			}
			return response;
		}
	},
	// module actions live on $store.adminNews, not on the root $store
	dispatcher: {
		async createAdminNews(correlationId, item) {
			return await LibraryClientUtility.$store.adminNews.createAdminNews(correlationId, item);
		},
		async deleteAdminNews(correlationId, id) {
			return await LibraryClientUtility.$store.adminNews.deleteAdminNews(correlationId, id);
		},
		async searchAdminNews(correlationId, params) {
			await LibraryClientUtility.$store.adminNews.searchAdminNews(correlationId, params);
		},
		// the older name for searchAdminNews
		async searchNews(correlationId, params) {
			await LibraryClientUtility.$store.adminNews.searchAdminNews(correlationId, params);
		},
		async updateAdminNews(correlationId, item) {
			return await LibraryClientUtility.$store.adminNews.updateAdminNews(correlationId, item);
		}
	}
};

export default store;
