$raw = Get-Content "public\souharda\workforce.json" -Encoding UTF8 | ConvertFrom-Json

$kSl     = "\u0C95\u0CCD\u0CB0.\u0CB8\u0C82"
$kName   = "\u0CB8\u0CBF\u0CAC\u0CCD\u0CAC\u0C82\u0CA6\u0CBF\u0CAF \u0CB9\u0CC6\u0CB8\u0CB0\u0CC1"
$kDesig  = "\u0CB9\u0CC1\u0CA6\u0CCD\u0CA6\u0CC6"
$kDept   = "\u0CB5\u0CBF\u0CAD\u0CBE\u0C97"
$kMobile = "\u0CB8\u0CBF\u0CAF\u0CC1\u0C9C\u0CBF \u0BAE\u0CCA\u0CAC\u0CC8\u0CB2\u0CCD"
$kEmail  = "\u0C95\u0C9B\u0CC7\u0CB0\u0CBF \u0C87-\u0CAE\u0CC7\u0CB2\u0CCD"

$officeKn = [System.Text.RegularExpressions.Regex]::Unescape("\u0CAE\u0CC1\u0C96\u0CCD\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF")
$officeEn = "Head Office"

$officeMap = @{
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0C9F\u0CBE\u0CB8\u0CCD\u0C95\u0CCD \u0CAA\u0CCB\u0CB0\u0CCD\u0CB8\u0CCD \u0CB5\u0CBF\u0CAD\u0CBE\u0C97")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0C9F\u0CBE\u0CB8\u0CCD\u0C95\u0CCD \u0CAB\u0CCB\u0CB0\u0CCD\u0CB8\u0CCD \u0CB5\u0CBF\u0CAD\u0CBE\u0C97"), "Task Force Division")
    ([System.Text.RegularExpressions.Regex]::Unescape("441 \u0CA8\u0CCD\u0CAF\u0CBE\u0CAF\u0CBE\u0CB2\u0CAF-080-23449933-34 441court@souharda.coop")) = @([System.Text.RegularExpressions.Regex]::Unescape("441 \u0CA8\u0CCD\u0CAF\u0CBE\u0CAF\u0CBE\u0CB2\u0CAF (\u0CAC\u0CC6\u0C82\u0C97\u0CB3\u0CC2\u0CB0\u0CC1 \u0CA6\u0CBE\u0CB5\u0CBE \u0CAA\u0C82\u0C9A\u0CBE\u0CAF\u0CBF\u0CA4\u0CBF \u0CA8\u0CCD\u0CAF\u0CBE\u0CAF\u0CBE\u0CB2\u0CAF)"), "Bengaluru Arbitration Court")
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0C95\u0CC7\u0C82\u0CA6\u0CCD\u0CB0 \u0C95\u0C9B\u0CC7\u0CB0\u0CBF \u0CB5\u0CBF\u0CAD\u0CBE\u0C97\u0C97\u0CB3 \u0C87\u0CAE\u0CC7\u0CB2\u0CCD\u200C \u0CB5\u0CBF\u0CB5\u0CB0\u0C97\u0CB3\u0CC1")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0C95\u0CC7\u0C82\u0CA6\u0CCD\u0CB0 \u0C95\u0C9B\u0CC7\u0CB0\u0CBF \u0CB5\u0CBF\u0CAD\u0CBE\u0C97\u0C97\u0CB3 \u0C87\u0CAE\u0CC7\u0CB2\u0CCD\u200C \u0CB5\u0CBF\u0CB5\u0CB0\u0C97\u0CB3\u0CC1"), "Department Emails")
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0CAC\u0CC6\u0CB3\u0C97\u0CBE\u0CB5\u0CBF \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF -08312401551 dobgm@souharda.ccop")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0CAC\u0CC6\u0CB3\u0C97\u0CBE\u0CB5\u0CBF \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF"), "Belagavi Regional Office")
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0CAC\u0CC6\u0CB3\u0C97\u0CBE\u0CB5\u0CBF \u0CA6\u0CBE\u0CB5\u0CBE \u0CAA\u0C82\u0C9A\u0CBE\u0CAF\u0CBF\u0CA4\u0CBF \u0CA8\u0CCD\u0CAF\u0CBE\u0CAF\u0CBE\u0CB2\u0CAF")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0CAC\u0CC6\u0CB3\u0C97\u0CBE\u0CB5\u0CBF \u0CA6\u0CBE\u0CB5\u0CBE \u0CAA\u0C82\u0C9A\u0CBE\u0CAF\u0CBF\u0CA4\u0CBF \u0CA8\u0CCD\u0CAF\u0CBE\u0CAF\u0CBE\u0CB2\u0CAF"), "Belagavi Arbitration Court")
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0C95\u0CB2\u0CAC\u0CC1\u0CB0\u0C97\u0CBF \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF - 08472-270222 glbdo@souharda.coop")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0C95\u0CB2\u0CAC\u0CC1\u0CB0\u0C97\u0CBF \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF"), "Kalaburagi Regional Office")
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0CAC\u0CC6\u0C82\u0C97\u0CB3\u0CC2\u0CB0\u0CC1 \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF - 080-23525546 bgudo@souharda.coop")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0CAC\u0CC6\u0C82\u0C97\u0CB3\u0CC2\u0CB0\u0CC1 \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF"), "Bengaluru Regional Office")
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0CAE\u0CC8\u0CB8\u0CC2\u0CB0\u0CC1 \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF - 0821-2332299 mysdo@souharda.coop")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0CAE\u0CC8\u0CB8\u0CC2\u0CB0\u0CC1 \u0CAA\u0CCD\u0CB0\u0CBE\u0C82\u0CA4\u0CC0\u0CAF \u0C95\u0C9B\u0CC7\u0CB0\u0CBF"), "Mysuru Regional Office")
    ([System.Text.RegularExpressions.Regex]::Unescape("\u0CB8\u0CB2\u0CB9\u0CC6\u0C97\u0CBE\u0CB0\u0CB0\u0CC1")) = @([System.Text.RegularExpressions.Regex]::Unescape("\u0CB8\u0CB2\u0CB9\u0CC6\u0C97\u0CBE\u0CB0\u0CB0\u0CC1"), "Consultants")
}

