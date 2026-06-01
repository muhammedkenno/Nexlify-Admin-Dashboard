import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const activities = [
  {
    user: "Sara Ahmed",
    action: "قامت بشراء",
    target: "Wireless Headphones",
    time: "منذ دقيقتين",
    avatar: "SA"
  },
  {
    user: "Omar Khalid",
    action: "أضاف منتج جديد",
    target: "MacBook Pro M3",
    time: "منذ ١٥ دقيقة",
    avatar: "OK"
  },
  {
    user: "Nour Hassan",
    action: "حدثت معلوماتها",
    target: "البريد الإلكتروني",
    time: "منذ ساعة",
    avatar: "NH"
  },
  {
    user: "Mohammed Ali",
    action: "ألغى طلب",
    target: "ORD-7278",
    time: "منذ ٣ ساعات",
    avatar: "MA"
  },
];

export default function ActivityFeed() {
  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle>Activity Feed</CardTitle>
      </CardHeader>
      <CardContent>
        <div role="list" className="space-y-6">
          {activities.map((activity, index) => (
            <div key={index} role="listitem" className="flex gap-4">
              <Avatar aria-hidden="true">
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  {activity.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p>
                  <span className="font-medium">{activity.user}</span>{" "}
                  <span className="text-muted-foreground">{activity.action}</span>{" "}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}