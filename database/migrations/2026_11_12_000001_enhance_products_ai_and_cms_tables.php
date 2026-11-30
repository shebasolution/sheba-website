<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Dedicated Products Table
        if (! Schema::hasTable('products')) {
            Schema::create('products', function (Blueprint $table) {
                $table->id();
                $table->string('slug')->unique();
                $table->string('name');
                $table->string('tagline');
                $table->text('description');
                $table->string('category')->default('Enterprise')->index();
                $table->string('image_url')->nullable();
                $table->json('gallery')->nullable();
                $table->json('features')->nullable();
                $table->json('highlights')->nullable();
                $table->string('external_url')->nullable();
                $table->boolean('is_featured')->default(true)->index();
                $table->boolean('is_published')->default(true)->index();
                $table->integer('sort_order')->default(0)->index();
                $table->string('meta_title')->nullable();
                $table->text('meta_description')->nullable();
                $table->timestamps();
            });
        }

        // 2. Published Announcements Table
        if (! Schema::hasTable('announcements')) {
            Schema::create('announcements', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('slug')->unique();
                $table->text('summary');
                $table->longText('content')->nullable();
                $table->string('badge')->nullable();
                $table->string('link_url')->nullable();
                $table->boolean('is_published')->default(true)->index();
                $table->timestamp('published_at')->nullable();
                $table->timestamp('expires_at')->nullable();
                $table->integer('sort_order')->default(0)->index();
                $table->timestamps();
            });
        }

        // 3. Approved AI Knowledge Sources Table (RAG Corpus)
        if (! Schema::hasTable('ai_knowledge_sources')) {
            Schema::create('ai_knowledge_sources', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('category')->default('general')->index();
                $table->longText('content');
                $table->string('source_type')->default('manual');
                $table->json('keywords')->nullable();
                $table->boolean('is_approved')->default(true)->index();
                $table->boolean('is_active')->default(true)->index();
                $table->integer('priority')->default(0)->index();
                $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
                $table->timestamps();
            });
        }

        // 4. Enhance Leads Table with source, consent, AI session link & follow-up status
        Schema::table('leads', function (Blueprint $table) {
            if (! Schema::hasColumn('leads', 'source')) {
                $table->string('source')->default('website')->after('type')->index();
            }
            if (! Schema::hasColumn('leads', 'chat_session_id')) {
                $table->foreignId('chat_session_id')->nullable()->after('assigned_to')->constrained('chat_sessions')->nullOnDelete();
            }
            if (! Schema::hasColumn('leads', 'consent_given')) {
                $table->boolean('consent_given')->default(false)->after('ip_address');
            }
            if (! Schema::hasColumn('leads', 'consent_given_at')) {
                $table->timestamp('consent_given_at')->nullable()->after('consent_given');
            }
            if (! Schema::hasColumn('leads', 'follow_up_status')) {
                $table->string('follow_up_status')->default('pending')->after('status')->index();
            }
        });

        // 5. Enhance Chat Sessions Table
        Schema::table('chat_sessions', function (Blueprint $table) {
            if (! Schema::hasColumn('chat_sessions', 'visitor_company')) {
                $table->string('visitor_company')->nullable()->after('visitor_phone');
            }
            if (! Schema::hasColumn('chat_sessions', 'interested_item')) {
                $table->string('interested_item')->nullable()->after('visitor_company');
            }
            if (! Schema::hasColumn('chat_sessions', 'last_message_at')) {
                $table->timestamp('last_message_at')->nullable()->after('ip_address')->index();
            }
            if (! Schema::hasColumn('chat_sessions', 'message_count')) {
                $table->integer('message_count')->default(0)->after('last_message_at');
            }
            if (! Schema::hasColumn('chat_sessions', 'status')) {
                $table->string('status')->default('active')->after('message_count')->index();
            }
        });

        // 6. Enhance Chat Messages Table for RAG citations & provider diagnostics
        Schema::table('chat_messages', function (Blueprint $table) {
            if (! Schema::hasColumn('chat_messages', 'sources')) {
                $table->json('sources')->nullable()->after('metadata');
            }
            if (! Schema::hasColumn('chat_messages', 'provider')) {
                $table->string('provider')->nullable()->after('sources');
            }
            if (! Schema::hasColumn('chat_messages', 'is_error')) {
                $table->boolean('is_error')->default(false)->after('provider')->index();
            }
            if (! Schema::hasColumn('chat_messages', 'error_message')) {
                $table->text('error_message')->nullable()->after('is_error');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasIndex('chat_messages', ['is_error'])) {
            Schema::table('chat_messages', function (Blueprint $table) {
                $table->dropIndex(['is_error']);
            });
        }
        Schema::table('chat_messages', function (Blueprint $table) {
            foreach (['error_message', 'is_error', 'provider', 'sources'] as $col) {
                if (Schema::hasColumn('chat_messages', $col)) {
                    $table->dropColumn($col);
                }
            }
        });

        foreach (['last_message_at', 'status'] as $indexedCol) {
            if (Schema::hasIndex('chat_sessions', [$indexedCol])) {
                Schema::table('chat_sessions', function (Blueprint $table) use ($indexedCol) {
                    $table->dropIndex([$indexedCol]);
                });
            }
        }
        Schema::table('chat_sessions', function (Blueprint $table) {
            foreach (['status', 'message_count', 'last_message_at', 'interested_item', 'visitor_company'] as $col) {
                if (Schema::hasColumn('chat_sessions', $col)) {
                    $table->dropColumn($col);
                }
            }
        });

        Schema::table('leads', function (Blueprint $table) {
            if (Schema::hasColumn('leads', 'chat_session_id')) {
                $table->dropConstrainedForeignId('chat_session_id');
            }
        });
        foreach (['source', 'follow_up_status'] as $indexedCol) {
            if (Schema::hasIndex('leads', [$indexedCol])) {
                Schema::table('leads', function (Blueprint $table) use ($indexedCol) {
                    $table->dropIndex([$indexedCol]);
                });
            }
        }
        Schema::table('leads', function (Blueprint $table) {
            foreach (['follow_up_status', 'consent_given_at', 'consent_given', 'source'] as $col) {
                if (Schema::hasColumn('leads', $col)) {
                    $table->dropColumn($col);
                }
            }
        });

        Schema::dropIfExists('ai_knowledge_sources');
        Schema::dropIfExists('announcements');
        Schema::dropIfExists('products');
    }
};
