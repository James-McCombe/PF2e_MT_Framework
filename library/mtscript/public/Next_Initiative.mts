[h: tokenID = getInitiativeToken()]

[h, if(tokenID == ""), code:{
    [h: js.ca.pz2e.end_turn("")]
};{
    [h, if(getPropertyType(tokenID) == "PZ2E_Character"), code:{
        [h: js.ca.pz2e.end_turn(tokenID)]
    };{
        [h: nextInitiative()]
    }]
}]

[h: nextToken = getInitiativeToken()]

[h, if(nextToken != ""), code:{
    [h: deselectTokens()]
    [h: selectTokens(nextToken)]
    [h: goto(nextToken)]
};{}]