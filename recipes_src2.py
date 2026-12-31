import json,sys
sys.path.insert(0,'/home/claude/tools')
import recipes_src as T
R=[]
def r(*a):R.append(a)
S='Sal, pimienta y especias a gusto.'
# ---- Desayunos r41-r48
r('r41','Tortilla de claras con champiñones y quesillo','Desayuno',10,1,[('Clara de huevo',200),('Huevo entero',50),('Champiñones',100),('Quesillo',60),('Aceite de oliva',5),('Pan de molde integral',60)],
 ['Saltea los champiñones en el aceite hasta que se doren.','Bate claras y huevo; vierte sobre los champiñones y cocina tapado 3 minutos.','Agrega el quesillo, dobla y sirve con pan tostado. '+S])
r('r42','Smoothie bowl de berries y proteína','Desayuno',5,1,[('Mix de berries congelados',150),('Plátano',80),('Yogur griego 0% grasa',150),('Proteína whey en polvo',30),('Granola',30)],
 ['Licúa los berries, el plátano, el yogur y la proteína hasta que quede espeso.','Sirve en un bowl y agrega la granola por encima.'])
r('r43','Avena horneada con manzana y canela','Desayuno',30,2,[('Avena en hojuelas',120),('Leche semidescremada (Colun/Soprole)',300),('Huevo entero',100),('Manzana',200),('Proteína whey en polvo',60),('Nueces',20)],
 ['Mezcla avena, leche, huevos y proteína.','Agrega la manzana en cubos y canela a gusto.','Hornea 25 minutos a 180 °C en una fuente y reparte en 2 porciones.','Termina con nueces picadas.'])
r('r44','Pan integral con huevo revuelto y pavo','Desayuno',10,1,[('Pan de molde integral',90),('Huevo entero',150),('Clara de huevo',66),('Jamón de pavo',50),('Tomate',60),('Aceite de oliva',5)],
 ['Revuelve huevos y claras en el aceite a fuego bajo.','Tuesta el pan.','Sirve el huevo sobre el pan con el jamón y el tomate en rodajas.'])
r('r45','Yogur skyr con avena y mantequilla de maní','Desayuno',5,1,[('Skyr / yogur alto en proteína',300),('Avena en hojuelas',40),('Mantequilla de maní',15),('Plátano',80),('Semillas de chía',8)],
 ['Pon el skyr en un bowl.','Agrega la avena, el plátano en rodajas y la chía.','Termina con la mantequilla de maní.'])
r('r46','Panqueques de proteína con frutillas','Desayuno',15,1,[('Avena en hojuelas',40),('Clara de huevo',120),('Huevo entero',50),('Proteína whey en polvo',30),('Frutillas',100),('Aceite vegetal',5)],
 ['Licúa avena, claras, huevo y proteína hasta una masa lisa.','Cocina 3 panqueques en sartén con el aceite, 2 minutos por lado.','Sirve con las frutillas picadas.'])
r('r47','Tostadas francesas altas en proteína','Desayuno',15,1,[('Pan de molde integral',90),('Huevo entero',100),('Leche semidescremada (Colun/Soprole)',60),('Proteína whey en polvo',30),('Plátano',80),('Aceite vegetal',5)],
 ['Mezcla huevo, leche y proteína en un plato hondo.','Remoja el pan por ambos lados.','Dora en sartén con el aceite 2 minutos por lado.','Sirve con plátano en rodajas.'])
r('r48','Bowl de ricotta con durazno y granola','Desayuno',5,1,[('Ricotta',100),('Skyr / yogur alto en proteína',200),('Durazno',120),('Granola',30),('Miel',8)],
 ['Mezcla la ricotta con el skyr.','Agrega el durazno en cubos.','Termina con la granola y la miel.'])
# ---- Onces r49-r54
r('r49','Sándwich caliente de pavo y queso','Once',10,1,[('Pan de molde integral',90),('Pechuga de pavo cocida',100),('Queso mozzarella',40),('Tomate',60),('Mostaza',5)],
 ['Unta mostaza en el pan.','Arma con el pavo, el queso y el tomate.','Calienta en sartén tapado 2 minutos por lado hasta que el queso se derrita.'])
r('r50','Tortilla de rescoldo con pollo y palta','Once',10,1,[('Tortilla de rescoldo',100),('Pechuga de pollo cocida sin piel',120),('Palta',50),('Tomate',60),('Yogur natural sin azúcar',30)],
 ['Calienta la tortilla.','Rellena con el pollo desmenuzado, la palta aplastada y el tomate.','Agrega el yogur como aderezo y sirve. '+S])
