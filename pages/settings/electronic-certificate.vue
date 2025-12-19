<template>
    <div class="py-5">
        <Sidebar />
        <div class="settings-container">
            <h2>Electronic Certificate</h2>

            <div v-if="userCertificate.user_certificates && ['ACTIVE', 'EXPIRED', 'REVOKED'].includes(userCertificate.user_certificates.status)" class="mb-10">
                <div class="certificate-card mt-5">
                    <div class="card-background">
                        <div class="onega-pattern"></div>
                        <div class="fingerprint"></div>
                    </div>

                    <div class="card-content">
                        <div class="card-header">
                            <div class="card-title">
                                Electronic certificate
                            </div>
                            <div class="status-container">
                                <span class="status-label">Status</span>
                                <span class="status-badge" :class="`status-badge--${userCertificate.user_certificates.status.toLowerCase()}`">
                                    <span class="status-dot" :class="`status-dot--${userCertificate.user_certificates.status.toLowerCase()}`"></span>
                                    {{ userCertificate.user_certificates.status }}
                                </span>
                            </div>
                        </div>

                        <h2 class="certificate-name">{{ userCertificate.name }}</h2>

                        <p class="expiry-date pt-4">
                            <template v-if="isCertificateActive">
                                <span class="expiry-date--active">Active</span> until {{ formatDateValidity(userCertificate.user_certificates.expires_at) }}
                            </template>
                            <template v-else-if="userCertificate.user_certificates.status == 'EXPIRED'">
                                <span class="expiry-date--expired">Expired</span> at {{ formatDateValidity(userCertificate.user_certificates.expires_at) }}
                            </template>
                            <template v-else-if="userCertificate.user_certificates.status == 'REVOKED'">
                                <span class="expiry-date--expired">Revoked</span> at {{ formatDateValidity(userCertificate.user_certificates.revoked_at) }}
                            </template>
                        </p>
                    </div>
                </div>

                <div v-if="userCertificate.user_certificates.status == 'ACTIVE'" class="certificate-details mt-5">
                    <div class="section">
                        <h2 class="section-title">Certificate Details</h2>
                        <div class="detail-row">
                            <span class="detail-label">Serial Number</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.cert_serial_number }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Valid From</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.issued_at }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Valid To</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.expires_at }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Remaining Days</span>
                            <span class="detail-value">
                                {{ calculateRemainingDays(userCertificate.user_certificates.expires_at) }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Signature Type LN</span>
                            <span class="detail-value">
                                SHA256-RSA
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Key Usage</span>
                            <span class="detail-value">
                                {{ formatKeyUsage(userCertificate.user_certificates.cert_key_usage) }}
                            </span>
                        </div>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Owner</h2>
                        <div class="detail-row">
                            <span class="detail-label">Common Name</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.cert_cn }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Organization Unit</span>
                            <span class="detail-value">
                                -
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Organization</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.cert_org }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Country</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.cert_country }}
                            </span>
                        </div>
                    </div>

                    <div class="section">
                        <h2 class="section-title">Issuer</h2>
                        <div class="detail-row">
                            <span class="detail-label">Common Name</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.issuer_cn }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Organization Unit</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.issuer_org_unit }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Organization</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.issuer_org }}
                            </span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Country</span>
                            <span class="detail-value">
                                {{ userCertificate.user_certificates.issuer_country }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else>
                <div id="no-certificate" class="no-certificate hidden mt-5">
                    <div class="no-certificate-icon">
                        📄
                    </div>
                    <h3>No Electronic Certificate</h3>
                    <p>You don't have an electronic certificate yet. Request one to start using digital signature features.</p>
                    <button class="btn-primary" @click="showCertificatePassphrase = !showCertificatePassphrase">Request Certificate</button>
                </div>
            </div>
        </div>

        <section id="dialog-wrapper">
            <vs-dialog v-model="showCertificatePassphrase">
                <template #header>
                    <h4 class="not-margin">
                        Certificate Passphrase
                    </h4>
                </template>

                <div class="con-form">
                    <div class="password-input-container" style="display: flex; align-items: center; gap: 1rem;">
                        <vs-input :type="showPassword ? 'text' : 'password'" v-model="certificatePassphrase" placeholder="Passphrase" class="passphrase-input w-100" style="flex: 1;"></vs-input>

                        <vs-switch v-model="showPassword">
                            <template #off>
                                Hide
                            </template>
                            <template #on>
                                Show
                            </template>
                        </vs-switch>
                    </div>

                    <div class="footer-dialog mt-2">
                        <button class="btn-primary w-100" @click="showLegalInformationDialog = !showLegalInformationDialog">Request</button>
                    </div>
                </div>
            </vs-dialog>

            <vs-dialog scroll overflow-hidden not-close auto-width v-model="showLegalInformationDialog">
                <template #header>
                    <h3>
                        Information Regarding Digital Certificates and Certificate Passphrase
                    </h3>
                </template>
                <div class="con-content legal-info">
                    <p>
                        This document provides important legal information and disclosures regarding the use of digital certificates, associated passphrases, and their application in digital signing within this application. By proceeding with a
                        digital
                        certificate request, utilizing the services provided, and performing digital signatures, you acknowledge and agree to the terms outlined below.
                    </p>

                    <h4 class="mt-3">What is a Digital Certificate?</h4>
                    <ul>
                        <li>
                            <b>Digital Certificate</b> (also known as a Public Key Certificate or Identity Certificate) is an electronic document used to prove the ownership of a public key. It functions much like a digital identity card, verifying
                            the
                            authenticity of an individual or entity online.
                        </li>
                        <li>
                            <b>Key components:</b>
                            <ul>
                                <li>Public Key: Used to encrypt data or verify digital signatures.</li>
                                <li>Identity Information: Details about the certificate holder (e.g., name, organization, email address).</li>
                                <li>Digital Signature of the Issuing Authority (CA): Verifies the certificate's authenticity.</li>
                                <li>Validity Period: The dates during which the certificate is valid.</li>
                                <li>Serial Number: A unique identifier for the certificate.</li>
                            </ul>
                        </li>
                        <li>
                            <b>Purposes:</b>
                            <ul>
                                <li>Authentication: Verifying the identity of parties involved.</li>
                                <li>Encryption: Securing data in transit.</li>
                                <li>Data Integrity: Confirming data has not been altered.</li>
                                <li>Non-repudiation: Providing proof of the origin of data.</li>
                            </ul>
                        </li>
                    </ul>

                    <h4 class="mt-3">Understanding and Protecting Your Passphrase</h4>
                    <ul>
                        <li>
                            <b>Importance:</b>
                            <ul>
                                <li>Protects your private key from unauthorized access.</li>
                                <li>Prevents impersonation and unauthorized signing.</li>
                                <li>Ensures legal validity of your digital signatures.</li>
                            </ul>
                        </li>
                        <li>
                            <b>Your Responsibilities:</b>
                            <ul>
                                <li><b>Confidentiality:</b> Do not share your passphrase with anyone. We will never ask for it.</li>
                                <li><b>Strength:</b> Use a strong, unique passphrase (12+ characters, mix of cases, numbers, symbols).</li>
                                <li><b>Memorization:</b> Memorize your passphrase or store it securely and encrypted.</li>
                                <li><b>Loss:</b> If you lose your passphrase, your certificate may become permanently inaccessible. We cannot recover it for you.</li>
                                <li><b>Compromise:</b> If you suspect compromise, immediately inform the Certificate Authority (CA) to revoke your certificate.</li>
                            </ul>
                        </li>
                    </ul>

                    <h4 class="mt-3">Your Consent and Responsibilities</h4>
                    <ul>
                        <li>You understand the nature and purpose of digital certificates, passphrases, and digital signatures.</li>
                        <li>You acknowledge responsibility for the security and confidentiality of your passphrase.</li>
                        <li>Your digital signature carries legal weight and signifies your intent to be bound by the signed document.</li>
                        <li>You agree to comply with all applicable laws and regulations regarding digital certificates and signatures.</li>
                        <li>The security and legal validity of your certificate and signatures depend on your passphrase and private key security.</li>
                    </ul>

                    <h4 class="mt-3">Role of This Application</h4>
                    <ul>
                        <li><b>No Passphrase Storage:</b> Your passphrase is never stored in our servers.</li>
                        <li><b>Private Key Security:</b> We use secure practices, but ultimate security relies on your passphrase.</li>
                        <li><b>Security Measures:</b> Industry-standard encryption and protocols are used.</li>
                        <li><b>No Legal Advice:</b> This information is not legal advice. Consult a legal professional for guidance.</li>
                        <li><b>Limited Liability:</b> We are not responsible for:
                            <ul>
                                <li>Your failure to protect your passphrase.</li>
                                <li>Unauthorized use due to passphrase compromise.</li>
                                <li>Inability to access your private key due to a forgotten passphrase.</li>
                                <li>Legal enforceability of signatures in certain jurisdictions.</li>
                            </ul>
                        </li>
                    </ul>

                    <p class="mt-4">
                        <b>By proceeding, you indicate that you have read, understood, and agreed to this legal statement.</b>
                        <vs-checkbox v-model="agreeChecked">
                            I have read and agree to this statement
                        </vs-checkbox>
                    </p>
                </div>
                <template #footer>
                    <div class="footer-dialog">
                        <button class="btn-primary w-100 mb-2" @click="requestElectronicCertificate" :disabled="!agreeChecked">Proceed</button>
                    </div>
                </template>
            </vs-dialog>
        </section>
    </div>
</template>

<script>
import { mapState } from "vuex";
import Sidebar from "../../components/Settings/SettingsSidebar.vue";

export default {
    name: 'ElectronicCertificateSettings',
    components: {
        Sidebar
    },
    mounted() {
        this.getUserElectronicCertificate()
    },
    computed: {
        ...mapState("settings", ["userCertificate"])
    },
    data() {
        return {
            showCertificatePassphrase: false,
            showPassword: false,
            certificatePassphrase: "",
            showLegalInformationDialog: false,
            agreeChecked: false,
            isCertificateActive: false,
        }
    },
    methods: {
        async getUserElectronicCertificate() {
            const loading = this.$vs.loading({ text: "Loading...", color: "#079FB7" });
            try {
                await this.$store.dispatch("settings/getUserCertificate");
            } catch (error) {
                this.$vs.notification({
                    color: "danger",
                    title: "Failed to Load Certificate",
                    text: error?.message || "Could not load electronic certificate.",
                    duration: 5000
                });
            } finally {
                loading.close();
            }
        },
        async requestElectronicCertificate() {
            const loading = this.$vs.loading({ text: "Loading...", color: "#079FB7" });
            try {
                await this.$store.dispatch("settings/requestUserCertificate", { passphrase: this.certificatePassphrase });
                this.resetCertificateDialog();
            } catch (error) {
                this.$vs.notification({
                    color: "danger",
                    title: "Request Failed",
                    text: error?.message || "Failed to request electronic certificate.",
                    duration: 5000
                });
            } finally {
                loading.close();
            }
        },
        resetCertificateDialog() {
            this.showCertificatePassphrase = false;
            this.showPassword = false;
            this.certificatePassphrase = "";
            this.showLegalInformationDialog = false;
            this.agreeChecked = false;
        },
        formatDateValidity(dateStr) {
            if (!dateStr) return "";
            const date = new Date(dateStr);
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return date.toLocaleDateString('en-US', options);
        },
        calculateRemainingDays(expires_at) {
            if (!expires_at) return "-";
            const expiresDate = new Date(expires_at.replace(' ', 'T'));
            const now = new Date();
            const diffMs = expiresDate - now;
            const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
            return diffDays > 0 ? diffDays + " Days" : "Expired";
        },
        formatKeyUsage(key_usage) {
            if (!key_usage)
                return "";

            const usageMap = {
                digital_signature: "Digital Signature",
                content_commitment: "Non Repudiation",
                key_encipherment: "Key Encipherment",
                data_encipherment: "Data Encipherment",
                key_agreement: "Key Agreement",
                key_cert_sign: "Certificate Signing",
                crl_sign: "CRL Signing",
                encipher_only: "Encipher Only",
                decipher_only: "Decipher Only"
            };

            return key_usage.split(',').map(k => usageMap[k.trim()] || k.trim()).join(', ');
        }
    },
    watch: {
        userCertificate: {
            immediate: true,
            handler(useCert) {
                if (useCert.user_certificates && useCert.user_certificates.status == 'REVOKED') {
                    this.isCertificateActive = false;
                } else {
                    if (useCert && useCert.user_certificates && useCert.user_certificates.expires_at) {
                        const now = new Date();
                        const expiresAt = new Date(useCert.user_certificates.expires_at);
                        this.isCertificateActive = expiresAt > now;
                    } else {
                        this.isCertificateActive = false;
                    }
                }
            }
        }
    }
}
</script>

<style scoped>
.settings-container {
    margin-left: 285px;
    padding-top: 35px;
    padding-left: 10rem;
    padding-right: 10rem;
}

.certificate-card {
    background: white;
    border-radius: 12px;
    border: 1.5px solid #e5e7eb;
    padding: 24px;
    width: 100%;
    box-shadow: 0 1px 1px 0 rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.card-title {
    color: #fff;
    background-color: #079FB7;
    font-size: 14px;
    font-weight: 500;
    padding: 4px 16px;
    border-radius: 8px;
    display: inline-block;
    letter-spacing: 0.5px;
    box-shadow: 0 2px 8px 0 rgba(7, 159, 183, 0.10);
}

.status-container {
    display: flex;
    align-items: center;
    gap: 8px;
}

.status-label {
    color: #6b7280;
    font-size: 14px;
    font-weight: 500;
}

.status-badge {
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6px;
}

.status-badge--active {
    background-color: #dcfce7;
    color: #16a34a;
}

.status-badge--expired,
.status-badge--revoked {
    background-color: #fee2e2;
    color: #dc2626;
}

.status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
}

.status-dot--active {
    background-color: #16a34a;
}

.status-dot--expired,
.status-dot--revoked {
    background-color: #dc2626;
}

.certificate-name {
    color: #111827;
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 32px;
}

.expiry-date {
    color: #6b7280;
    font-size: 14px;
    font-weight: 500;
}

.expiry-date--active {
    color: #16a34a;
}

.expiry-date--expired {
    color: #dc2626;
}

.card-background {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 0;
}

.onega-pattern {
    position: absolute;
    top: 0;
    left: 0;
    width: 60%;
    height: 150%;
    opacity: 0.13;
    background-image: url(~@/assets/images/settings/onega-pattern.png);
    background-repeat: no-repeat;
    background-position: center left;
    background-size: cover;
    mask: linear-gradient(to right, black 0%, black 70%, transparent 100%);
    -webkit-mask: linear-gradient(to right, black 0%, black 70%, transparent 100%);
}

.fingerprint {
    position: absolute;
    bottom: -15%;
    right: -1%;
    width: 120px;
    height: 120px;
    opacity: 0.1;
    background-image: url(~@/assets/images/settings/fingerprint.svg);
    background-size: contain;
}

.card-content {
    position: relative;
    z-index: 1;
}

/* Fallback decorative elements if images aren't available */
.onega-pattern::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
    border-radius: 12px;
    opacity: 0.1;
}

