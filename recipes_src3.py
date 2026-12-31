import json,sys
sys.path.insert(0,'/home/claude/tools')
import recipes_src as T1, recipes_src2 as T2
R=[]
def r(*a):R.append(a)
S='Sal, pimienta y especias a gusto.'
# Desayunos r81-r88
r('r81','Huevos al horno con espinaca y ricotta','Desayuno',20,1,[('Huevo entero',150),('Clara de huevo',50),('Espinaca cocida',100),('Ricotta',60),('Pan de molde integral',60)],
 ['Pon la espinaca y la ricotta en un molde individual.','Haz huecos y agrega los huevos y las claras. '+S,'Hornea 12 minutos a 190 °C.','Sirve con pan tostado.'])
r('r82','Porridge de quinoa con manzana y proteína','Desayuno',15,1,[('Quinoa cocida',150),('Leche semidescremada (Colun/Soprole)',200),('Proteína whey en polvo',30),('Manzana',100),('Nueces',10)],
 ['Calienta la quinoa con la leche 5 minutos.','Retira del fuego y mezcla la proteína.','Sirve con la manzana en cubos y las nueces picadas.'])
r('r83','Avena de la noche con skyr y chía','Desayuno',5,1,[('Avena en hojuelas',50),('Skyr / yogur alto en proteína',200),('Leche descremada (Colun/Soprole)',100),('Semillas de chía',10),('Plátano',80)],
 ['Mezcla avena, skyr, leche y chía en un frasco.','Refrigera toda la noche.','Sirve con el plátano en rodajas. Tiempo de reposo aparte.'])
r('r84','Pan pita relleno de huevo y palta','Desayuno',10,1,[('Pan pita',90),('Huevo entero',150),('Clara de huevo',50),('Palta',40),('Tomate',50)],
 ['Revuelve huevos y claras en sartén antiadherente.','Abre el pan pita y unta la palta.','Rellena con el huevo y el tomate.'])
r('r85','Crepes de avena rellenos de quesillo','Desayuno',20,1,[('Avena en hojuelas',50),('Huevo entero',100),('Clara de huevo',66),('Leche descremada (Colun/Soprole)',100),('Quesillo',100),('Frutillas',80)],
 ['Licúa avena, huevo, claras y leche hasta una masa líquida.','Cocina 2 crepes finos en sartén antiadherente.','Rellena con quesillo y frutillas.'])
r('r86','Tostadas de centeno con salmón y huevo','Desayuno',10,1,[('Pan de centeno',90),('Queso crema',30),('Salmón cocido',100),('Huevo entero',50),('Pepino',50)],
 ['Tuesta el pan y unta el queso crema.','Agrega el salmón desmenuzado y el pepino.','Sirve con el huevo duro o frito encima. '+S])
r('r87','Revuelto de tofu y huevo con pimentón','Desayuno',15,1,[('Tofu',250),('Huevo entero',100),('Pimentón rojo',80),('Cebolla',40),('Aceite vegetal',8),('Pan de molde integral',60)],
 ['Saltea cebolla y pimentón en el aceite.','Agrega el tofu desmenuzado 4 minutos y luego el huevo batido.','Revuelve hasta cuajar. '+S,'Sirve con pan tostado.'])
r('r88','Batido verde de proteína','Desayuno',5,1,[('Leche de almendras sin azúcar',250),('Espinaca cruda',40),('Plátano',100),('Proteína whey en polvo',30),('Avena en hojuelas',30),('Mantequilla de maní',10)],
 ['Licúa todo 1 minuto hasta que quede liso.','Sirve frío.'])
# Onces r89-r94
r('r89','Sándwich de pollo y yogur','Once',8,1,[('Pan de molde integral',90),('Pechuga de pollo cocida sin piel',120),('Yogur natural sin azúcar',40),('Tomate',60),('Lechuga',20)],
 ['Mezcla el pollo desmenuzado con el yogur. '+S,'Arma el sándwich con lechuga y tomate.'])
r('r90','Tostadas de atún y palta','Once',8,1,[('Pan de molde integral',90),('Atún en agua (lata)',100),('Palta',50),('Tomate',60),('Limón',10)],
 ['Tuesta el pan.','Aplasta la palta con limón y unta.','Cubre con el atún escurrido y el tomate.'])
