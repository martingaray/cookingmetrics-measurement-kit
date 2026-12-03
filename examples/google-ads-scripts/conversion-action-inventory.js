function main() {
  const query = [
    'SELECT conversion_action.id, conversion_action.name, conversion_action.status,',
    'conversion_action.category, conversion_action.type, conversion_action.primary_for_goal',
    'FROM conversion_action',
    'ORDER BY conversion_action.id',
  ].join(' ');
  const results = AdsApp.search(query);

  while (results.hasNext()) {
    const { conversionAction } = results.next();
    console.log(JSON.stringify({
      conversionActionId: String(conversionAction.id),
      name: conversionAction.name,
      status: conversionAction.status,
      category: conversionAction.category,
      type: conversionAction.type,
      primaryForGoal: conversionAction.primaryForGoal,
    }));
  }
}
