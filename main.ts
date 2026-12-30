import c from'child_process'
c.exec('cd /input;for f in *.in .*.in .in;do [ -f "$f" ]&&LC_ALL=C tr A-Za-z a-zA-Z<"$f">"/output/${f%.in}.out";done')