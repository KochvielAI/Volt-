import json,sys
sys.path.insert(0,'/home/claude/tools')
import recipes_src as T1, recipes_src2 as T2, recipes_src3 as T3
R=[]
def r(*a):R.append(a)
S='Sal, pimienta y especias a gusto.'
# Desayunos r121-r128
r('r121','Gachas de avena con caseína y plátano','Desayuno',8,1,[('Avena en hojuelas',50),('Leche semidescremada (Colun/Soprole)',200),('Caseína en polvo',30),('Plátano',80)],
 ['Calienta la leche con la avena 3 minutos.','Retira del fuego y mezcla la caseína hasta que espese.','Sirve con el plátano en rodajas.'])
r('r122','Huevos rancheros con porotos negros','Desayuno',15,1,[('Huevo entero',150),('Porotos negros cocidos',100),('Tortilla de maíz',80),('Tomate',80),('Palta',30)],
 ['Calienta los porotos con el tomate picado. '+S,'Fríe los huevos en sartén antiadherente.','Calienta las tortillas y arma con porotos, huevo y palta.'])
r('r123','Yogur griego con frambuesas y semillas','Desayuno',5,1,[('Yogur griego 0% grasa',250),('Frambuesas',100),('Semillas de zapallo',15),('Granola',30),('Miel',5)],
 ['Pon el yogur en un bowl.','Agrega las frambuesas, la granola y las semillas.','Termina con la miel.'])
r('r124','Tostadas de ricotta con huevo y mermelada','Desayuno',10,1,[('Pan de molde integral',90),('Ricotta',80),('Huevo entero',100),('Mermelada',15)],
 ['Tuesta el pan y unta la ricotta.','Agrega una capa fina de mermelada.','Acompaña con el huevo cocido.'])
r('r125','Panqueques de quesillo y avena','Desayuno',20,1,[('Avena en hojuelas',50),('Quesillo',120),('Huevo entero',100),('Plátano',80),('Aceite vegetal',5)],
 ['Licúa avena, quesillo, huevo y plátano hasta una masa espesa.','Cocina 3 panqueques en sartén con el aceite, 2 minutos por lado.'])
r('r126','Tortilla de papas con jamón de pavo','Desayuno',20,1,[('Huevo entero',150),('Clara de huevo',66),('Papa cocida',150),('Jamón de pavo',50),('Cebolla',40),('Aceite vegetal',8)],
 ['Saltea la cebolla y las papas en cubos en el aceite.','Agrega los huevos batidos con las claras y el jamón picado.','Cocina tapado a fuego bajo 8 minutos y da vuelta. '+S])
r('r127','Smoothie de mango y proteína','Desayuno',5,1,[('Leche descremada (Colun/Soprole)',250),('Mango',120),('Proteína whey en polvo',30),('Yogur griego natural',100)],
 ['Licúa todo 1 minuto.','Sirve frío.'])
r('r128','Avena salada con huevo y espinaca','Desayuno',12,1,[('Avena en hojuelas',50),('Caldo de pollo',200),('Huevo entero',100),('Clara de huevo',66),('Espinaca cruda',50),('Queso parmesano',15),('Aceite de oliva',5)],
 ['Cocina la avena en el caldo 4 minutos.','Agrega la espinaca hasta que se ablande.','Revuelve huevo y claras en el aceite y ponlos encima con parmesano. '+S])
# Onces r129-r134
r('r129','Sándwich de jurel y tomate','Once',8,1,[('Pan de molde integral',90),('Jurel en conserva',120),('Tomate',60),('Cebolla',20),('Limón',10)],
 ['Escurre y desmenuza el jurel con limón.','Arma el sándwich con tomate y cebolla en pluma.'])
r('r130','Tostadas de queso de cabra y pavo','Once',8,1,[('Pan de centeno',90),('Queso de cabra',40),('Pechuga de pavo cocida',100),('Rúcula',20)],
 ['Tuesta el pan.','Unta el queso de cabra.','Agrega el pavo en láminas y la rúcula.'])