r('r51','Pan pita con atún y hummus','Once',8,1,[('Pan pita',100),('Atún en agua (lata)',120),('Hummus',40),('Pepino',60),('Lechuga',20)],
 ['Abre el pan pita.','Unta el hummus por dentro.','Rellena con el atún escurrido, el pepino y la lechuga.'])
r('r52','Marraqueta con huevo, queso y tomate','Once',10,1,[('Marraqueta',100),('Huevo entero',100),('Clara de huevo',50),('Queso mozzarella',30),('Tomate',60)],
 ['Cocina huevo y claras en sartén antiadherente.','Abre la marraqueta y pon el queso para que se derrita.','Agrega el huevo y el tomate.'])
r('r53','Tostadas con ricotta, jamón de pavo y rúcula','Once',8,1,[('Pan de centeno',90),('Ricotta',100),('Jamón de pavo',80),('Rúcula',20),('Tomate',50)],
 ['Tuesta el pan.','Unta la ricotta.','Cubre con el jamón, la rúcula y el tomate.'])
r('r54','Ensalada-wrap de salmón y yogur','Once',10,1,[('Tortilla de trigo',90),('Salmón cocido',100),('Yogur griego 0% grasa',50),('Pepino',60),('Lechuga',30),('Limón',10)],
 ['Desmenuza el salmón y mézclalo con yogur y limón.','Calienta la tortilla.','Rellena con el salmón, el pepino y la lechuga y enrolla.'])
# ---- Snacks r55-r60
r('r55','Batido de cacao y proteína','Snack',5,1,[('Leche descremada (Colun/Soprole)',300),('Proteína whey en polvo',30),('Cacao en polvo (sin azúcar)',8),('Plátano',100),('Avena en hojuelas',20)],
 ['Pon todo en la juguera.','Licúa 1 minuto y sirve frío.'])
r('r56','Yogur griego con nueces y miel','Snack',3,1,[('Yogur griego 0% grasa',300),('Nueces',15),('Miel',8),('Frutillas',60)],
 ['Pon el yogur en un bowl.','Agrega las frutillas y las nueces picadas.','Termina con la miel.'])
r('r57','Rollitos de pavo con queso cottage','Snack',8,1,[('Pechuga de pavo cocida',100),('Queso cottage',120),('Pepino',60),('Tomate',60)],
 ['Estira las láminas de pavo.','Unta el cottage y agrega pepino en bastones.','Enrolla y sirve con el tomate al lado. '+S])
r('r58','Edamame con sal y limón','Snack',10,1,[('Edamame cocido',200),('Limón',10),('Semillas de zapallo',10)],
 ['Cuece el edamame 5 minutos en agua con sal.','Sirve con limón y semillas de zapallo.'])
r('r59','Bolitas de proteína de avena y cacao','Snack',15,10,[('Avena en hojuelas',150),('Proteína whey en polvo',100),('Mantequilla de maní',100),('Miel',50),('Cacao en polvo (sin azúcar)',15),('Leche descremada (Colun/Soprole)',60)],
 ['Mezcla todo hasta formar una masa firme.','Forma 10 bolitas con las manos húmedas.','Refrigera 1 hora. Duran 5 días.'])
r('r60','Tostada de quesillo con frutillas','Snack',5,1,[('Pan de molde integral',60),('Quesillo',200),('Frutillas',80),('Miel',5)],
 ['Tuesta el pan.','Unta el quesillo.','Cubre con las frutillas en láminas y la miel.'])
# ---- Almuerzos r61-r70
r('r61','Pollo a la plancha con quinoa y ensalada chilena','Almuerzo',25,1,[('Pechuga de pollo cruda',170),('Quinoa cocida',200),('Tomate',100),('Cebolla',40),('Cilantro fresco',5),('Aceite de oliva',10)],
 ['Sazona el pollo con sal y limón. '+S,'Cocina a la plancha 6 minutos por lado.','Prepara la ensalada con tomate, cebolla en pluma, cilantro y aceite.','Sirve con la quinoa.'])
r('r62','Carbonada rápida de vacuno','Almuerzo',40,2,[('Posta negra cocida',240),('Papa cocida',300),('Zapallo camote cocido',150),('Choclo cocido',160),('Arvejas cocidas',100),('Arroz blanco cocido',100),('Caldo de pollo',600)],
 ['Calienta el caldo.','Agrega la posta en cubos, papas y zapallo; cocina 10 minutos.','Suma choclo, arvejas y arroz; cocina 5 minutos más.',S])