r('r91','Wrap de huevo y pavo','Once',10,1,[('Tortilla de trigo',90),('Huevo entero',100),('Clara de huevo',66),('Jamón de pavo',50),('Lechuga',20)],
 ['Cocina huevo y claras como tortilla fina.','Calienta la tortilla de trigo.','Rellena con la tortilla de huevo, el jamón y la lechuga y enrolla.'])
r('r92','Hallulla con quesillo y jamón de pavo','Once',5,1,[('Hallulla',90),('Quesillo',140),('Jamón de pavo',60),('Tomate',60)],
 ['Abre la hallulla.','Agrega el quesillo, el jamón y el tomate.','Cierra y sirve.'])
r('r93','Pan pita con pollo y hummus','Once',8,1,[('Pan pita',90),('Pechuga de pollo cocida sin piel',100),('Hummus',40),('Pepino',60),('Tomate',50)],
 ['Abre el pan pita y unta el hummus.','Rellena con el pollo desmenuzado, pepino y tomate.'])
r('r94','Tostadas de cottage con durazno y huevo','Once',8,1,[('Pan de centeno',90),('Queso cottage',150),('Durazno',100),('Miel',5),('Huevo entero',50)],
 ['Tuesta el pan y unta el cottage.','Agrega el durazno en láminas y un hilo de miel.','Acompaña con el huevo duro.'])
# Snacks r95-r100
r('r95','Mousse de skyr y cacao','Snack',5,1,[('Skyr / yogur alto en proteína',250),('Cacao en polvo (sin azúcar)',8),('Proteína whey en polvo',15),('Frutillas',60),('Miel',5)],
 ['Bate el skyr con el cacao, la proteína y la miel.','Sirve en un vaso con las frutillas.'])
r('r96','Dip de atún y yogur con verduras','Snack',8,1,[('Atún en agua (lata)',100),('Yogur griego 0% grasa',100),('Zanahoria',100),('Pepino',100),('Apio',50)],
 ['Mezcla el atún escurrido con el yogur. '+S,'Corta las verduras en bastones.','Sirve el dip con las verduras.'])
r('r97','Huevos rellenos de atún','Snack',20,1,[('Huevo entero',200),('Atún en agua (lata)',60),('Yogur griego 0% grasa',30),('Mostaza',5)],
 ['Cuece los huevos 10 minutos, enfría y corta por la mitad.','Mezcla las yemas con atún, yogur y mostaza.','Rellena las claras con la mezcla. '+S])
r('r98','Muffins de avena y arándanos','Snack',30,3,[('Avena en hojuelas',120),('Proteína whey en polvo',80),('Huevo entero',150),('Plátano',160),('Leche descremada (Colun/Soprole)',100),('Arándanos',60)],
 ['Aplasta el plátano y mezcla con huevos y leche.','Agrega avena y proteína y los arándanos.','Hornea en moldes 20 minutos a 180 °C. Rinde 3 muffins grandes.'])
r('r99','Batido de frutilla y skyr','Snack',5,1,[('Skyr / yogur alto en proteína',200),('Leche descremada (Colun/Soprole)',200),('Frutillas',100),('Proteína whey en polvo',20)],
 ['Licúa todo hasta que quede cremoso.','Sirve frío.'])
r('r100','Cottage con tomate y aceitunas','Snack',5,1,[('Queso cottage',250),('Tomate',100),('Aceitunas',20),('Aceite de oliva',5),('Pan de molde integral',30)],
 ['Pon el cottage en un plato.','Agrega el tomate picado, las aceitunas y el aceite. '+S,'Sirve con el pan tostado.'])
# Almuerzos r101-r110
r('r101','Pollo al limón con arroz integral y brócoli','Almuerzo',30,1,[('Pechuga de pollo cruda',180),('Arroz integral cocido',180),('Brócoli cocido',100),('Limón',20),('Aceite de oliva',8)],
 ['Marina el pollo con limón y aceite 10 minutos. '+S,'Cocina a la plancha 6 minutos por lado.','Sirve con el arroz y el brócoli.'])
r('r102','Estofado de pavo con verduras','Almuerzo',35,1,[('Pechuga de pavo cocida',130),('Papa cocida',250),('Zanahoria',80),('Arvejas cocidas',80),('Cebolla',60),('Aceite vegetal',8)],
 ['Sofríe cebolla y zanahoria en el aceite.','Agrega las papas en cubos, las arvejas y medio vaso de agua; cocina 10 minutos.','Suma el pavo en trozos y cocina 5 minutos. '+S])
