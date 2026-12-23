import LibraryClientConstants from '@thzero/library_client/constants.js';

import LibraryClientUtility from '@thzero/library_client/utility/index.js';
import LibraryCommonUtility from '@thzero/library_common/utility/index.js';

const store = {
	state: () => ({
		latest: null
	}),
	actions: {
		async deleteNews(correlationId, id) {
			LibraryCommonUtility.deleteArrayById(this.latest, id);
		},
		async getLatestNews(correlationId) {
			const service = LibraryClientUtility.$injector.getService(LibraryClientConstants.InjectorKeys.SERVICE_NEWS);
			const response = await service.latest(correlationId);
			const latest = response.success && response.results ? response.results.data : null;
			this.$logger.debug('store.news', 'getLatestNews', 'ids', Array.isArray(latest) ? latest.map(item => item ? item.id : null) : null, correlationId);
			this.latest = latest;
		}
	},
	dispatcher: {
		async delete(correlationId, id) {
			await LibraryClientUtility.$store.news.deleteNews(correlationId, id);
		},
		async getLatest(correlationId) {
			await LibraryClientUtility.$store.news.getLatestNews(correlationId);
		}
	}
};

export default store;
