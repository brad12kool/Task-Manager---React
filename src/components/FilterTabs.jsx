import "./../styles/FilterTabs.css";

export default function FilterTabs({

    filter,

    setFilter,

    counts

}){

    const tabs=[

        {
            key:"ALL",
            label:"All",
            count:counts.all
        },

        {
            key:"ACTIVE",
            label:"Active",
            count:counts.active
        },

        {
            key:"DONE",
            label:"Completed",
            count:counts.done
        }

    ];

    return(

        <div className="tabs">

            {

                tabs.map(tab=>

                    <button

                        key={tab.key}

                        className={
                            filter===tab.key
                            ? "tab active"
                            : "tab"
                        }

                        onClick={()=>setFilter(tab.key)}

                    >

                        {tab.label}

                        <span>

                            {tab.count}

                        </span>

                    </button>

                )

            }

        </div>

    );

}