import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet, TextInput, Text } from 'react-native';
import CardItem from './CardItem';
// import du JSON local
import cards from '../data/cards.json';
// export nommé
export function CardList() {
 const [searchText, setSearchText] = useState('');

 // Filtrer les cartes basé sur le texte de recherche
 const filteredCards = useMemo(() => {
   if (!searchText.trim()) {
     return cards;
   }
   return cards.filter(card => 
     card.title.toLowerCase().includes(searchText.toLowerCase()) ||
     card.description.toLowerCase().includes(searchText.toLowerCase())
   );
 }, [searchText]);

 const renderItem = ({ item }) => (
 <CardItem
 title={item.title}
 description={item.description}
 image={item.image}
 />
 );

 return (
 <View style={styles.container}>
   {/* Barre de recherche */}
   <View style={styles.searchContainer}>
     <TextInput
       style={styles.searchInput}
       placeholder="Rechercher..."
       value={searchText}
       onChangeText={setSearchText}
       autoCapitalize="none"
       autoCorrect={false}
     />
   </View>
   
   {/* Message si aucun résultat */}
   {filteredCards.length === 0 && searchText.trim() !== '' && (
     <View style={styles.noResultsContainer}>
       <Text style={styles.noResultsText}>
         Aucun résultat trouvé pour "{searchText}"
       </Text>
     </View>
   )}

   <FlatList
     data={filteredCards}
     keyExtractor={(item) => item.id}
     renderItem={renderItem}
     contentContainerStyle={{ padding: 16 }}
     showsVerticalScrollIndicator={false}
   /> 
 </View>
 );
}
const styles = StyleSheet.create({
 container: { flex: 1 },
 searchContainer: {
   padding: 16,
   backgroundColor: '#fff',
   borderBottomWidth: 1,
   borderBottomColor: '#e0e0e0'
 },
 searchInput: {
   height: 40,
   borderWidth: 1,
   borderColor: '#ddd',
   borderRadius: 8,
   paddingHorizontal: 12,
   fontSize: 16,
   backgroundColor: '#f9f9f9'
 },
 noResultsContainer: {
   padding: 20,
   alignItems: 'center'
 },
 noResultsText: {
   fontSize: 16,
   color: '#666',
   fontStyle: 'italic'
 }
});