r('r131','Wrap de atún y garbanzos','Once',10,1,[('Tortilla de trigo',90),('Atún en agua (lata)',100),('Garbanzos cocidos',60),('Lechuga',30),('Yogur natural sin azúcar',30)],
 ['Aplasta los garbanzos y mézclalos con el atún escurrido y el yogur. '+S,'Calienta la tortilla.','Rellena con la mezcla y la lechuga y enrolla.'])
r('r132','Completo de pollo con palta','Once',10,1,[('Pan de completo',80),('Pechuga de pollo cocida sin piel',120),('Palta',40),('Tomate',60),('Mayonesa light',10)],
 ['Abre el pan y pon el pollo desmenuzado.','Agrega la palta, el tomate picado y la mayonesa light.'])
r('r133','Marraqueta con pavo, ricotta y rúcula','Once',8,1,[('Marraqueta',100),('Pechuga de pavo cocida',100),('Ricotta',60),('Rúcula',20),('Tomate',50)],
 ['Abre la marraqueta y unta la ricotta.','Agrega el pavo, la rúcula y el tomate.'])
r('r134','Sándwich de huevo y atún','Once',12,1,[('Pan de molde integral',90),('Huevo entero',100),('Atún en agua (lata)',80),('Mostaza',5),('Lechuga',20)],
 ['Cuece el huevo duro y aplástalo con el atún y la mostaza.','Rellena el pan con la mezcla y la lechuga.'])
# Snacks r135-r140
r('r135','Pudín de caseína con frutillas','Snack',5,1,[('Caseína en polvo',30),('Leche descremada (Colun/Soprole)',150),('Frutillas',100),('Cacao en polvo (sin azúcar)',5)],
 ['Mezcla la caseína con la leche y el cacao hasta que espese.','Refrigera 20 minutos y sirve con frutillas.'])
r('r136','Yogur griego con manzana y canela','Snack',5,1,[('Yogur griego 0% grasa',300),('Manzana',120),('Avena en hojuelas',20),('Nueces',10)],
 ['Pon el yogur en un bowl.','Agrega la manzana en cubos, la avena y las nueces.','Espolvorea canela.'])
r('r137','Sardinas sobre galletas de arroz','Snack',5,1,[('Sardinas en lata',120),('Galletas de arroz',36),('Tomate',50),('Limón',10)],
 ['Escurre las sardinas y aplástalas con limón.','Sírvelas sobre las galletas con tomate. '+S])
r('r138','Cottage con piña y almendras','Snack',3,1,[('Queso cottage',250),('Piña',100),('Almendras',10)],
 ['Pon el cottage en un bowl.','Agrega la piña en cubos y las almendras picadas.'])
r('r139','Rollitos de jamón de pavo y mozzarella','Snack',5,1,[('Jamón de pavo',120),('Queso mozzarella',50),('Pepino',60),('Tomate',60)],
 ['Estira las láminas de jamón.','Agrega queso y pepino en bastones.','Enrolla y sirve con tomate.'])
r('r140','Batido de plátano y mantequilla de maní','Snack',5,1,[('Leche descremada (Colun/Soprole)',300),('Proteína whey en polvo',25),('Plátano',100),('Mantequilla de maní',10)],
 ['Licúa todo 1 minuto.','Sirve frío.'])
# Almuerzos r141-r150
r('r141','Trutro de pollo al horno con papas','Almuerzo',45,1,[('Trutro de pollo cocido sin piel',150),('Papa cocida',250),('Ensalada de lechuga y tomate (sin aliño)',100),('Aceite de oliva',8)],
 ['Condimenta el trutro con ajo y orégano. '+S,'Hornea 30 minutos a 200 °C con las papas en trozos.','Sirve con la ensalada aliñada con el aceite.'])
r('r142','Cordero con quinoa y verduras','Almuerzo',30,1,[('Carne de cordero cocida',110),('Quinoa cocida',180),('Zapallo italiano',100),('Pimentón rojo',80),('Aceite de oliva',5)],
 ['Saltea las verduras en el aceite 5 minutos.','Calienta el cordero en trozos. '+S,'Sirve sobre la quinoa.'])