r('r103','Fideos con atún y tomate','Almuerzo',20,1,[('Fideos crudos',100),('Atún en agua (lata)',120),('Salsa de tomate (envasada)',100),('Aceitunas',15),('Aceite de oliva',8)],
 ['Cuece los fideos.','Calienta la salsa de tomate con el atún escurrido y las aceitunas.','Mezcla con los fideos y el aceite. '+S])
r('r104','Garbanzos con espinaca y huevo','Almuerzo',20,1,[('Garbanzos cocidos',250),('Espinaca cocida',150),('Huevo entero',100),('Cebolla',50),('Aceite vegetal',8)],
 ['Sofríe la cebolla en el aceite.','Agrega los garbanzos y la espinaca 5 minutos. '+S,'Pon el huevo encima y tapa 3 minutos.'])
r('r105','Tacos de carne y porotos negros','Almuerzo',20,1,[('Tortilla de maíz',100),('Carne molida de vacuno cocida',120),('Porotos negros cocidos',100),('Tomate',80),('Palta',25)],
 ['Calienta la carne con los porotos y especias.','Calienta las tortillas.','Rellena con la mezcla, el tomate y la palta.'])
r('r106','Lomo de cerdo con puré de camote','Almuerzo',25,1,[('Lomo de cerdo cocido',130),('Camote cocido',200),('Brócoli cocido',120),('Aceite de oliva',5)],
 ['Calienta el lomo en láminas con el aceite.','Aplasta el camote para el puré.','Sirve con el brócoli. '+S])
r('r107','Arroz chaufa de pollo','Almuerzo',20,1,[('Arroz blanco cocido',200),('Pechuga de pollo cocida sin piel',80),('Huevo entero',100),('Arvejas cocidas',60),('Cebollín',30),('Salsa de soya',10),('Aceite vegetal',8)],
 ['Saltea el arroz con el aceite a fuego fuerte.','Agrega el pollo, las arvejas y el huevo batido.','Termina con soya y cebollín picado.'])
r('r108','Albóndigas de pavo en salsa de tomate','Almuerzo',35,2,[('Pavo molido cocido',280),('Huevo entero',50),('Avena en hojuelas',30),('Salsa de tomate (envasada)',200),('Arroz blanco cocido',200)],
 ['Mezcla pavo, huevo y avena y forma bolitas. '+S,'Dóralas en sartén 5 minutos.','Agrega la salsa de tomate y cocina 10 minutos.','Sirve con arroz.'])
r('r109','Lasaña de berenjena y carne','Almuerzo',45,2,[('Berenjena',400),('Carne molida de vacuno cruda',250),('Salsa de tomate (envasada)',150),('Queso mozzarella',80),('Cebolla',60)],
 ['Corta la berenjena en láminas y hornéala 10 minutos.','Sofríe cebolla y carne; agrega la salsa.','Arma capas de berenjena y carne, cubre con queso.','Gratina 15 minutos a 200 °C. '+S])
r('r110','Congrio al horno con papas','Almuerzo',35,1,[('Congrio cocido',180),('Papa cocida',250),('Tomate',100),('Aceite de oliva',8)],
 ['Pon el congrio sobre rodajas de tomate con el aceite. '+S,'Hornea 15 minutos a 190 °C.','Sirve con las papas cocidas.'])
# Cenas r111-r120
r('r111','Pollo al curry ligero con arroz','Cena',30,1,[('Pechuga de pollo cruda',160),('Arroz blanco cocido',150),('Yogur natural sin azúcar',60),('Cebolla',60),('Cúrcuma',2),('Aceite vegetal',8)],
 ['Sofríe la cebolla con cúrcuma.','Agrega el pollo en cubos y cocina 8 minutos.','Suma el yogur a fuego bajo. '+S,'Sirve con el arroz.'])
r('r112','Ensalada de pulpo y papas','Cena',20,1,[('Pulpo cocido',130),('Papa cocida',150),('Tomate',100),('Cebolla',30),('Aceite de oliva',10),('Perejil fresco',5)],
 ['Corta el pulpo y las papas en cubos.','Mezcla con tomate, cebolla y perejil.','Aliña con el aceite. '+S])
