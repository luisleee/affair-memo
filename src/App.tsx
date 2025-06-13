import { TabItem } from "./components/TabItem";
import { Tabs } from "./components/Tabs";
import { MainTab } from "./MainTab";
import { MusicsTab } from "./MusicsTab";
import { PersonsTab } from "./PersonsTab";
import { PlacesTab } from "./PlacesTab";
import { TimeTagsTab } from "./TimeTagsTab";

function App() {
    return (
        <>
            <div className="h-screen w-screen">
                <Tabs>
                    <TabItem label="主要">
                        <MainTab />
                    </TabItem>
                    <TabItem label="时间节点">
                        <TimeTagsTab />
                    </TabItem>
                    <TabItem label="人物志">
                        <PersonsTab />
                    </TabItem>
                    <TabItem label="曲目">
                        <MusicsTab />
                    </TabItem>
                    <TabItem label="地点">
                        <PlacesTab />
                    </TabItem>
                </Tabs>
            </div>
        </>
    );
}

export default App;
