import { Document, Page, Text, View, StyleSheet, Image, Font } from "@react-pdf/renderer";
import { DOC_TYPE_LABELS, formatDate, formatMoney } from "@/lib/utils";
import { computeTotals } from "@/lib/invoice-calc";
import type { Client, Document as Doc, DocumentItem, User } from "@prisma/client";

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: "Helvetica", color: "#1f2937" },
  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 24 },
  logo: { width: 80, height: 80, objectFit: "contain", marginBottom: 8 },
  companyName: { fontSize: 14, fontWeight: 700, marginBottom: 2 },
  muted: { color: "#6b7280" },
  title: { fontSize: 18, fontWeight: 700, marginBottom: 4 },
  section: { marginBottom: 20 },
  label: { fontSize: 8, textTransform: "uppercase", color: "#9ca3af", marginBottom: 2 },
  table: { marginTop: 10 },
  tableHeaderRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingBottom: 6,
    marginBottom: 6,
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  colDesc: { flex: 4 },
  colQty: { flex: 1, textAlign: "right" },
  colPrice: { flex: 1.5, textAlign: "right" },
  colTotal: { flex: 1.5, textAlign: "right" },
  thText: { fontSize: 8, textTransform: "uppercase", color: "#9ca3af" },
  totalsBox: { marginTop: 10, alignSelf: "flex-end", width: 200 },
  totalsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  totalsFinal: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingTop: 6,
    fontWeight: 700,
    fontSize: 12,
  },
  footer: { marginTop: 30, fontSize: 8, color: "#9ca3af" },
});

type FullDocument = Doc & {
  client: Client;
  user: User;
  items: DocumentItem[];
};

export function InvoicePDF({ doc }: { doc: FullDocument }) {
  const { subtotal, taxAmount, total } = computeTotals(doc.items, doc.taxRate);
  const brandColor = doc.user.brandColor || "#2563eb";

  return (
    <Document title={`${DOC_TYPE_LABELS[doc.type]} ${doc.number}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            {doc.user.companyLogoUrl ? (
              <Image src={doc.user.companyLogoUrl} style={styles.logo} />
            ) : null}
            <Text style={styles.companyName}>{doc.user.companyName || doc.user.name}</Text>
            {doc.user.companyAddress && (
              <Text style={styles.muted}>{doc.user.companyAddress}</Text>
            )}
            {doc.user.companyEmail && <Text style={styles.muted}>{doc.user.companyEmail}</Text>}
            {doc.user.companyPhone && <Text style={styles.muted}>{doc.user.companyPhone}</Text>}
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={[styles.title, { color: brandColor }]}>
              {DOC_TYPE_LABELS[doc.type]}
            </Text>
            <Text style={styles.muted}>N° {doc.number}</Text>
            <Text style={styles.muted}>Émis le {formatDate(doc.issueDate)}</Text>
            {doc.dueDate && <Text style={styles.muted}>Échéance {formatDate(doc.dueDate)}</Text>}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Facturé à</Text>
          <Text style={{ fontWeight: 700 }}>{doc.client.name}</Text>
          {doc.client.address && <Text style={styles.muted}>{doc.client.address}</Text>}
          {doc.client.email && <Text style={styles.muted}>{doc.client.email}</Text>}
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.colDesc, styles.thText]}>Description</Text>
            <Text style={[styles.colQty, styles.thText]}>Qté</Text>
            <Text style={[styles.colPrice, styles.thText]}>Prix unit.</Text>
            <Text style={[styles.colTotal, styles.thText]}>Total</Text>
          </View>
          {doc.items.map((item) => (
            <View style={styles.tableRow} key={item.id}>
              <Text style={styles.colDesc}>{item.description}</Text>
              <Text style={styles.colQty}>{item.quantity}</Text>
              <Text style={styles.colPrice}>{formatMoney(item.unitPrice, doc.currency)}</Text>
              <Text style={styles.colTotal}>
                {formatMoney(item.quantity * item.unitPrice, doc.currency)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.totalsBox}>
          <View style={styles.totalsRow}>
            <Text style={styles.muted}>Sous-total</Text>
            <Text>{formatMoney(subtotal, doc.currency)}</Text>
          </View>
          <View style={styles.totalsRow}>
            <Text style={styles.muted}>TVA ({doc.taxRate}%)</Text>
            <Text>{formatMoney(taxAmount, doc.currency)}</Text>
          </View>
          <View style={styles.totalsFinal}>
            <Text>Total</Text>
            <Text>{formatMoney(total, doc.currency)}</Text>
          </View>
        </View>

        {doc.notes && (
          <View style={{ marginTop: 24 }}>
            <Text style={styles.label}>Notes</Text>
            <Text>{doc.notes}</Text>
          </View>
        )}

        {doc.terms && <Text style={styles.footer}>{doc.terms}</Text>}
      </Page>
    </Document>
  );
}
