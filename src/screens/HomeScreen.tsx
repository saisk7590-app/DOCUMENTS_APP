import React, { useState, useMemo } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  Text, 
  RefreshControl, 
  Modal, 
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

import { useDocuments } from '../hooks/useDocuments';
import { DocumentCard } from '../components/DocumentCard';
import { Loader } from '../components/Loader';
import { EmptyState } from '../components/EmptyState';
import { Document } from '../types/document.types';
import { ENV } from '../config/env';

export const HomeScreen = () => {
  const { data, loading, error, refetch } = useDocuments();
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [useFallback, setUseFallback] = useState(false);

  // Construction of PDF URLs
  const getPdfUrls = (doc: Document | null) => {
    if (!doc) return { remoteUrl: '', fallbackUrl: '' };
    
    const remoteUrl = `${ENV.API_URL}${doc.file_path}`;
    const fallbackUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    
    return { remoteUrl, fallbackUrl };
  };

  const viewerUrl = useMemo(() => {
    if (!selectedDoc) return '';

    const { remoteUrl, fallbackUrl } = getPdfUrls(selectedDoc);
    const finalUrl = useFallback ? fallbackUrl : remoteUrl;

    // 🧠 MANDATORY DEBUG LOGS
    console.log("----------------------------");
    console.log("📄 PDF VIEWER DEBUG");
    console.log("Document:", selectedDoc.title);
    console.log("Remote URL:", remoteUrl);
    console.log("Fallback URL:", fallbackUrl);
    console.log("Using Fallback:", useFallback);
    console.log("Final PDF URL:", finalUrl);
    console.log("----------------------------");

    // Using Google Docs Viewer for better compatibility with remote URLs
    return `https://docs.google.com/viewer?url=${encodeURIComponent(finalUrl)}&embedded=true`;
  }, [selectedDoc, useFallback]);

  const handleOpenDocument = (doc: Document) => {
    setUseFallback(false);
    setSelectedDoc(doc);
  };

  const handleCloseModal = () => {
    setSelectedDoc(null);
    setUseFallback(false);
  };

  if (loading && data.length === 0) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Documents</Text>
        <Text style={styles.headerSubtitle}>Tap to view instantly</Text>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DocumentCard document={item} onPress={handleOpenDocument} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<EmptyState />}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refetch} tintColor="#1976D2" />
        }
      />

      {/* 📱 FULLSCREEN PDF MODAL */}
      <Modal 
        visible={!!selectedDoc} 
        animationType="slide" 
        transparent={false}
        onRequestClose={handleCloseModal}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <View style={styles.modalHeaderTitleContainer}>
              <Text style={styles.modalTitle} numberOfLines={1}>
                {selectedDoc?.title || 'Preview'}
              </Text>
            </View>
            <TouchableOpacity onPress={handleCloseModal} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.webviewContainer}>
            <WebView
              key={viewerUrl}
              source={{ uri: viewerUrl }}
              style={styles.webview}
              startInLoadingState={true}
              renderLoading={() => <Loader />}
              originWhitelist={['*']}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              allowFileAccess={true}
              scalesPageToFit={true}
              mixedContentMode="always"
              onHttpError={(syntheticEvent) => {
                const { nativeEvent } = syntheticEvent;
                console.warn('WebView HTTP error: ', nativeEvent);
                if (!useFallback) setUseFallback(true);
              }}
              onError={(syntheticEvent) => {
                const { nativeEvent } = syntheticEvent;
                console.warn('WebView error: ', nativeEvent);
                if (!useFallback) setUseFallback(true);
              }}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    margin: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  errorText: {
    color: '#D32F2F',
    textAlign: 'center',
    fontWeight: '500',
  },
  modalContainer: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1976D2',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  modalHeaderTitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  closeButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  webviewContainer: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});