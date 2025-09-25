
function randomAttack(min,max){
   return  Math.floor(Math.random() * (max - min) + min)
}
const app = Vue.createApp({
    data(){
        return{
            monsterHP:100,
            playerHP:100,
            currentRound:0,
            winner: null,
            logs:[]
        }
    },
    watch:{
        playerHP(value){
            if(value <= 0 && this.monsterHP <=0){
               this.winner = "draw"
            }else if(value <= 0){
                 this.winner = "monster"
            }
        },
    
        monsterHP(value){
            if(value <= 0 && this.playerHP <=0){
               this.winner = "draw"
            }else if(value <= 0){
                 this.winner = "player"
            }
            },
    },
    computed:{
        monsterHPStyle(){  
            if(this.monsterHP <=0){
                return{width: '0%'}
            } else{
            return {width: this.monsterHP + '%'}
         }
        },
        playerHPStyle(){
            if(this.playerHP <= 0){
                return {width: '0%'}
            } else{
            return {width: this.playerHP + '%'}
        }},
        specialAttackallow(){
            return this.currentRound %3 !==0
        }
    
    },

    methods:{
        playerAttack(){
            const attack =  randomAttack(5,12)
            this.currentRound++
            if(this.playerHP > 0 && this.monsterHP > 0)
            {this.monsterHP -= attack;
            this.monsterAttack()
            this.addLogs("damage","player",attack)
           
        }
        else{
            alert("game over")
        }
            
        },
        monsterAttack(){
            const attack = randomAttack(8,15)
            this.playerHP-= attack
            this.addLogs("damage","monster",attack)
            
        },
        specialAttack(){
            this.currentRound++
            const attack = randomAttack(10,25)
            this.monsterHP -= attack;
            this.monsterAttack()
            this.addLogs("special","player",attack)
        },
        heal(){
            this.monsterAttack()
            this.currentRound++
            
            const healvalue = randomAttack(8,20)
            this.addLogs("heal","player",healvalue)
            if(this.playerHP + healvalue > 100){
                this.playerHP = 100
            }else{
              this.playerHP +=randomAttack(8,20)
            }
            
            

        },
        surrender(){
            this.winner = "monster"
        },
        reset(){
            this.monsterHP = 100;
            this.playerHP= 100;
            this.winner = null;
            this.currentRound = 0;
            this.logs=[]
        },

        addLogs(who,what,number){
          this.logs.unshift(
            {
              "byWhom" : who,
              "whatType":what,
              "value": number
            }
          )
        }
        
    }
}).mount("#game")