r('r63','Porotos negros con pavo molido','Almuerzo',30,2,[('Porotos negros cocidos',450),('Pavo molido cocido',160),('Cebolla',100),('Pimentón rojo',100),('Aceite vegetal',10),('Arroz blanco cocido',240)],
 ['Sofríe cebolla y pimentón en el aceite.','Agrega el pavo y los porotos; cocina 10 minutos con un chorro de agua.','Sirve con el arroz. '+S])
r('r64','Bowl de carne molida con arroz y palta','Almuerzo',20,1,[('Carne molida de vacuno cocida',140),('Arroz blanco cocido',180),('Palta',50),('Tomate',80),('Maíz',0)] if False else [('Carne molida de vacuno cocida',140),('Arroz blanco cocido',180),('Palta',50),('Tomate',80),('Choclo cocido',60)],
 ['Dora la carne con sal y comino.','Arma el bowl con arroz, carne, choclo y tomate.','Termina con la palta en láminas.'])
r('r65','Reineta al horno con papas y brócoli','Almuerzo',35,1,[('Reineta cocida',160),('Papa cocida',280),('Brócoli cocido',150),('Aceite de oliva',8),('Limón',20)],
 ['Pon la reineta en una fuente con limón y aceite. '+S,'Hornea 15 minutos a 190 °C.','Sirve con las papas cocidas y el brócoli al vapor.'])
r('r66','Fideos con pollo y verduras','Almuerzo',30,2,[('Fideos crudos',160),('Pechuga de pollo cruda',270),('Zapallo italiano',150),('Pimentón rojo',100),('Cebolla',80),('Aceite vegetal',12),('Queso parmesano',20)],
 ['Cuece los fideos.','Saltea el pollo en cubos con el aceite hasta dorar.','Agrega cebolla, pimentón y zapallo italiano; cocina 6 minutos.','Mezcla con los fideos y termina con parmesano. '+S])
r('r67','Lentejas con salmón y arroz','Almuerzo',25,1,[('Lentejas cocidas',200),('Salmón cocido',120),('Arroz blanco cocido',100),('Tomate',80),('Aceite de oliva',5)],
 ['Calienta las lentejas.','Cocina el salmón a la plancha 3 minutos por lado.','Sirve el salmón sobre lentejas y arroz con el tomate. '+S])
r('r68','Milanesa de pollo al horno con ensalada','Almuerzo',35,2,[('Pechuga de pollo cruda',320),('Huevo entero',60),('Pan de molde integral',60),('Papa cocida',300),('Lechuga',80),('Tomate',150),('Aceite de oliva',15)],
 ['Aplana la pechuga en filetes; pasa por huevo batido y por el pan molido.','Hornea 20 minutos a 200 °C dándolas vuelta una vez.','Sirve con papas cocidas y ensalada aliñada con aceite. '+S])
r('r69','Charquicán de pavo','Almuerzo',40,2,[('Pavo molido cocido',250),('Papa cocida',400),('Zapallo camote cocido',150),('Choclo cocido',100),('Arvejas cocidas',100),('Cebolla',80),('Huevo entero',100),('Aceite vegetal',10)],
 ['Sofríe la cebolla y agrega el pavo.','Suma papas, zapallo, choclo y arvejas con medio vaso de agua; aplasta mientras cocina 15 minutos.','Sirve con un huevo duro por porción. '+S])
r('r70','Ensalada de quinoa, pollo y garbanzos','Almuerzo',15,2,[('Quinoa cocida',250),('Pechuga de pollo cocida sin piel',200),('Garbanzos cocidos',200),('Tomate',150),('Pepino',100),('Aceite de oliva',15),('Limón',30)],
 ['Mezcla quinoa, garbanzos y pollo desmenuzado.','Agrega tomate y pepino en cubos.','Aliña con aceite y limón. '+S])
# ---- Cenas r71-r80
r('r71','Salmón con puré de papas y espárragos','Cena',30,1,[('Salmón crudo',150),('Puré de papas',200),('Espárragos',150),('Aceite de oliva',5)],
 ['Cocina el salmón a la plancha 4 minutos por lado.','Saltea los espárragos 3 minutos en el aceite.','Sirve sobre el puré. '+S])
r('r72','Pavo salteado con camote y verduras','Cena',25,1,[('Pechuga de pavo cocida',140),('Camote cocido',150),('Zapallo italiano',100),('Pimentón rojo',80),('Aceite de oliva',8)],
 ['Corta el pavo y las verduras en cubos.','Saltea todo en el aceite 6 minutos. '+S,'Sirve con el camote.'])
