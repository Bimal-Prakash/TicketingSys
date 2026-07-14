export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          full_name: string | null;
          email: string | null;
          role: string | null;
          created_at: string | null;
        };
        Insert: {
          id: string;
          username?: string | null;
          full_name?: string | null;
          email?: string | null;
          role?: string | null;
          created_at?: string | null;
        };
        Update: {
          username?: string | null;
          full_name?: string | null;
          email?: string | null;
          role?: string | null;
          created_at?: string | null;
        };
        Relationships: [];
      };
      tickets: {
        Row: {
          id: string;
          ticket_no: string | null;
          title: string | null;
          description: string | null;
          priority: string | null;
          status: string | null;
          created_by: string | null;
          assigned_to: string | null;
          created_at: string | null;
          accepted_at: string | null;
          completed_at: string | null;
          updated_at: string | null;
          due_date: string | null;
          estimated_hours: number | null;
          deleted_at: string | null;
        };
        Insert: {
          id?: string;
          ticket_no?: string | null;
          title?: string | null;
          description?: string | null;
          priority?: string | null;
          status?: string | null;
          created_by?: string | null;
          assigned_to?: string | null;
          created_at?: string | null;
          accepted_at?: string | null;
          completed_at?: string | null;
          updated_at?: string | null;
          due_date?: string | null;
          estimated_hours?: number | null;
          deleted_at?: string | null;
        };
        Update: {
          ticket_no?: string | null;
          title?: string | null;
          description?: string | null;
          priority?: string | null;
          status?: string | null;
          created_by?: string | null;
          assigned_to?: string | null;
          created_at?: string | null;
          accepted_at?: string | null;
          completed_at?: string | null;
          updated_at?: string | null;
          due_date?: string | null;
          estimated_hours?: number | null;
          deleted_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "tickets_assigned_to_fkey";
            columns: ["assigned_to"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tickets_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
      completion_logs: {
        Row: {
          id: string;
          ticket_id: string | null;
          completed_by: string | null;
          comment: string | null;
          github_commit: string | null;
          github_pr: string | null;
          hours_taken: number | null;
          attachment_url: string | null;
          created_at: string | null;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          ticket_id?: string | null;
          completed_by?: string | null;
          comment?: string | null;
          github_commit?: string | null;
          github_pr?: string | null;
          hours_taken?: number | null;
          attachment_url?: string | null;
          created_at?: string | null;
          completed_at?: string | null;
        };
        Update: {
          ticket_id?: string | null;
          completed_by?: string | null;
          comment?: string | null;
          github_commit?: string | null;
          github_pr?: string | null;
          hours_taken?: number | null;
          attachment_url?: string | null;
          created_at?: string | null;
          completed_at?: string | null;
        };
        Relationships: [];
      };
      ticket_activity: {
        Row: {
          id: string;
          ticket_id: string | null;
          user_id: string | null;
          action: string | null;
          details: string | null;
          action_by_name: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          ticket_id?: string | null;
          user_id?: string | null;
          action?: string | null;
          details?: string | null;
          action_by_name?: string | null;
          created_at?: string | null;
        };
        Update: {
          ticket_id?: string | null;
          user_id?: string | null;
          action?: string | null;
          details?: string | null;
          action_by_name?: string | null;
          created_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
