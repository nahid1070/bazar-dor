
function TodaysDate() {

    // Getting Todays Dynamic Date
    const today = new Date();

    const fullBnDate = today.toLocaleDateString('bn-BD', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
        timeZone: 'Asia/Dhaka',
        second: 'numeric'
    })

    return (
        <div>
           <p className="text-sm text-base-content/60 font-light leading-3 -mt-1">
                {fullBnDate}
            </p>
        </div>
    );
}

export default TodaysDate