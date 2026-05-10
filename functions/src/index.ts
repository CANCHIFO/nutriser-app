import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

// Database reference
const db = admin.firestore();

// ==================== MENU SERVICE ====================

export const getMenus = functions.https.onCall(async (data, context) => {
  try {
    const menusSnapshot = await db.collection('menus')
      .orderBy('week')
      .orderBy('menuNumber')
      .get();
    
    const menus = menusSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return { success: true, data: menus };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

export const createMenu = functions.https.onCall(async (data, context) => {
  try {
    const menuRef = await db.collection('menus').add({
      week: data.week,
      menuNumber: data.menuNumber,
      name: data.name || `Menú S${data.week}M${data.menuNumber}`,
      items: data.items || [],
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      createdBy: context.auth?.uid || 'system'
    });
    
    return { success: true, id: menuRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

export const updateMenu = functions.https.onCall(async (data, context) => {
  try {
    await db.collection('menus').doc(data.id).update({
      items: data.items,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// ==================== INSTITUTION SERVICE ====================

export const getInstitutions = functions.https.onCall(async (data, context) => {
  try {
    const institutionsSnapshot = await db.collection('institutions')
      .orderBy('name')
      .get();
    
    const institutions = institutionsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return { success: true, data: institutions };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// ==================== PROJECTION SERVICE ====================

export const getWeeklyProjections = functions.https.onCall(async (data, context) => {
  try {
    const startDate = data.startDate;
    const endDate = data.endDate;
    
    const projectionsSnapshot = await db.collection('weekly_projections')
      .where('date', '>=', startDate)
      .where('date', '<=', endDate)
      .get();
    
    const projections = projectionsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return { success: true, data: projections };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

export const saveProjection = functions.https.onCall(async (data, context) => {
  try {
    const projectionRef = await db.collection('weekly_projections').add({
      institutionId: data.institutionId,
      menuId: data.menuId,
      date: data.date,
      quantities: data.quantities || {},
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
    
    return { success: true, id: projectionRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// ==================== REPORT SERVICE ====================

export const getConsolidatedReport = functions.https.onCall(async (data, context) => {
  try {
    const date = data.date;
    const menuId = data.menuId;
    
    // Get all projections for this date and menu
    const projectionsSnapshot = await db.collection('weekly_projections')
      .where('date', '==', date)
      .where('menuId', '==', menuId)
      .get();
    
    // Get menu details
    const menuDoc = await db.collection('menus').doc(menuId).get();
    const menuData = menuDoc.data();
    
    // Group by institution and calculate totals
    const consolidated = projectionsSnapshot.docs.map(doc => {
      const projection = doc.data();
      return {
        institutionId: projection.institutionId,
        quantities: projection.quantities
      };
    });
    
    return { 
      success: true, 
      data: {
        menu: menuData,
        projections: consolidated
      }
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// ==================== MASTER DATA SERVICES ====================

export const getFoods = functions.https.onCall(async (data, context) => {
  try {
    const foodsSnapshot = await db.collection('foods')
      .orderBy('name')
      .get();
    
    const foods = foodsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return { success: true, data: foods };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

export const getSuppliers = functions.https.onCall(async (data, context) => {
  try {
    const suppliersSnapshot = await db.collection('suppliers')
      .orderBy('name')
      .get();
    
    const suppliers = suppliersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return { success: true, data: suppliers };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// ==================== DATABASE TRIGGERS ====================

export const onMenuCreate = functions.firestore
  .document('menus/{menuId}')
  .onCreate(async (snap, context) => {
    console.log('Nuevo menú creado:', context.params.menuId);
    return null;
  });

export const onMenuUpdate = functions.firestore
  .document('menus/{menuId}')
  .onUpdate(async (change, context) => {
    console.log('Menú actualizado:', context.params.menuId);
    return null;
  });

// ==================== SCHEDULED FUNCTIONS ====================

export const dailyCleanup = functions.pubsub
  .schedule('0 2 * * *')
  .timeZone('America/Bogota')
  .onRun(async (context) => {
    console.log('Ejecutando limpieza diaria');
    return null;
  });