r('r113','Omelette de pavo y espinaca','Cena',12,1,[('Huevo entero',150),('Clara de huevo',66),('Jamón de pavo',50),('Espinaca cruda',60),('Aceite de oliva',5),('Pan de molde integral',30)],
 ['Saltea la espinaca 1 minuto.','Agrega huevos batidos con claras y el jamón picado.','Dobla y sirve con pan tostado. '+S])
r('r114','Sopa de lentejas con pollo','Cena',35,1,[('Lentejas cocidas',250),('Pechuga de pollo cocida sin piel',70),('Zanahoria',60),('Cebolla',60),('Caldo de pollo',300)],
 ['Hierve el caldo con zanahoria y cebolla 8 minutos.','Agrega las lentejas y el pollo desmenuzado 5 minutos.',S])
r('r115','Seitán salteado con verduras y arroz','Cena',20,1,[('Seitán',200),('Arroz blanco cocido',120),('Brócoli crudo',100),('Zanahoria',50),('Salsa de soya',10),('Aceite vegetal',8)],
 ['Dora el seitán en tiras en el aceite.','Agrega las verduras y la soya; saltea 5 minutos.','Sirve con el arroz.'])
r('r116','Tempeh con quinoa y verduras','Cena',20,1,[('Tempeh',150),('Quinoa cocida',150),('Zapallo italiano',100),('Pimentón rojo',80),('Aceite vegetal',8),('Salsa de soya',10)],
 ['Corta el tempeh en cubos y dóralo en el aceite.','Agrega zapallo italiano y pimentón; saltea 5 minutos.','Termina con soya y sirve con la quinoa.'])
r('r117','Machas a la parmesana liviana','Cena',20,1,[('Machas',250),('Queso parmesano',20),('Mantequilla',5),('Pan de molde integral',20),('Limón',10)],
 ['Pon las machas cocidas en una fuente con limón y mantequilla.','Cubre con parmesano y pan molido.','Gratina 8 minutos. '+S])
r('r118','Pollo con champiñones al horno','Cena',40,2,[('Pechuga de pollo cruda',360),('Champiñones',200),('Yogur natural sin azúcar',100),('Papa cocida',300),('Aceite de oliva',10)],
 ['Pon el pollo y los champiñones en una fuente con el aceite. '+S,'Hornea 25 minutos a 190 °C.','Agrega el yogur al final y sirve con las papas.'])
r('r119','Ostiones gratinados con arroz','Cena',20,1,[('Ostiones',200),('Queso parmesano',25),('Ajo',3),('Aceite de oliva',8),('Arroz blanco cocido',100)],
 ['Saltea el ajo en el aceite y agrega los ostiones 2 minutos.','Cubre con parmesano y gratina 5 minutos. '+S,'Sirve con el arroz.'])
r('r120','Pizza de pan pita con pollo','Cena',15,1,[('Pan pita',120),('Pechuga de pollo cocida sin piel',70),('Queso mozzarella',40),('Salsa de tomate (envasada)',50),('Champiñones',50)],
 ['Unta la salsa de tomate sobre el pan pita.','Agrega pollo desmenuzado, champiñones y queso.','Hornea 8 minutos a 200 °C.'])

if __name__=='__main__':
    foods={x[0]:x for x in json.load(open('/home/claude/volt/foods.json',encoding='utf8'))}
    prev=T1.R+T2.R
    names=[x[1] for x in prev+R];ids=[x[0] for x in prev+R]
    assert len(set(names))==120 and len(set(ids))==120
    ok=0
    for id_,name,cat,mn,serv,ing,steps in R:
        t=[0,0]
        for n,g in ing:
            assert n in foods,(id_,n);f=foods[n]
            q=g/serv;q=round(q) if q<=20 else int(q/5+0.5)*5
            t[0]+=q*f[1]/100;t[1]+=q*f[2]/100
        print(id_,name,'|',cat,serv,round(t[0]),round(t[1]))
        if 30<=t[1]<=50:ok+=1
    print('con 30-50 g:',ok,'de',len(R))
    if len(sys.argv)>1:
        json.dump([[a,b,c,d,e,[list(i) for i in f],g] for a,b,c,d,e,f,g in prev+R],open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
