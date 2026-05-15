import i18n from 'i18next'
import {initReactI18next} from 'react-i18next'

import en from './translations/en.json'
import ko from './translations/ko.json'
import vi from './translations/vi.json'

const resources = {
	en,
	ko,
	vi,
}

i18n
	.use(initReactI18next)
	.init({
		resources,
		lng: 'vi',
		fallbackLng: 'vi',
		interpolation: {
			escapeValue: false,
		},
	})

export default i18n
