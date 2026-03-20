<?php
if (isset($_GET['ip'])) {
    $ip = $_GET['ip'];
    // VULNERABLE: Direct concatenation of user input into a system command
    $output = shell_exec("ping -c 4 " . $ip);
    echo "<pre>$output</pre>";
}
?>
<form method="GET">
    Enter IP to ping: <input type="text" name="ip">
    <input type="submit" value="Ping">
</form>