r('r143','Conejo guisado con papas','Almuerzo',40,1,[('Conejo cocido',120),('Papa cocida',250),('Zanahoria',80),('Cebolla',60),('Caldo de pollo',200)],
 ['Pon cebolla y zanahoria en el caldo y hierve 8 minutos.','Agrega las papas y el conejo; cocina 10 minutos. '+S])
r('r144','Arroz con camarones y arvejas','Almuerzo',20,1,[('Arroz blanco cocido',200),('Camarones cocidos',150),('Arvejas cocidas',80),('Pimentón rojo',60),('Aceite vegetal',8)],
 ['Saltea el pimentón en el aceite.','Agrega el arroz, las arvejas y los camarones 4 minutos. '+S])
r('r145','Calamar salteado con arroz','Almuerzo',20,1,[('Calamar cocido',180),('Arroz blanco cocido',180),('Pimentón rojo',80),('Ajo',3),('Aceite de oliva',8)],
 ['Dora el ajo y el pimentón en el aceite.','Agrega el calamar 3 minutos. '+S,'Sirve con el arroz.'])
r('r146','Lentejas rojas con pollo y espinaca','Almuerzo',25,1,[('Lentejas rojas cocidas',250),('Pechuga de pollo cocida sin piel',70),('Espinaca cocida',100),('Cebolla',50),('Aceite vegetal',8)],
 ['Sofríe la cebolla en el aceite.','Agrega las lentejas, el pollo desmenuzado y la espinaca 5 minutos. '+S])
r('r147','Ñoquis con salsa de pavo','Almuerzo',20,1,[('Ñoquis de papa cocidos',240),('Pavo molido cocido',120),('Salsa de tomate (envasada)',120),('Queso parmesano',15)],
 ['Calienta el pavo con la salsa de tomate.','Mezcla con los ñoquis cocidos.','Termina con parmesano. '+S])
r('r148','Mote con pollo y ensalada','Almuerzo',25,1,[('Mote cocido',200),('Pechuga de pollo cruda',160),('Tomate',100),('Cilantro fresco',5),('Aceite vegetal',8)],
 ['Cocina el pollo a la plancha 6 minutos por lado.','Mezcla el mote con tomate picado y cilantro.','Sirve el pollo sobre el mote. '+S])
r('r149','Pastel de choclo liviano','Almuerzo',50,2,[('Choclo cocido',300),('Carne molida de vacuno cocida',220),('Cebolla',100),('Huevo entero',100),('Aceitunas',20)],
 ['Sofríe la cebolla y mezcla con la carne (pino).','Muele el choclo con sal para hacer la pasta.','Arma en una fuente: pino, huevo duro y aceitunas; cubre con el choclo.','Hornea 20 minutos a 200 °C. '+S])
r('r150','Filete con papas rústicas y ensalada chilena','Almuerzo',25,1,[('Filete de vacuno cocido',140),('Papas rústicas al horno',200),('Ensalada chilena (con aceite)',100)],
 ['Cocina el filete a la plancha. '+S,'Sirve con las papas al horno y la ensalada.'])
# Cenas r151-r160
r('r151','Salmón con ensalada tibia de quinoa','Cena',25,1,[('Salmón crudo',150),('Quinoa cocida',150),('Espinaca cruda',40),('Limón',15),('Aceite de oliva',5)],
 ['Cocina el salmón a la plancha 4 minutos por lado.','Mezcla la quinoa tibia con espinaca, limón y aceite. '+S,'Sirve el salmón encima.'])
r('r152','Reineta con ensalada de garbanzos','Cena',25,1,[('Reineta cocida',160),('Garbanzos cocidos',150),('Tomate',100),('Pepino',60),('Aceite de oliva',8)],
 ['Hornea la reineta con limón 12 minutos a 190 °C.','Mezcla garbanzos, tomate y pepino con el aceite.','Sirve junto. '+S])