r('r73','Chorito al limón con arroz','Cena',20,1,[('Choritos cocidos',180),('Arroz blanco cocido',160),('Limón',20),('Ajo',4),('Perejil fresco',5),('Aceite de oliva',8)],
 ['Dora el ajo en el aceite.','Agrega los choritos y saltea 2 minutos.','Termina con limón y perejil; sirve con el arroz. '+S])
r('r74','Tortilla de espinaca y queso cottage','Cena',20,1,[('Huevo entero',150),('Clara de huevo',100),('Espinaca cocida',100),('Queso cottage',100),('Aceite de oliva',5),('Papa cocida',100)],
 ['Bate los huevos con las claras y el cottage.','Agrega la espinaca.','Cocina en sartén tapado 6 minutos a fuego bajo. '+S,'Sirve con la papa.'])
r('r75','Hamburguesa de lentejas y pollo','Cena',25,2,[('Lentejas cocidas',250),('Pechuga de pollo cocida sin piel',170),('Huevo entero',50),('Avena en hojuelas',30),('Pan de hamburguesa',120),('Lechuga',40),('Tomate',100)],
 ['Muele las lentejas con el pollo, el huevo y la avena. '+S,'Forma 2 hamburguesas y cocina 4 minutos por lado.','Arma en el pan con lechuga y tomate.'])
r('r76','Tofu y huevo revuelto con verduras','Cena',15,1,[('Tofu',200),('Huevo entero',100),('Espinaca cruda',60),('Champiñones',80),('Aceite de oliva',8),('Arroz blanco cocido',120)],
 ['Desmenuza el tofu y saltéalo con champiñones en el aceite.','Agrega la espinaca y el huevo batido; revuelve hasta cuajar. '+S,'Sirve con el arroz.'])
r('r77','Merluza con quinoa y ensalada','Cena',25,1,[('Merluza cocida',170),('Quinoa cocida',170),('Tomate',100),('Lechuga',50),('Aceite de oliva',10),('Limón',15)],
 ['Hornea la merluza con limón 15 minutos a 180 °C.','Prepara una ensalada con tomate y lechuga.','Sirve con la quinoa. '+S])
r('r78','Cazuela de pollo ligera','Cena',40,2,[('Pechuga de pollo cruda',300),('Papa cocida',300),('Zapallo camote cocido',200),('Choclo cocido',160),('Porotos verdes cocidos',100),('Arroz blanco cocido',100),('Caldo de pollo',600)],
 ['Calienta el caldo con el pollo entero 15 minutos y desmenúzalo.','Agrega papas, zapallo y choclo; cocina 10 minutos.','Suma porotos verdes y arroz 5 minutos y devuelve el pollo.',S])
r('r79','Wok de camarones y verduras','Cena',20,1,[('Camarones cocidos',150),('Arroz blanco cocido',170),('Zapallo italiano',100),('Zanahoria',60),('Brócoli crudo',80),('Salsa de soya',10),('Aceite vegetal',8)],
 ['Saltea las verduras en tiras en el aceite 5 minutos.','Agrega los camarones y la soya; cocina 2 minutos.','Sirve sobre el arroz.'])
r('r80','Berenjena gratinada con pavo molido','Cena',40,2,[('Berenjena',400),('Pavo molido cocido',250),('Salsa de tomate (envasada)',150),('Queso mozzarella',70),('Cebolla',80),('Aceite vegetal',8)],
 ['Hornea las berenjenas en mitades 15 minutos a 200 °C.','Sofríe cebolla y pavo; agrega la salsa de tomate.','Rellena las berenjenas, cubre con queso y gratina 10 minutos. '+S])

if __name__=='__main__':
    foods={x[0]:x for x in json.load(open('/home/claude/volt/foods.json',encoding='utf8'))}
    old={x[0] for x in T.R};assert not old&{x[0] for x in R}
    names=[x[1] for x in T.R]+[x[1] for x in R];assert len(set(names))==80
    ok=0
    for id_,name,cat,mn,serv,ing,steps in R:
        t=[0,0,0,0,0]
        for n,g in ing:
            assert n in foods,(id_,n);f=foods[n];x=T.__dict__['R'] and None
            q=g/serv;q=round(q) if q<=20 else int(q/5+0.5)*5
            t[0]+=q*f[1]/100;t[1]+=q*f[2]/100
        print(id_,name,'|',cat,serv,round(t[0]),round(t[1]))
        if 30<=t[1]<=50:ok+=1
    print('con 30-50 g:',ok,'de',len(R))
    if len(sys.argv)>1:
        allr=T.R+R
        json.dump([[a,b,c,d,e,[list(i) for i in f],g] for a,b,c,d,e,f,g in allr],open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
