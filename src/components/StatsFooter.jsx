import "./../styles/StatsFooter.css";

export default function StatsFooter({

    counts

}){

    const percentage=

        counts.all===0

        ?0

        :Math.round(

            (counts.done/counts.all)*100

        );

    return(

        <footer className="footer">

            <div className="progress">

                <div

                    className="progress-fill"

                    style={{

                        width:`${percentage}%`

                    }}

                />

            </div>

            <div className="footer-text">

                <strong>

                    {percentage}%

                </strong>

                Complete

            </div>

        </footer>

    );

}