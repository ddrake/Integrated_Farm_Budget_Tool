    function scaleUpPercents() {
        document.querySelector("#id-farmcropform").reset();
        const matches = document.querySelectorAll(".percent");
        matches.forEach((fld) => {
            fld.value = +(parseFloat(fld.value)*100).toFixed(2);
        })
    }

    const listener = function (e) {
      e.preventDefault();
    };

    function lockcheckbox(cb) {
      cb.addEventListener("click", listener);
    }

    function unlockcheckbox(cb) {
      cb.removeEventListener("click", listener);
    }

    function updateBaseCoverageLevels(value) {
        let options = '<option value="">--------</option>\n';
        if (value !== '') {
            let farmlevels = [['0.5','50%'],['0.55','55%'],['0.6','60%'],['0.65','65%'],
                              ['0.7','70%'],['0.75','75%'],['0.8','80%'],['0.85','85%']];
            let ctylevels = [['0.7','70%'],['0.75','75%'],['0.8','80%'],['0.85','85%'],
                             ['0.9','90%']];
            let levels = value === '0' ? ctylevels : farmlevels;
            levels.forEach(opt => {
                options += `<option value=${opt[0]}>${opt[1]}</option>\n` 
            });
        }
        document.getElementById("base_coverage_level").innerHTML = options;
    }

    function manageScoAndProtFactor(value, crop_year) {
        let icropyear = parseInt(crop_year, 10)
        if (value !== '') {
            let scouse = document.getElementById("id_sco_use")
            let ecouse = document.getElementById("id_eco_use")
            let prot = document.getElementById("id_prot_factor")
            if (value === '0') {
                ecouse.checked = false;
                if (icropyear < 2026) {
                  scouse.checked = false;
                  lockcheckbox(scouse)
                }
                lockcheckbox(ecouse)
                prot.removeAttribute('disabled', '')
            } else {
                unlockcheckbox(scouse)
                if (icropyear >= 2027) {
                  unlockcheckbox(ecouse)
                }
                prot.value = '100';
                prot.setAttribute('disabled', '')
            }
        }
    }

    function lockAllInputs(lock, old_crop_year) {
        if (lock && old_crop_year) {
            document.getElementById("id_planted_acres").setAttribute('disabled', '')
            document.getElementById("ins_practice").setAttribute('disabled', '')
            document.getElementById("id_rate_yield").setAttribute('disabled', '')
            document.getElementById("id_adj_yield").setAttribute('disabled', '')
            document.getElementById("subcounty").setAttribute('disabled', '')
            document.getElementById("id_appr_yield").setAttribute('disabled', '')
            let ql = document.getElementById("id_ql")
            lockcheckbox(ql)
            let ta = document.getElementById("id_ta")
            lockcheckbox(ta)
            let ya = document.getElementById("id_ya")
            lockcheckbox(ya)
            let yc = document.getElementById("id_yc")
            lockcheckbox(yc)
            let ye = document.getElementById("id_ye")
            lockcheckbox(ye)
        } else {
            // we need to re-enable these before updating the form or the values will be cleared
            document.getElementById("id_planted_acres").removeAttribute('disabled')
            document.getElementById("ins_practice").removeAttribute('disabled')
            document.getElementById("id_rate_yield").removeAttribute('disabled')
            document.getElementById("id_adj_yield").removeAttribute('disabled')
            document.getElementById("subcounty").removeAttribute('disabled')
            document.getElementById("id_appr_yield").removeAttribute('disabled')
        }
    }