$namesEn = @(
    "Sharanagouda G. Patil","Narayana Hegde","Rajashekhar H.","Suryakantha Ryakale","Shivakumar Biradar",
    "Rajendra Rao Shinde H.","Sindhu C.T.","Kavitha R.","Priyanka Y.T.","Babu Pathan",
    "Anitha","Kushal H.M.","Shankar S.","Divya T.","Savitha N.E.",
    "Vinod H.A.","Yadunandan S.","Anandaray","Santhosh H.J.","Shridevi",
    "Vijayashri P.","Navya H.S.","Renuka M.V.","Harshaprabha B.R.","Prameela M.B.",
    "Vishwanath M.","Aishwarya","Sunil Kumar","Raviraj S.","Murali K.C.",
    "Revanarao","Sumanth","Manya Naik","Raghu N.","Madhu K.C.",
    "Sharanagouda","Shivakumar D.J.","Ganesh G.",
    "Shobha R.","Gangaram Saggu Kolapte","Mahanthappa S.M.","Anil Kumar","Suma S.","Kaveri Rachayya Ganachari",
    "Chandrashekharaiah M.","Naveen M.","Manohar Reddy","Vinod K.C.","Shridhar Matolli",
    "Satyanarayana Swamy B.R.","Chethan K.","Jaikar Dharane","Sudha S.","Ravi V.","Revana Siddappa",
    "Administration","Service (e-Stamping)","Human Resource & R&D","Education","Establishment",
    "Secretariat","Accounts","Statutory","Task Force Bengaluru & Mysuru Division","Task Force Belagavi & Kalaburagi Division",
    "Basavaraj Hongal","Santhosh Basannavar","Vrashabhanath Parappanavar","Basavaraj S.","Jawahar Mugganavar",
    "Santhosh Kumar M.J.","Vinod Dattu Maratha","Vinod Neelakantha Hatti","Suresh Maruti Shegunasi","Praveen Barki",
    "Gangamma Naykar","Mallikarjuna Veerabhadrappa Kumbar","Rachaiah Hiremath","Reshma Patil","Prathibha Math",
    "Shilpa Raju Hosamani","Ravi Basavalingappa Halagatti","Prashanth Shivanand Kesti","Lakshmi Manjunath Ganiger","Babu",
    "Shri Krishna Halageri","Sidrayi Koli","Nagaraj Huded",
    "Sujay D. Belavi","Ashwini Kammar","Geetha S. Godi","Manjula Rajashekhar Telasang","Kirankumar Mallappa Eliholi",
    "Hema Ramachandra Buchadi","Santhosh Badri",
    "Sanjay Koratkar","Nataraj","Veershetty","Omkar","Pawan M.R.",
    "Shivakanth N.","Koteppa Koganur","Sukaraj","Mallamma Degaon","Mallinath",
    "Sharan Basava","Manjunath Badiger","Bhavani Hosamani","Shanthakumar H.","Ambulal Naik",
    "Rajakumar","Malappa Dharigond",
    "Shridhar","Rajesh K.M.","Shashikumar S.","Bhavanrao","Umesh A.S.",
    "Nagaraj G.H.","Ravikumar K.R.","Lakshmikantha A.M.","Naveen S.N.","Shailaja S.",
    "Yogesh Y.S.","Govinda","Ajayavardhana V.N.",
    "Guruprasad Bangera","Suresh R.S.","Balaram N.","Vijay B.S.","Ashok G.",
    "Nandan B.N.","Rakesh H.","Chandrashekhar N.","Shivakumar A.","Arun Kumar S.",
    "Rohit S. Bhongale","Rakesh A.","Gaviswamy",
    "V.J. Karkoon","K.V. Harshitraj"
)

