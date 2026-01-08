import { useState } from "react";
import { motion } from "framer-motion";
import { Users, BookOpen, HelpCircle, FileText, Plus, Pencil, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("users");

  const { data: users } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const { data: profiles } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });
      return profiles || [];
    },
  });

  const { data: modules } = useQuery({
    queryKey: ["admin-modules"],
    queryFn: async () => {
      const { data } = await supabase
        .from("course_modules")
        .select("*")
        .order("order_index", { ascending: true });
      return data || [];
    },
  });

  const { data: questions } = useQuery({
    queryKey: ["admin-questions"],
    queryFn: async () => {
      const { data } = await supabase
        .from("interview_questions")
        .select("*")
        .order("created_at", { ascending: false });
      return data || [];
    },
  });

  const { data: passages } = useQuery({
    queryKey: ["admin-passages"],
    queryFn: async () => {
      const { data } = await supabase
        .from("reading_passages")
        .select("*")
        .order("created_at", { ascending: false });
      return data || [];
    },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Manage users, content, and course materials
        </p>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="surface-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{users?.length || 0}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="surface-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-accent/10">
                <BookOpen className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{modules?.length || 0}</p>
                <p className="text-sm text-muted-foreground">Modules</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="surface-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-success/10">
                <HelpCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{questions?.length || 0}</p>
                <p className="text-sm text-muted-foreground">Questions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="surface-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-warning/10">
                <FileText className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{passages?.length || 0}</p>
                <p className="text-sm text-muted-foreground">Passages</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Management Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="users" className="gap-2">
            <Users className="h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="modules" className="gap-2">
            <BookOpen className="h-4 w-4" />
            Modules
          </TabsTrigger>
          <TabsTrigger value="questions" className="gap-2">
            <HelpCircle className="h-4 w-4" />
            Questions
          </TabsTrigger>
          <TabsTrigger value="passages" className="gap-2">
            <FileText className="h-4 w-4" />
            Passages
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card className="surface-card">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>View and manage all registered users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users?.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{user.full_name || "Unnamed User"}</p>
                      <p className="text-sm text-muted-foreground">
                        Joined {new Date(user.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant="secondary">Student</Badge>
                  </div>
                ))}
                {(!users || users.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">
                    No users registered yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modules">
          <Card className="surface-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Course Modules</CardTitle>
                <CardDescription>Manage your course structure</CardDescription>
              </div>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Module
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {modules?.map((module) => (
                  <div
                    key={module.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{module.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {module.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge>{module.difficulty}</Badge>
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {(!modules || modules.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">
                    No modules created yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="questions">
          <Card className="surface-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Interview Questions</CardTitle>
                <CardDescription>Manage practice questions</CardDescription>
              </div>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Question
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {questions?.map((question) => (
                  <div
                    key={question.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1 mr-4">
                      <p className="font-medium line-clamp-1">{question.question}</p>
                      <p className="text-sm text-muted-foreground">
                        {question.category || "Uncategorized"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{question.difficulty}</Badge>
                      <Badge>{question.source}</Badge>
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {(!questions || questions.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">
                    No questions added yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="passages">
          <Card className="surface-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Reading Passages</CardTitle>
                <CardDescription>Manage reading practice content</CardDescription>
              </div>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Passage
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {passages?.map((passage) => (
                  <div
                    key={passage.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1 mr-4">
                      <p className="font-medium">{passage.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {passage.content.substring(0, 100)}...
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{passage.difficulty}</Badge>
                      <Badge>{passage.source}</Badge>
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {(!passages || passages.length === 0) && (
                  <p className="text-muted-foreground text-center py-8">
                    No passages added yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
