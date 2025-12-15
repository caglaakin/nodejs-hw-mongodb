const parseContactType = (type) => {
  const isString = typeof type === 'string';
  if (!isString) return;
  const isType = (type) => ['work', 'home', 'personal'].includes(type);

  if (isType(type)) return type;
};

export const parseFilterParams = (query) => { 
    const { isFavourite, contactType } = query;

    const parsedContactType = parseContactType(contactType);
    const parsedIsFavourite = isFavourite === 'true' ? true : isFavourite === 'false' ? false : undefined;

    return {
        isFavourite: parsedIsFavourite,
        contactType: parsedContactType,
    };
};