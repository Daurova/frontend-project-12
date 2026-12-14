import filter from 'leo-profanity';

filter.loadDictionary('ru');
filter.add(filter.getDictionary('en'));

export default filter;