.fingerprint::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    opacity: 0.1;
}

@media (max-width: 640px) {
    .certificate-card {
        padding: 20px;
        margin: 0 10px;
    }

    .card-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
    }

    .certificate-name {
        font-size: 18px;
        margin-bottom: 24px;
    }

    .onega-pattern,
    .fingerprint {
        display: none;
    }
}

.certificate-details {
    width: 100%;
    margin: 0 auto;
    background: white;
    border-radius: 12px;
    border: 1px solid #e5e7eb;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
    overflow: hidden;
}

.section {
    padding: 1.5rem 2rem;
}

.section:not(:first-child) {
    border-top: 1px solid #f3f4f6;
}

.section-title {
    font-size: 18px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 1.5rem;
}

.detail-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 0.75rem 0;
}

.detail-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.detail-row:first-child {
    padding-top: 0;
}

.detail-label {
    color: #6b7280;
    font-size: 14px;
    font-weight: 500;
    flex-shrink: 0;
    width: 140px;
}

.detail-value {
    color: #111827;
    font-size: 14px;
    font-weight: 500;
    text-align: right;
    flex: 1;
    word-break: break-all;
    line-height: 1.4;
}

@media (max-width: 768px) {
    body {
        padding: 1rem;
    }

    .section {
        padding: 1rem 1.5rem;
    }

    .detail-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.25rem;
    }

    .detail-label {
        width: auto;
    }

    .detail-value {
        text-align: left;
        margin-top: 0.25rem;
    }

    .detail-value.code {
        font-size: 12px;
        padding: 4px 8px;
    }
}

@media (max-width: 480px) {
    .section-title {
        font-size: 16px;
    }

    .detail-label,
    .detail-value {
        font-size: 13px;
    }
}

.no-certificate {
    border: 1.5px solid #e5e7eb;
    border-radius: 8px;
    box-shadow: 0 1px 1px 0 rgba(0, 0, 0, 0.1);
    text-align: center;
    padding: 3rem 2rem;
}

.no-certificate-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 1.5rem;
    background: #f3f4f6;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    color: #9ca3af;
}

.no-certificate h3 {
    font-size: 18px;
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.5rem;
}

.no-certificate p {
    color: #6b7280;
    margin-bottom: 2rem;
    line-height: 1.5;
}

.btn-primary {
    background-color: #079FB7;
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.2s;
}

.btn-primary:hover:not(:disabled) {
    background-color: #067a91;
    cursor: pointer;
}
</style>