$pSl     = [System.Text.RegularExpressions.Regex]::Unescape($kSl)
$pName   = [System.Text.RegularExpressions.Regex]::Unescape($kName)
$pDesig  = [System.Text.RegularExpressions.Regex]::Unescape($kDesig)
$pDept   = [System.Text.RegularExpressions.Regex]::Unescape($kDept)
$pMobile = [System.Text.RegularExpressions.Regex]::Unescape($kMobile)
$pEmail  = [System.Text.RegularExpressions.Regex]::Unescape($kEmail)

$out = @()
$idx = 0

foreach ($row in $raw) {
    $sl = "$($row.$pSl)".Trim()
    if ($sl -eq "" -or $sl -eq $pSl) { continue }
    if ($officeMap.ContainsKey($sl)) {
        $officeKn = $officeMap[$sl][0]
        $officeEn = $officeMap[$sl][1]
        continue
    }

    $nameKn = "$($row.$pName)".Trim()
    $desigKn = "$($row.$pDesig)".Trim()
    $deptKn = "$($row.$pDept)".Trim()
    $mob = "$($row.$pMobile)".Trim()
    $mail = "$($row.$pEmail)".Trim()

    if ($officeEn -eq "Department Emails") {
        $mail = $deptKn
        $deptKn = ""
    }

    $nameEn = if ($idx -lt $namesEn.Count) { $namesEn[$idx] } else { $nameKn }
    $idx++

    $out += [PSCustomObject]@{
        "Sl No"          = $sl
        "Office"         = $officeKn
        "Office_en"      = $officeEn
        "Name"           = $nameKn
        "Name_en"        = $nameEn
        "Designation"    = $desigKn
        "Designation_en" = $desigKn
        "Department"     = $deptKn
        "Department_en"  = $deptKn
        "Mobile"         = $mob
        "Email"          = $mail
    }
}

$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText("$PWD\public\souharda\workforce.json", ($out | ConvertTo-Json -Depth 5), $utf8NoBom)
"Converted $($out.Count) records successfully!"
