export default {
    beforeMount(el, binding) {
        const scaleFactor = 1.00;
        const currentLocale = binding.instance?.$i18n?.locale;
        // if (currentLocale === 'my') {
        //     const titleElements = el.querySelectorAll('.title');
        //     titleElements.forEach(title => {
        //         title.style.top = `${49 * scaleFactorHeight}px`;    // Modifier la valeur de 'top'
        //         title.style.left = `${21 * scaleFactorWidth}px`;   // Modifier la valeur de 'left'
        //         title.style.width = `${651 * scaleFactorWidth}px`; // Modifier la valeur de 'width'
        //         title.style.height = `${44 * scaleFactorHeight}px`; // Modifier la valeur de 'height'
        //     });
        // }
        if (currentLocale === 'nl') {
            const titleSevenElements = el.querySelectorAll('#card10-text0');
            titleSevenElements.forEach(title => {
                title.style.fontSize = `${21 * scaleFactor}px`;  
            });
            const titleSevenBackElements = el.querySelectorAll('#card10-titleback-text0');
            titleSevenBackElements.forEach(title => {
                title.style.fontSize = `${21 * scaleFactor}px`;  
            });
            const titleFourElements = el.querySelectorAll('#card14-text0');
            titleFourElements.forEach(title => {
                title.style.fontSize = `${19 * scaleFactor}px`;  
            });
            const titleFourBackElements = el.querySelectorAll('#card14-titleback-text0');
            titleFourBackElements.forEach(title => {
                title.style.fontSize = `${19 * scaleFactor}px`;  
            });
        }
        
        if (currentLocale === 'pl') {
            const titleSevenElements = el.querySelectorAll('#card15-text0');
            titleSevenElements.forEach(title => {
                title.style.fontSize = `${21 * scaleFactor}px`;  
            });

            const titleSevenBackElements = el.querySelectorAll('#card15-titleback-text0');
            titleSevenBackElements.forEach(title => {
                title.style.fontSize = `${21 * scaleFactor}px`;  
            });

            const setOneElements = el.querySelectorAll('.set-one');
            setOneElements.forEach(title => {
                title.style.fontSize = `${11 * scaleFactor}px`;  
            });

            const setTwoElements = el.querySelectorAll('.set-two');
            setTwoElements.forEach(title => {
                title.style.fontSize = `${11 * scaleFactor}px`;  
            });


            const setThreeElements = el.querySelectorAll('.set-three');
            setThreeElements.forEach(title => {
                title.style.fontSize = `${11 * scaleFactor}px`;  
            });


            const setFourElements = el.querySelectorAll('.set-four');
            setFourElements.forEach(title => {
                title.style.fontSize = `${11 * scaleFactor}px`;  
            });


            
        }
        
    },
};