r('r153','Choritos al vapor con papas','Cena',20,1,[('Choritos cocidos',150),('Papa cocida',200),('Ajo',3),('Limón',15),('Perejil fresco',5)],
 ['Calienta los choritos con ajo y limón 3 minutos.','Sirve con las papas cocidas y perejil. '+S])
r('r154','Tortilla de atún y mozzarella','Cena',15,1,[('Huevo entero',150),('Atún en agua (lata)',80),('Queso mozzarella',30),('Cebolla',40)],
 ['Bate los huevos y mezcla con el atún escurrido y la cebolla picada.','Cocina en sartén tapado a fuego bajo, agrega el queso y dobla. '+S])
r('r155','Pollo teriyaki ligero con arroz','Cena',25,1,[('Pechuga de pollo cruda',150),('Arroz blanco cocido',160),('Brócoli cocido',100),('Salsa de soya',15),('Miel',8)],
 ['Dora el pollo en cubos 6 minutos.','Agrega soya y miel y reduce 2 minutos.','Sirve con arroz y brócoli.'])
r('r156','Crema de zapallo con pollo y quesillo','Cena',20,1,[('Crema de zapallo',300),('Pechuga de pollo cocida sin piel',120),('Quesillo',50)],
 ['Calienta la crema de zapallo.','Agrega el pollo desmenuzado.','Sirve con el quesillo en trozos encima. '+S])
r('r157','Hamburguesas de atún y papa','Cena',30,2,[('Atún en agua (lata)',240),('Papa cocida',200),('Huevo entero',50),('Avena en hojuelas',30),('Pan de hamburguesa',120)],
 ['Aplasta las papas y mezcla con atún escurrido, huevo y avena. '+S,'Forma 2 hamburguesas y dóralas 3 minutos por lado.','Sirve en el pan.'])
r('r158','Tofu al horno con quinoa y verduras','Cena',30,1,[('Tofu',300),('Quinoa cocida',150),('Zapallo italiano',100),('Berenjena',100),('Aceite vegetal',8),('Salsa de soya',10)],
 ['Corta el tofu y las verduras en cubos y mézclalos con el aceite y la soya.','Hornea 20 minutos a 200 °C.','Sirve con la quinoa.'])
r('r159','Cerdo salteado con verduras y arroz','Cena',25,1,[('Lomo de cerdo cocido',130),('Arroz blanco cocido',150),('Zanahoria',60),('Brócoli crudo',80),('Salsa de soya',10),('Aceite vegetal',8)],
 ['Dora el lomo en tiras en el aceite.','Agrega las verduras y la soya y saltea 5 minutos.','Sirve con el arroz.'])
r('r160','Ensalada tibia de pavo y porotos blancos','Cena',15,1,[('Pechuga de pavo cocida',110),('Porotos blancos cocidos',150),('Tomate',100),('Rúcula',30),('Aceite de oliva',8)],
 ['Calienta los porotos y el pavo en trozos.','Mezcla con tomate y rúcula; aliña con el aceite. '+S])

if __name__=='__main__':
    foods={x[0]:x for x in json.load(open('/home/claude/volt/foods.json',encoding='utf8'))}
    prev=T1.R+T2.R+T3.R
    names=[x[1] for x in prev+R];ids=[x[0] for x in prev+R]
    assert len(set(names))==160 and len(set(ids))==160
    ok=0
    for id_,name,cat,mn,serv,ing,steps in R:
        t=[0,0]
        for n,g in ing:
            assert n in foods,(id_,n);f=foods[n]
            q=g/serv;q=round(q) if q<=20 else int(q/5+0.5)*5
            t[0]+=q*f[1]/100;t[1]+=q*f[2]/100
        print(id_,name,'|',cat,serv,round(t[0]),round(t[1],1))
        if 30<=t[1]<=50:ok+=1
    print('con 30-50 g:',ok,'de',len(R))
    if len(sys.argv)>1:
        json.dump([[a,b,c,d,e,[list(i) for i in f],g] for a,b,c,d,e,f,g in prev+R],open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
