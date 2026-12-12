import{a as v}from"./api-B6XGKvxq.js";const De=Object.create(null);De.open="0";De.close="1";De.ping="2";De.pong="3";De.message="4";De.upgrade="5";De.noop="6";const Dt=Object.create(null);Object.keys(De).forEach(e=>{Dt[De[e]]=e});const bs={type:"error",data:"parser error"},Ta=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Ma=typeof ArrayBuffer=="function",Aa=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Hs=({type:e,data:t},s,a)=>Ta&&t instanceof Blob?s?a(t):ra(t,a):Ma&&(t instanceof ArrayBuffer||Aa(t))?s?a(t):ra(new Blob([t]),a):a(De[e]+(t||"")),ra=(e,t)=>{const s=new FileReader;return s.onload=function(){const a=s.result.split(",")[1];t("b"+(a||""))},s.readAsDataURL(e)};function oa(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let hs;function Bn(e,t){if(Ta&&e.data instanceof Blob)return e.data.arrayBuffer().then(oa).then(t);if(Ma&&(e.data instanceof ArrayBuffer||Aa(e.data)))return t(oa(e.data));Hs(e,!1,s=>{hs||(hs=new TextEncoder),t(hs.encode(s))})}const ia="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",yt=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<ia.length;e++)yt[ia.charCodeAt(e)]=e;const _n=e=>{let t=e.length*.75,s=e.length,a,n=0,r,i,c,l;e[e.length-1]==="="&&(t--,e[e.length-2]==="="&&t--);const d=new ArrayBuffer(t),p=new Uint8Array(d);for(a=0;a<s;a+=4)r=yt[e.charCodeAt(a)],i=yt[e.charCodeAt(a+1)],c=yt[e.charCodeAt(a+2)],l=yt[e.charCodeAt(a+3)],p[n++]=r<<2|i>>4,p[n++]=(i&15)<<4|c>>2,p[n++]=(c&3)<<6|l&63;return d},qn=typeof ArrayBuffer=="function",Vs=(e,t)=>{if(typeof e!="string")return{type:"message",data:Ba(e,t)};const s=e.charAt(0);return s==="b"?{type:"message",data:Pn(e.substring(1),t)}:Dt[s]?e.length>1?{type:Dt[s],data:e.substring(1)}:{type:Dt[s]}:bs},Pn=(e,t)=>{if(qn){const s=_n(e);return Ba(s,t)}else return{base64:!0,data:e}},Ba=(e,t)=>{switch(t){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},_a="",Rn=(e,t)=>{const s=e.length,a=new Array(s);let n=0;e.forEach((r,i)=>{Hs(r,!1,c=>{a[i]=c,++n===s&&t(a.join(_a))})})},Dn=(e,t)=>{const s=e.split(_a),a=[];for(let n=0;n<s.length;n++){const r=Vs(s[n],t);if(a.push(r),r.type==="error")break}return a};function Nn(){return new TransformStream({transform(e,t){Bn(e,s=>{const a=s.length;let n;if(a<126)n=new Uint8Array(1),new DataView(n.buffer).setUint8(0,a);else if(a<65536){n=new Uint8Array(3);const r=new DataView(n.buffer);r.setUint8(0,126),r.setUint16(1,a)}else{n=new Uint8Array(9);const r=new DataView(n.buffer);r.setUint8(0,127),r.setBigUint64(1,BigInt(a))}e.data&&typeof e.data!="string"&&(n[0]|=128),t.enqueue(n),t.enqueue(s)})}})}let ms;function Bt(e){return e.reduce((t,s)=>t+s.length,0)}function _t(e,t){if(e[0].length===t)return e.shift();const s=new Uint8Array(t);let a=0;for(let n=0;n<t;n++)s[n]=e[0][a++],a===e[0].length&&(e.shift(),a=0);return e.length&&a<e[0].length&&(e[0]=e[0].slice(a)),s}function Fn(e,t){ms||(ms=new TextDecoder);const s=[];let a=0,n=-1,r=!1;return new TransformStream({transform(i,c){for(s.push(i);;){if(a===0){if(Bt(s)<1)break;const l=_t(s,1);r=(l[0]&128)===128,n=l[0]&127,n<126?a=3:n===126?a=1:a=2}else if(a===1){if(Bt(s)<2)break;const l=_t(s,2);n=new DataView(l.buffer,l.byteOffset,l.length).getUint16(0),a=3}else if(a===2){if(Bt(s)<8)break;const l=_t(s,8),d=new DataView(l.buffer,l.byteOffset,l.length),p=d.getUint32(0);if(p>Math.pow(2,21)-1){c.enqueue(bs);break}n=p*Math.pow(2,32)+d.getUint32(4),a=3}else{if(Bt(s)<n)break;const l=_t(s,n);c.enqueue(Vs(r?l:ms.decode(l),t)),a=0}if(n===0||n>e){c.enqueue(bs);break}}}})}const qa=4;function de(e){if(e)return On(e)}function On(e){for(var t in de.prototype)e[t]=de.prototype[t];return e}de.prototype.on=de.prototype.addEventListener=function(e,t){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(t),this};de.prototype.once=function(e,t){function s(){this.off(e,s),t.apply(this,arguments)}return s.fn=t,this.on(e,s),this};de.prototype.off=de.prototype.removeListener=de.prototype.removeAllListeners=de.prototype.removeEventListener=function(e,t){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var s=this._callbacks["$"+e];if(!s)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var a,n=0;n<s.length;n++)if(a=s[n],a===t||a.fn===t){s.splice(n,1);break}return s.length===0&&delete this._callbacks["$"+e],this};de.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var t=new Array(arguments.length-1),s=this._callbacks["$"+e],a=1;a<arguments.length;a++)t[a-1]=arguments[a];if(s){s=s.slice(0);for(var a=0,n=s.length;a<n;++a)s[a].apply(this,t)}return this};de.prototype.emitReserved=de.prototype.emit;de.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};de.prototype.hasListeners=function(e){return!!this.listeners(e).length};const ns=typeof Promise=="function"&&typeof Promise.resolve=="function"?t=>Promise.resolve().then(t):(t,s)=>s(t,0),Se=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Un="arraybuffer";function Pa(e,...t){return t.reduce((s,a)=>(e.hasOwnProperty(a)&&(s[a]=e[a]),s),{})}const Hn=Se.setTimeout,Vn=Se.clearTimeout;function rs(e,t){t.useNativeTimers?(e.setTimeoutFn=Hn.bind(Se),e.clearTimeoutFn=Vn.bind(Se)):(e.setTimeoutFn=Se.setTimeout.bind(Se),e.clearTimeoutFn=Se.clearTimeout.bind(Se))}const jn=1.33;function zn(e){return typeof e=="string"?Qn(e):Math.ceil((e.byteLength||e.size)*jn)}function Qn(e){let t=0,s=0;for(let a=0,n=e.length;a<n;a++)t=e.charCodeAt(a),t<128?s+=1:t<2048?s+=2:t<55296||t>=57344?s+=3:(a++,s+=4);return s}function Ra(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Wn(e){let t="";for(let s in e)e.hasOwnProperty(s)&&(t.length&&(t+="&"),t+=encodeURIComponent(s)+"="+encodeURIComponent(e[s]));return t}function Gn(e){let t={},s=e.split("&");for(let a=0,n=s.length;a<n;a++){let r=s[a].split("=");t[decodeURIComponent(r[0])]=decodeURIComponent(r[1])}return t}class Kn extends Error{constructor(t,s,a){super(t),this.description=s,this.context=a,this.type="TransportError"}}class js extends de{constructor(t){super(),this.writable=!1,rs(this,t),this.opts=t,this.query=t.query,this.socket=t.socket,this.supportsBinary=!t.forceBase64}onError(t,s,a){return super.emitReserved("error",new Kn(t,s,a)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(t){this.readyState==="open"&&this.write(t)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(t){const s=Vs(t,this.socket.binaryType);this.onPacket(s)}onPacket(t){super.emitReserved("packet",t)}onClose(t){this.readyState="closed",super.emitReserved("close",t)}pause(t){}createUri(t,s={}){return t+"://"+this._hostname()+this._port()+this.opts.path+this._query(s)}_hostname(){const t=this.opts.hostname;return t.indexOf(":")===-1?t:"["+t+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(t){const s=Wn(t);return s.length?"?"+s:""}}class Yn extends js{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(t){this.readyState="pausing";const s=()=>{this.readyState="paused",t()};if(this._polling||!this.writable){let a=0;this._polling&&(a++,this.once("pollComplete",function(){--a||s()})),this.writable||(a++,this.once("drain",function(){--a||s()}))}else s()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(t){const s=a=>{if(this.readyState==="opening"&&a.type==="open"&&this.onOpen(),a.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(a)};Dn(t,this.socket.binaryType).forEach(s),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const t=()=>{this.write([{type:"close"}])};this.readyState==="open"?t():this.once("open",t)}write(t){this.writable=!1,Rn(t,s=>{this.doWrite(s,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const t=this.opts.secure?"https":"http",s=this.query||{};return this.opts.timestampRequests!==!1&&(s[this.opts.timestampParam]=Ra()),!this.supportsBinary&&!s.sid&&(s.b64=1),this.createUri(t,s)}}let Da=!1;try{Da=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Jn=Da;function Xn(){}class Zn extends Yn{constructor(t){if(super(t),typeof location<"u"){const s=location.protocol==="https:";let a=location.port;a||(a=s?"443":"80"),this.xd=typeof location<"u"&&t.hostname!==location.hostname||a!==t.port}}doWrite(t,s){const a=this.request({method:"POST",data:t});a.on("success",s),a.on("error",(n,r)=>{this.onError("xhr post error",n,r)})}doPoll(){const t=this.request();t.on("data",this.onData.bind(this)),t.on("error",(s,a)=>{this.onError("xhr poll error",s,a)}),this.pollXhr=t}}class Re extends de{constructor(t,s,a){super(),this.createRequest=t,rs(this,a),this._opts=a,this._method=a.method||"GET",this._uri=s,this._data=a.data!==void 0?a.data:null,this._create()}_create(){var t;const s=Pa(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");s.xdomain=!!this._opts.xd;const a=this._xhr=this.createRequest(s);try{a.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){a.setDisableHeaderCheck&&a.setDisableHeaderCheck(!0);for(let n in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(n)&&a.setRequestHeader(n,this._opts.extraHeaders[n])}}catch{}if(this._method==="POST")try{a.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{a.setRequestHeader("Accept","*/*")}catch{}(t=this._opts.cookieJar)===null||t===void 0||t.addCookies(a),"withCredentials"in a&&(a.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(a.timeout=this._opts.requestTimeout),a.onreadystatechange=()=>{var n;a.readyState===3&&((n=this._opts.cookieJar)===null||n===void 0||n.parseCookies(a.getResponseHeader("set-cookie"))),a.readyState===4&&(a.status===200||a.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof a.status=="number"?a.status:0)},0))},a.send(this._data)}catch(n){this.setTimeoutFn(()=>{this._onError(n)},0);return}typeof document<"u"&&(this._index=Re.requestsCount++,Re.requests[this._index]=this)}_onError(t){this.emitReserved("error",t,this._xhr),this._cleanup(!0)}_cleanup(t){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Xn,t)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Re.requests[this._index],this._xhr=null}}_onLoad(){const t=this._xhr.responseText;t!==null&&(this.emitReserved("data",t),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Re.requestsCount=0;Re.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",la);else if(typeof addEventListener=="function"){const e="onpagehide"in Se?"pagehide":"unload";addEventListener(e,la,!1)}}function la(){for(let e in Re.requests)Re.requests.hasOwnProperty(e)&&Re.requests[e].abort()}const er=function(){const e=Na({xdomain:!1});return e&&e.responseType!==null}();class tr extends Zn{constructor(t){super(t);const s=t&&t.forceBase64;this.supportsBinary=er&&!s}request(t={}){return Object.assign(t,{xd:this.xd},this.opts),new Re(Na,this.uri(),t)}}function Na(e){const t=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!t||Jn))return new XMLHttpRequest}catch{}if(!t)try{return new Se[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Fa=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class sr extends js{get name(){return"websocket"}doOpen(){const t=this.uri(),s=this.opts.protocols,a=Fa?{}:Pa(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(a.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(t,s,a)}catch(n){return this.emitReserved("error",n)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=t=>this.onClose({description:"websocket connection closed",context:t}),this.ws.onmessage=t=>this.onData(t.data),this.ws.onerror=t=>this.onError("websocket error",t)}write(t){this.writable=!1;for(let s=0;s<t.length;s++){const a=t[s],n=s===t.length-1;Hs(a,this.supportsBinary,r=>{try{this.doWrite(a,r)}catch{}n&&ns(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const t=this.opts.secure?"wss":"ws",s=this.query||{};return this.opts.timestampRequests&&(s[this.opts.timestampParam]=Ra()),this.supportsBinary||(s.b64=1),this.createUri(t,s)}}const gs=Se.WebSocket||Se.MozWebSocket;class ar extends sr{createSocket(t,s,a){return Fa?new gs(t,s,a):s?new gs(t,s):new gs(t)}doWrite(t,s){this.ws.send(s)}}class nr extends js{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(t){return this.emitReserved("error",t)}this._transport.closed.then(()=>{this.onClose()}).catch(t=>{this.onError("webtransport error",t)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(t=>{const s=Fn(Number.MAX_SAFE_INTEGER,this.socket.binaryType),a=t.readable.pipeThrough(s).getReader(),n=Nn();n.readable.pipeTo(t.writable),this._writer=n.writable.getWriter();const r=()=>{a.read().then(({done:c,value:l})=>{c||(this.onPacket(l),r())}).catch(c=>{})};r();const i={type:"open"};this.query.sid&&(i.data=`{"sid":"${this.query.sid}"}`),this._writer.write(i).then(()=>this.onOpen())})})}write(t){this.writable=!1;for(let s=0;s<t.length;s++){const a=t[s],n=s===t.length-1;this._writer.write(a).then(()=>{n&&ns(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var t;(t=this._transport)===null||t===void 0||t.close()}}const rr={websocket:ar,webtransport:nr,polling:tr},or=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,ir=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ws(e){if(e.length>8e3)throw"URI too long";const t=e,s=e.indexOf("["),a=e.indexOf("]");s!=-1&&a!=-1&&(e=e.substring(0,s)+e.substring(s,a).replace(/:/g,";")+e.substring(a,e.length));let n=or.exec(e||""),r={},i=14;for(;i--;)r[ir[i]]=n[i]||"";return s!=-1&&a!=-1&&(r.source=t,r.host=r.host.substring(1,r.host.length-1).replace(/;/g,":"),r.authority=r.authority.replace("[","").replace("]","").replace(/;/g,":"),r.ipv6uri=!0),r.pathNames=lr(r,r.path),r.queryKey=cr(r,r.query),r}function lr(e,t){const s=/\/{2,9}/g,a=t.replace(s,"/").split("/");return(t.slice(0,1)=="/"||t.length===0)&&a.splice(0,1),t.slice(-1)=="/"&&a.splice(a.length-1,1),a}function cr(e,t){const s={};return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(a,n,r){n&&(s[n]=r)}),s}const $s=typeof addEventListener=="function"&&typeof removeEventListener=="function",Nt=[];$s&&addEventListener("offline",()=>{Nt.forEach(e=>e())},!1);class Qe extends de{constructor(t,s){if(super(),this.binaryType=Un,this.writeBuffer=[],this._prevBufferLen=0,this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,t&&typeof t=="object"&&(s=t,t=null),t){const a=ws(t);s.hostname=a.host,s.secure=a.protocol==="https"||a.protocol==="wss",s.port=a.port,a.query&&(s.query=a.query)}else s.host&&(s.hostname=ws(s.host).host);rs(this,s),this.secure=s.secure!=null?s.secure:typeof location<"u"&&location.protocol==="https:",s.hostname&&!s.port&&(s.port=this.secure?"443":"80"),this.hostname=s.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=s.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),this.transports=[],this._transportsByName={},s.transports.forEach(a=>{const n=a.prototype.name;this.transports.push(n),this._transportsByName[n]=a}),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},s),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Gn(this.opts.query)),$s&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Nt.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(t){const s=Object.assign({},this.opts.query);s.EIO=qa,s.transport=t,this.id&&(s.sid=this.id);const a=Object.assign({},this.opts,{query:s,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[t]);return new this._transportsByName[t](a)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const t=this.opts.rememberUpgrade&&Qe.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const s=this.createTransport(t);s.open(),this.setTransport(s)}setTransport(t){this.transport&&this.transport.removeAllListeners(),this.transport=t,t.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",s=>this._onClose("transport close",s))}onOpen(){this.readyState="open",Qe.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush()}_onPacket(t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",t),this.emitReserved("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const s=new Error("server error");s.code=t.data,this._onError(s);break;case"message":this.emitReserved("data",t.data),this.emitReserved("message",t.data);break}}onHandshake(t){this.emitReserved("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this._pingInterval=t.pingInterval,this._pingTimeout=t.pingTimeout,this._maxPayload=t.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const t=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+t,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},t),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const t=this._getWritablePackets();this.transport.send(t),this._prevBufferLen=t.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let s=1;for(let a=0;a<this.writeBuffer.length;a++){const n=this.writeBuffer[a].data;if(n&&(s+=zn(n)),a>0&&s>this._maxPayload)return this.writeBuffer.slice(0,a);s+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const t=Date.now()>this._pingTimeoutTime;return t&&(this._pingTimeoutTime=0,ns(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),t}write(t,s,a){return this._sendPacket("message",t,s,a),this}send(t,s,a){return this._sendPacket("message",t,s,a),this}_sendPacket(t,s,a,n){if(typeof s=="function"&&(n=s,s=void 0),typeof a=="function"&&(n=a,a=null),this.readyState==="closing"||this.readyState==="closed")return;a=a||{},a.compress=a.compress!==!1;const r={type:t,data:s,options:a};this.emitReserved("packetCreate",r),this.writeBuffer.push(r),n&&this.once("flush",n),this.flush()}close(){const t=()=>{this._onClose("forced close"),this.transport.close()},s=()=>{this.off("upgrade",s),this.off("upgradeError",s),t()},a=()=>{this.once("upgrade",s),this.once("upgradeError",s)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?a():t()}):this.upgrading?a():t()),this}_onError(t){if(Qe.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",t),this._onClose("transport error",t)}_onClose(t,s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),$s&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const a=Nt.indexOf(this._offlineEventListener);a!==-1&&Nt.splice(a,1)}this.readyState="closed",this.id=null,this.emitReserved("close",t,s),this.writeBuffer=[],this._prevBufferLen=0}}}Qe.protocol=qa;class dr extends Qe{constructor(){super(...arguments),this._upgrades=[]}onOpen(){if(super.onOpen(),this.readyState==="open"&&this.opts.upgrade)for(let t=0;t<this._upgrades.length;t++)this._probe(this._upgrades[t])}_probe(t){let s=this.createTransport(t),a=!1;Qe.priorWebsocketSuccess=!1;const n=()=>{a||(s.send([{type:"ping",data:"probe"}]),s.once("packet",u=>{if(!a)if(u.type==="pong"&&u.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",s),!s)return;Qe.priorWebsocketSuccess=s.name==="websocket",this.transport.pause(()=>{a||this.readyState!=="closed"&&(p(),this.setTransport(s),s.send([{type:"upgrade"}]),this.emitReserved("upgrade",s),s=null,this.upgrading=!1,this.flush())})}else{const m=new Error("probe error");m.transport=s.name,this.emitReserved("upgradeError",m)}}))};function r(){a||(a=!0,p(),s.close(),s=null)}const i=u=>{const m=new Error("probe error: "+u);m.transport=s.name,r(),this.emitReserved("upgradeError",m)};function c(){i("transport closed")}function l(){i("socket closed")}function d(u){s&&u.name!==s.name&&r()}const p=()=>{s.removeListener("open",n),s.removeListener("error",i),s.removeListener("close",c),this.off("close",l),this.off("upgrading",d)};s.once("open",n),s.once("error",i),s.once("close",c),this.once("close",l),this.once("upgrading",d),this._upgrades.indexOf("webtransport")!==-1&&t!=="webtransport"?this.setTimeoutFn(()=>{a||s.open()},200):s.open()}onHandshake(t){this._upgrades=this._filterUpgrades(t.upgrades),super.onHandshake(t)}_filterUpgrades(t){const s=[];for(let a=0;a<t.length;a++)~this.transports.indexOf(t[a])&&s.push(t[a]);return s}}let ur=class extends dr{constructor(t,s={}){const a=typeof t=="object"?t:s;(!a.transports||a.transports&&typeof a.transports[0]=="string")&&(a.transports=(a.transports||["polling","websocket","webtransport"]).map(n=>rr[n]).filter(n=>!!n)),super(t,a)}};function pr(e,t="",s){let a=e;s=s||typeof location<"u"&&location,e==null&&(e=s.protocol+"//"+s.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=s.protocol+e:e=s.host+e),/^(https?|wss?):\/\//.test(e)||(typeof s<"u"?e=s.protocol+"//"+e:e="https://"+e),a=ws(e)),a.port||(/^(http|ws)$/.test(a.protocol)?a.port="80":/^(http|ws)s$/.test(a.protocol)&&(a.port="443")),a.path=a.path||"/";const r=a.host.indexOf(":")!==-1?"["+a.host+"]":a.host;return a.id=a.protocol+"://"+r+":"+a.port+t,a.href=a.protocol+"://"+r+(s&&s.port===a.port?"":":"+a.port),a}const hr=typeof ArrayBuffer=="function",mr=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Oa=Object.prototype.toString,gr=typeof Blob=="function"||typeof Blob<"u"&&Oa.call(Blob)==="[object BlobConstructor]",fr=typeof File=="function"||typeof File<"u"&&Oa.call(File)==="[object FileConstructor]";function zs(e){return hr&&(e instanceof ArrayBuffer||mr(e))||gr&&e instanceof Blob||fr&&e instanceof File}function Ft(e,t){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let s=0,a=e.length;s<a;s++)if(Ft(e[s]))return!0;return!1}if(zs(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Ft(e.toJSON(),!0);for(const s in e)if(Object.prototype.hasOwnProperty.call(e,s)&&Ft(e[s]))return!0;return!1}function vr(e){const t=[],s=e.data,a=e;return a.data=ks(s,t),a.attachments=t.length,{packet:a,buffers:t}}function ks(e,t){if(!e)return e;if(zs(e)){const s={_placeholder:!0,num:t.length};return t.push(e),s}else if(Array.isArray(e)){const s=new Array(e.length);for(let a=0;a<e.length;a++)s[a]=ks(e[a],t);return s}else if(typeof e=="object"&&!(e instanceof Date)){const s={};for(const a in e)Object.prototype.hasOwnProperty.call(e,a)&&(s[a]=ks(e[a],t));return s}return e}function yr(e,t){return e.data=Es(e.data,t),delete e.attachments,e}function Es(e,t){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<t.length)return t[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let s=0;s<e.length;s++)e[s]=Es(e[s],t);else if(typeof e=="object")for(const s in e)Object.prototype.hasOwnProperty.call(e,s)&&(e[s]=Es(e[s],t));return e}const br=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Y;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(Y||(Y={}));class wr{constructor(t){this.replacer=t}encode(t){return(t.type===Y.EVENT||t.type===Y.ACK)&&Ft(t)?this.encodeAsBinary({type:t.type===Y.EVENT?Y.BINARY_EVENT:Y.BINARY_ACK,nsp:t.nsp,data:t.data,id:t.id}):[this.encodeAsString(t)]}encodeAsString(t){let s=""+t.type;return(t.type===Y.BINARY_EVENT||t.type===Y.BINARY_ACK)&&(s+=t.attachments+"-"),t.nsp&&t.nsp!=="/"&&(s+=t.nsp+","),t.id!=null&&(s+=t.id),t.data!=null&&(s+=JSON.stringify(t.data,this.replacer)),s}encodeAsBinary(t){const s=vr(t),a=this.encodeAsString(s.packet),n=s.buffers;return n.unshift(a),n}}class Qs extends de{constructor(t){super(),this.reviver=t}add(t){let s;if(typeof t=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");s=this.decodeString(t);const a=s.type===Y.BINARY_EVENT;a||s.type===Y.BINARY_ACK?(s.type=a?Y.EVENT:Y.ACK,this.reconstructor=new $r(s),s.attachments===0&&super.emitReserved("decoded",s)):super.emitReserved("decoded",s)}else if(zs(t)||t.base64)if(this.reconstructor)s=this.reconstructor.takeBinaryData(t),s&&(this.reconstructor=null,super.emitReserved("decoded",s));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+t)}decodeString(t){let s=0;const a={type:Number(t.charAt(0))};if(Y[a.type]===void 0)throw new Error("unknown packet type "+a.type);if(a.type===Y.BINARY_EVENT||a.type===Y.BINARY_ACK){const r=s+1;for(;t.charAt(++s)!=="-"&&s!=t.length;);const i=t.substring(r,s);if(i!=Number(i)||t.charAt(s)!=="-")throw new Error("Illegal attachments");a.attachments=Number(i)}if(t.charAt(s+1)==="/"){const r=s+1;for(;++s&&!(t.charAt(s)===","||s===t.length););a.nsp=t.substring(r,s)}else a.nsp="/";const n=t.charAt(s+1);if(n!==""&&Number(n)==n){const r=s+1;for(;++s;){const i=t.charAt(s);if(i==null||Number(i)!=i){--s;break}if(s===t.length)break}a.id=Number(t.substring(r,s+1))}if(t.charAt(++s)){const r=this.tryParse(t.substr(s));if(Qs.isPayloadValid(a.type,r))a.data=r;else throw new Error("invalid payload")}return a}tryParse(t){try{return JSON.parse(t,this.reviver)}catch{return!1}}static isPayloadValid(t,s){switch(t){case Y.CONNECT:return ca(s);case Y.DISCONNECT:return s===void 0;case Y.CONNECT_ERROR:return typeof s=="string"||ca(s);case Y.EVENT:case Y.BINARY_EVENT:return Array.isArray(s)&&(typeof s[0]=="number"||typeof s[0]=="string"&&br.indexOf(s[0])===-1);case Y.ACK:case Y.BINARY_ACK:return Array.isArray(s)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class $r{constructor(t){this.packet=t,this.buffers=[],this.reconPack=t}takeBinaryData(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){const s=yr(this.reconPack,this.buffers);return this.finishedReconstruction(),s}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}function ca(e){return Object.prototype.toString.call(e)==="[object Object]"}const kr=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Qs,Encoder:wr,get PacketType(){return Y}},Symbol.toStringTag,{value:"Module"}));function Ie(e,t,s){return e.on(t,s),function(){e.off(t,s)}}const Er=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Ua extends de{constructor(t,s,a){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=t,this.nsp=s,a&&a.auth&&(this.auth=a.auth),this._opts=Object.assign({},a),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const t=this.io;this.subs=[Ie(t,"open",this.onopen.bind(this)),Ie(t,"packet",this.onpacket.bind(this)),Ie(t,"error",this.onerror.bind(this)),Ie(t,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...t){return t.unshift("message"),this.emit.apply(this,t),this}emit(t,...s){var a,n,r;if(Er.hasOwnProperty(t))throw new Error('"'+t.toString()+'" is a reserved event name');if(s.unshift(t),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(s),this;const i={type:Y.EVENT,data:s};if(i.options={},i.options.compress=this.flags.compress!==!1,typeof s[s.length-1]=="function"){const p=this.ids++,u=s.pop();this._registerAckCallback(p,u),i.id=p}const c=(n=(a=this.io.engine)===null||a===void 0?void 0:a.transport)===null||n===void 0?void 0:n.writable,l=this.connected&&!(!((r=this.io.engine)===null||r===void 0)&&r._hasPingExpired());return this.flags.volatile&&!c||(l?(this.notifyOutgoingListeners(i),this.packet(i)):this.sendBuffer.push(i)),this.flags={},this}_registerAckCallback(t,s){var a;const n=(a=this.flags.timeout)!==null&&a!==void 0?a:this._opts.ackTimeout;if(n===void 0){this.acks[t]=s;return}const r=this.io.setTimeoutFn(()=>{delete this.acks[t];for(let c=0;c<this.sendBuffer.length;c++)this.sendBuffer[c].id===t&&this.sendBuffer.splice(c,1);s.call(this,new Error("operation has timed out"))},n),i=(...c)=>{this.io.clearTimeoutFn(r),s.apply(this,c)};i.withError=!0,this.acks[t]=i}emitWithAck(t,...s){return new Promise((a,n)=>{const r=(i,c)=>i?n(i):a(c);r.withError=!0,s.push(r),this.emit(t,...s)})}_addToQueue(t){let s;typeof t[t.length-1]=="function"&&(s=t.pop());const a={id:this._queueSeq++,tryCount:0,pending:!1,args:t,flags:Object.assign({fromQueue:!0},this.flags)};t.push((n,...r)=>(this._queue[0],n!==null?a.tryCount>this._opts.retries&&(this._queue.shift(),s&&s(n)):(this._queue.shift(),s&&s(null,...r)),a.pending=!1,this._drainQueue())),this._queue.push(a),this._drainQueue()}_drainQueue(t=!1){if(!this.connected||this._queue.length===0)return;const s=this._queue[0];s.pending&&!t||(s.pending=!0,s.tryCount++,this.flags=s.flags,this.emit.apply(this,s.args))}packet(t){t.nsp=this.nsp,this.io._packet(t)}onopen(){typeof this.auth=="function"?this.auth(t=>{this._sendConnectPacket(t)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(t){this.packet({type:Y.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},t):t})}onerror(t){this.connected||this.emitReserved("connect_error",t)}onclose(t,s){this.connected=!1,delete this.id,this.emitReserved("disconnect",t,s),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(t=>{if(!this.sendBuffer.some(a=>String(a.id)===t)){const a=this.acks[t];delete this.acks[t],a.withError&&a.call(this,new Error("socket has been disconnected"))}})}onpacket(t){if(t.nsp===this.nsp)switch(t.type){case Y.CONNECT:t.data&&t.data.sid?this.onconnect(t.data.sid,t.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Y.EVENT:case Y.BINARY_EVENT:this.onevent(t);break;case Y.ACK:case Y.BINARY_ACK:this.onack(t);break;case Y.DISCONNECT:this.ondisconnect();break;case Y.CONNECT_ERROR:this.destroy();const a=new Error(t.data.message);a.data=t.data.data,this.emitReserved("connect_error",a);break}}onevent(t){const s=t.data||[];t.id!=null&&s.push(this.ack(t.id)),this.connected?this.emitEvent(s):this.receiveBuffer.push(Object.freeze(s))}emitEvent(t){if(this._anyListeners&&this._anyListeners.length){const s=this._anyListeners.slice();for(const a of s)a.apply(this,t)}super.emit.apply(this,t),this._pid&&t.length&&typeof t[t.length-1]=="string"&&(this._lastOffset=t[t.length-1])}ack(t){const s=this;let a=!1;return function(...n){a||(a=!0,s.packet({type:Y.ACK,id:t,data:n}))}}onack(t){const s=this.acks[t.id];typeof s=="function"&&(delete this.acks[t.id],s.withError&&t.data.unshift(null),s.apply(this,t.data))}onconnect(t,s){this.id=t,this.recovered=s&&this._pid===s,this._pid=s,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(t=>this.emitEvent(t)),this.receiveBuffer=[],this.sendBuffer.forEach(t=>{this.notifyOutgoingListeners(t),this.packet(t)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(t=>t()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Y.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(t){return this.flags.compress=t,this}get volatile(){return this.flags.volatile=!0,this}timeout(t){return this.flags.timeout=t,this}onAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(t),this}prependAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(t),this}offAny(t){if(!this._anyListeners)return this;if(t){const s=this._anyListeners;for(let a=0;a<s.length;a++)if(t===s[a])return s.splice(a,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(t),this}prependAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(t),this}offAnyOutgoing(t){if(!this._anyOutgoingListeners)return this;if(t){const s=this._anyOutgoingListeners;for(let a=0;a<s.length;a++)if(t===s[a])return s.splice(a,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(t){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const s=this._anyOutgoingListeners.slice();for(const a of s)a.apply(this,t.data)}}}function pt(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}pt.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var t=Math.random(),s=Math.floor(t*this.jitter*e);e=Math.floor(t*10)&1?e+s:e-s}return Math.min(e,this.max)|0};pt.prototype.reset=function(){this.attempts=0};pt.prototype.setMin=function(e){this.ms=e};pt.prototype.setMax=function(e){this.max=e};pt.prototype.setJitter=function(e){this.jitter=e};class Ss extends de{constructor(t,s){var a;super(),this.nsps={},this.subs=[],t&&typeof t=="object"&&(s=t,t=void 0),s=s||{},s.path=s.path||"/socket.io",this.opts=s,rs(this,s),this.reconnection(s.reconnection!==!1),this.reconnectionAttempts(s.reconnectionAttempts||1/0),this.reconnectionDelay(s.reconnectionDelay||1e3),this.reconnectionDelayMax(s.reconnectionDelayMax||5e3),this.randomizationFactor((a=s.randomizationFactor)!==null&&a!==void 0?a:.5),this.backoff=new pt({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(s.timeout==null?2e4:s.timeout),this._readyState="closed",this.uri=t;const n=s.parser||kr;this.encoder=new n.Encoder,this.decoder=new n.Decoder,this._autoConnect=s.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(t){return arguments.length?(this._reconnection=!!t,t||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(t){return t===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=t,this)}reconnectionDelay(t){var s;return t===void 0?this._reconnectionDelay:(this._reconnectionDelay=t,(s=this.backoff)===null||s===void 0||s.setMin(t),this)}randomizationFactor(t){var s;return t===void 0?this._randomizationFactor:(this._randomizationFactor=t,(s=this.backoff)===null||s===void 0||s.setJitter(t),this)}reconnectionDelayMax(t){var s;return t===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=t,(s=this.backoff)===null||s===void 0||s.setMax(t),this)}timeout(t){return arguments.length?(this._timeout=t,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(t){if(~this._readyState.indexOf("open"))return this;this.engine=new ur(this.uri,this.opts);const s=this.engine,a=this;this._readyState="opening",this.skipReconnect=!1;const n=Ie(s,"open",function(){a.onopen(),t&&t()}),r=c=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",c),t?t(c):this.maybeReconnectOnOpen()},i=Ie(s,"error",r);if(this._timeout!==!1){const c=this._timeout,l=this.setTimeoutFn(()=>{n(),r(new Error("timeout")),s.close()},c);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}return this.subs.push(n),this.subs.push(i),this}connect(t){return this.open(t)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const t=this.engine;this.subs.push(Ie(t,"ping",this.onping.bind(this)),Ie(t,"data",this.ondata.bind(this)),Ie(t,"error",this.onerror.bind(this)),Ie(t,"close",this.onclose.bind(this)),Ie(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(t){try{this.decoder.add(t)}catch(s){this.onclose("parse error",s)}}ondecoded(t){ns(()=>{this.emitReserved("packet",t)},this.setTimeoutFn)}onerror(t){this.emitReserved("error",t)}socket(t,s){let a=this.nsps[t];return a?this._autoConnect&&!a.active&&a.connect():(a=new Ua(this,t,s),this.nsps[t]=a),a}_destroy(t){const s=Object.keys(this.nsps);for(const a of s)if(this.nsps[a].active)return;this._close()}_packet(t){const s=this.encoder.encode(t);for(let a=0;a<s.length;a++)this.engine.write(s[a],t.options)}cleanup(){this.subs.forEach(t=>t()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(t,s){var a;this.cleanup(),(a=this.engine)===null||a===void 0||a.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",t,s),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const t=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const s=this.backoff.duration();this._reconnecting=!0;const a=this.setTimeoutFn(()=>{t.skipReconnect||(this.emitReserved("reconnect_attempt",t.backoff.attempts),!t.skipReconnect&&t.open(n=>{n?(t._reconnecting=!1,t.reconnect(),this.emitReserved("reconnect_error",n)):t.onreconnect()}))},s);this.opts.autoUnref&&a.unref(),this.subs.push(()=>{this.clearTimeoutFn(a)})}}onreconnect(){const t=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",t)}}const gt={};function Ct(e,t){typeof e=="object"&&(t=e,e=void 0),t=t||{};const s=pr(e,t.path||"/socket.io"),a=s.source,n=s.id,r=s.path,i=gt[n]&&r in gt[n].nsps,c=t.forceNew||t["force new connection"]||t.multiplex===!1||i;let l;return c?l=new Ss(a,t):(gt[n]||(gt[n]=new Ss(a,t)),l=gt[n]),s.query&&!t.query&&(t.query=s.queryKey),l.socket(s.path,t)}Object.assign(Ct,{Manager:Ss,Socket:Ua,io:Ct,connect:Ct});class Sr{constructor(){this.socket=null,this.listeners=new Map,this.subscribedMangas=new Set}connect(){var t;(t=this.socket)!=null&&t.connected||(this.socket=Ct({autoConnect:!0,reconnection:!0,reconnectionDelay:1e3,reconnectionAttempts:10}),this.socket.on("connect",()=>{console.log("[Socket] Connected:",this.socket.id),this.subscribedMangas.forEach(s=>{this.socket.emit("subscribe:manga",s)}),this.socket.emit("subscribe:global")}),this.socket.on("disconnect",s=>{console.log("[Socket] Disconnected:",s)}),this.socket.on("connect_error",s=>{console.error("[Socket] Connection error:",s.message)}))}disconnect(){this.socket&&(this.socket.disconnect(),this.socket=null)}subscribeToManga(t){var s;this.subscribedMangas.add(t),(s=this.socket)!=null&&s.connected&&this.socket.emit("subscribe:manga",t)}unsubscribeFromManga(t){var s;this.subscribedMangas.delete(t),(s=this.socket)!=null&&s.connected&&this.socket.emit("unsubscribe:manga",t)}on(t,s){this.listeners.has(t)||this.listeners.set(t,new Set),this.listeners.get(t).add(s),this.socket&&this.socket.on(t,s)}off(t,s){this.listeners.has(t)&&this.listeners.get(t).delete(s),this.socket&&this.socket.off(t,s)}emit(t,s){var a;(a=this.socket)!=null&&a.connected&&this.socket.emit(t,s)}}const te={CHAPTER_DOWNLOADED:"chapter:downloaded",CHAPTER_HIDDEN:"chapter:hidden",CHAPTER_UNHIDDEN:"chapter:unhidden",MANGA_UPDATED:"manga:updated",MANGA_ADDED:"manga:added",MANGA_DELETED:"manga:deleted",DOWNLOAD_PROGRESS:"download:progress",DOWNLOAD_COMPLETED:"download:completed",QUEUE_UPDATED:"queue:updated",ACTION_RECORDED:"action:recorded",ACTION_UNDONE:"action:undone",SITE_CHALLENGE:"site:challenge",SITE_CHALLENGE_CLEARED:"site:challenge-cleared",SITE_SESSION:"site:session",TORRENT_UPDATE:"torrent:update",IMPORT_PROGRESS:"import:progress"},K=new Sr,ye={bookmarks:[],series:[],categories:[],favorites:{favorites:{},listOrder:[]}},Te=new Set,ce=new Map,bt=new Map;function Cr(e){return ye[e]}function xr(e,t){ye[e]=t,Te.add(e),Mt(e)}function Lr(e,t){return bt.has(e)||bt.set(e,new Set),bt.get(e).add(t),()=>{var s;return(s=bt.get(e))==null?void 0:s.delete(t)}}function Mt(e){const t=bt.get(e);t&&t.forEach(s=>s(ye[e]))}function wt(e){Te.delete(e),ce.delete(e)}function Ir(e){return Te.has(e)}async function $t(e=!1){if(!e&&Te.has("bookmarks"))return ye.bookmarks;if(ce.has("bookmarks"))return ce.get("bookmarks");const t=v.getBookmarks().then(s=>(ye.bookmarks=s||[],Te.add("bookmarks"),ce.delete("bookmarks"),Mt("bookmarks"),ye.bookmarks)).catch(s=>{throw ce.delete("bookmarks"),s});return ce.set("bookmarks",t),t}async function Tr(e=!1){if(!e&&Te.has("series"))return ye.series;if(ce.has("series"))return ce.get("series");const t=v.get("/series").then(s=>(ye.series=s||[],Te.add("series"),ce.delete("series"),Mt("series"),ye.series)).catch(s=>{throw ce.delete("series"),s});return ce.set("series",t),t}async function Mr(e=!1){if(!e&&Te.has("categories"))return ye.categories;if(ce.has("categories"))return ce.get("categories");const t=v.get("/categories").then(s=>(ye.categories=s.categories||[],Te.add("categories"),ce.delete("categories"),Mt("categories"),ye.categories)).catch(s=>{throw ce.delete("categories"),s});return ce.set("categories",t),t}async function Ar(e=!1){if(!e&&Te.has("favorites"))return ye.favorites;if(ce.has("favorites"))return ce.get("favorites");const t=v.getFavorites().then(s=>(ye.favorites=s||{favorites:{},listOrder:[]},Te.add("favorites"),ce.delete("favorites"),Mt("favorites"),ye.favorites)).catch(s=>{throw ce.delete("favorites"),s});return ce.set("favorites",t),t}function Br(){K.on(te.MANGA_UPDATED,()=>{wt("bookmarks"),$t(!0)}),K.on(te.MANGA_ADDED,()=>{wt("bookmarks"),$t(!0)}),K.on(te.MANGA_DELETED,()=>{wt("bookmarks"),$t(!0)}),K.on(te.DOWNLOAD_COMPLETED,()=>{wt("bookmarks"),$t(!0)})}Br();const $e={get:Cr,set:xr,subscribe:Lr,invalidate:wt,isLoaded:Ir,loadBookmarks:$t,loadSeries:Tr,loadCategories:Mr,loadFavorites:Ar};function h(e,t="info"){document.querySelectorAll(".toast").forEach(n=>{n.classList.contains("show")&&n.classList.remove("show")});const a=document.createElement("div");a.className=`toast toast-${t}`,a.textContent=e,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("show")),setTimeout(()=>{a.classList.remove("show"),setTimeout(()=>a.remove(),300)},3e3)}const _r={library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',"book-open":'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',"book-marked":'<path d="M10 2v8l3-3 3 3V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',"circle-plus":'<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',check:'<path d="M20 6 9 17l-5-5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',"undo-2":'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',scissors:'<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',save:'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',circle:'<circle cx="12" cy="12" r="10"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',"lock-open":'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',"shield-alert":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',"circle-help":'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',"traffic-cone":'<path d="M9.3 6.2a4.55 4.55 0 0 0 5.4 0"/><path d="M7.9 10.7c.9.8 2.4 1.3 4.1 1.3s3.2-.5 4.1-1.3"/><path d="M13.9 3.5a1.93 1.93 0 0 0-3.8 0L6.1 19.5a1.93 1.93 0 0 0 1.9 2.5h8a1.93 1.93 0 0 0 1.9-2.5z"/><path d="M2 21h20"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',"alarm-clock":'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/>',loader:'<path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',"search-x":'<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',list:'<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',"list-checks":'<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',sliders:'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',images:'<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>',"columns-2":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>',"rectangle-vertical":'<rect width="12" height="20" x="6" y="2" rx="2"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',"arrow-left-right":'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M3 21v-5h5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>',"rotate-cw":'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"message-circle":'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'};function f(e,t={}){const s=_r[e];if(!s)return console.warn("[icons] unknown icon:",e),"";const{size:a,cls:n="",title:r,spin:i=!1}=t,c=["icon",i?"icon-spin":"",n].filter(Boolean).join(" "),l=a?` width="${a}" height="${a}"`:"",d=r?` role="img" aria-label="${String(r).replace(/"/g,"&quot;")}"`:' aria-hidden="true"';return`<svg class="${c}"${l} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${d}>${s}</svg>`}function be(e="book"){return`<div class="placeholder" data-icon="${e}"></div>`}function Me(e,t,s={}){const{kind:a="book",self:n=!1,attrs:r=""}=s,i=String(t??"").replace(/"/g,"&quot;"),c=`<div class=&quot;placeholder&quot; data-icon=&quot;${a}&quot;></div>`,l=n?"this.outerHTML":"this.parentElement.innerHTML";return`<img src="${e}" alt="${i}" loading="lazy"${r?" "+r:""} onerror="${l}='${c}'">`}const da=`${f("folder")} Scan Folder`,ua=`${f("loader",{spin:!0})} Scanning...`;async function qr(e,t,s){try{e&&(e.disabled=!0,e.innerHTML=ua),t&&(t.innerHTML=ua),h("Scanning downloads folder...","info");const n=(await v.scanLibrary()).found||[];if(n.length===0){h("Scan complete: No new manga found","info"),s&&s();return}Pr(n,s)}catch(a){h("Scan failed: "+a.message,"error")}finally{e&&(e.disabled=!1,e.innerHTML=da),t&&(t.innerHTML=da)}}async function Pr(e,t){const s=document.createElement("div");s.id="import-modal-overlay",s.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;";const a=document.createElement("div");a.style.cssText="background:var(--bg-primary);border-radius:8px;padding:24px;max-width:500px;width:90%;max-height:80vh;overflow-y:auto;",a.innerHTML=`
    <h2 style="margin:0 0 16px 0;">Import Local Manga</h2>
    <p style="margin:0 0 16px 0;color:var(--text-secondary);">Found ${e.length} new folder(s). Select which to import:</p>
    <div id="import-folder-list" style="max-height:300px;overflow-y:auto;margin-bottom:16px;">
      ${e.map(n=>`
        <label style="display:flex;align-items:center;gap:12px;padding:8px;background:var(--bg-secondary);border-radius:4px;margin-bottom:8px;cursor:pointer;">
          <input type="checkbox" class="import-checkbox" data-folder="${n.folderName}" checked>
          <div style="flex:1;">
            <div style="font-weight:bold;">${n.folderName}</div>
            <div style="font-size:12px;color:var(--text-secondary);">
              ${n.hasChapters?`${n.chapterCount} chapter(s)`:""}
              ${n.hasChapters&&n.hasCbz?" | ":""}
              ${n.hasCbz?`${n.cbzFiles} CBZ file(s)`:""}
            </div>
          </div>
        </label>
      `).join("")}
    </div>
    <div style="display:flex;gap:12px;justify-content:flex-end;">
      <button id="import-cancel-btn" class="btn" style="background:var(--bg-secondary);">Cancel</button>
      <button id="import-all-btn" class="btn btn-primary">Import Selected</button>
    </div>
  `,s.appendChild(a),document.body.appendChild(s),document.getElementById("import-cancel-btn").addEventListener("click",()=>{s.remove()}),document.getElementById("import-all-btn").addEventListener("click",async()=>{const n=document.querySelectorAll(".import-checkbox:checked"),r=Array.from(n).map(l=>l.dataset.folder);if(r.length===0){h("No folders selected","warning");return}const i=document.getElementById("import-all-btn");i.disabled=!0,i.textContent="Importing...";let c=0;for(const l of r)try{await v.importLocalManga(l),c++}catch(d){console.error("Failed to import",l,d)}s.remove(),h(`Imported ${c} manga`,"success"),t&&t()}),s.addEventListener("click",n=>{n.target===s&&s.remove()})}function Rr(e={}){const{size:t,stroke:s="currentColor",accent:a="var(--accent-primary, #E03A2F)",strokeWidth:n=2,cls:r=""}=e,i=t?` width="${t}" height="${t}"`:"";return`<svg class="${`logo-mark ${r}`.trim()}"${i} viewBox="0 0 24 24" fill="none" stroke="${s}" stroke-width="${n}" stroke-linejoin="round" aria-hidden="true"><polygon points="3,3 10.5,3 8.5,21 3,21"/><polygon points="13,3 21,3 21,10.5 12.17,10.5" fill="${a}" stroke="${a}"/><polygon points="11.89,13 21,13 21,21 11,21"/></svg>`}function pa(){return`${Rr()}<span class="logo-text">Manga<span>Reader</span></span>`}const Z={user:null,get isAdmin(){var e;return((e=this.user)==null?void 0:e.role)==="admin"},get isDemo(){var e;return((e=this.user)==null?void 0:e.role)==="demo"},get canDownload(){var e;return this.isAdmin||!this.isDemo&&!!((e=this.user)!=null&&e.canDownload)},get canEdit(){var e;return this.isAdmin||!this.isDemo&&!!((e=this.user)!=null&&e.canEdit)}};function fs(e){Z.user=e||null}function ve(e="manga"){if(Z.isDemo)return`
    <header>
      <div class="header-content">
        <a href="#/" class="logo">${pa()}</a>
        <div class="header-actions">
          <div class="view-toggle">
            <button class="view-toggle-btn ${e==="manga"?"active":""}" data-view="manga" title="Manga view">${f("library",{title:"Manga view"})}</button>
            <button class="view-toggle-btn ${e==="series"?"active":""}" data-view="series" title="Series view">${f("book-open",{title:"Series view"})}</button>
          </div>
          <span class="demo-badge">Demo</span>
          <a href="/login.html" class="btn btn-secondary" id="demo-exit-btn" title="Exit the demo">${f("log-out",{title:"Exit the demo"})} Exit</a>
        </div>
      </div>
    </header>
  `;const t=Z.isAdmin?`<a href="#/admin" class="btn btn-secondary" title="Admin">${f("wrench",{title:"Admin"})}</a>`:"",s=Z.isAdmin?`<a href="#/admin" class="mobile-menu-item">${f("wrench")} Admin</a>`:"",a=Z.canDownload?`<button class="btn btn-secondary" id="scan-btn">${f("folder")} Scan Folder</button>`:"",n=Z.canDownload?`<button class="mobile-menu-item" id="mobile-scan-btn">${f("folder")} Scan Folder</button>`:"",r=Z.canEdit?e==="series"?`<button class="btn btn-primary" id="add-series-btn">${f("plus")} Add Series</button>`:`<button class="btn btn-primary" id="add-manga-btn">${f("plus")} Add Manga</button>`:"",i=Z.canEdit?e==="series"?`<button class="mobile-menu-item primary" id="mobile-add-series-btn">${f("plus")} Add Series</button>`:`<button class="mobile-menu-item primary" id="mobile-add-btn">${f("plus")} Add Manga</button>`:"";return`
    <header>
      <div class="header-content">
        <a href="#/" class="logo">${pa()}</a>
        <div class="header-actions desktop-only">
          <div class="view-toggle">
            <button class="view-toggle-btn ${e==="manga"?"active":""}" data-view="manga" title="Manga view">${f("library",{title:"Manga view"})}</button>
            <button class="view-toggle-btn ${e==="series"?"active":""}" data-view="series" title="Series view">${f("book-open",{title:"Series view"})}</button>
          </div>
          <button class="btn btn-secondary" id="favorites-btn">${f("star")} Favorites</button>
          <a href="#/queue" class="btn btn-secondary" id="queue-nav-btn" title="Task Queue">${f("list-checks")} Queue</a>
          ${a}
          ${r}
          <button class="btn btn-secondary" id="logout-btn" title="Log out">${f("log-out",{title:"Log out"})}</button>
          <a href="#/scrapers" class="btn btn-secondary" title="Search Scrapers">${f("search",{title:"Search Scrapers"})}</a>
          ${t}
          <a href="#/settings" class="btn btn-secondary" title="Settings">${f("settings",{title:"Settings"})}</a>
        </div>
        <button class="hamburger-btn mobile-only" id="hamburger-btn">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="mobile-menu hidden" id="mobile-menu">
        <div class="mobile-view-toggle">
          <button class="view-toggle-btn ${e==="manga"?"active":""}" data-view="manga">${f("library")} Manga</button>
          <button class="view-toggle-btn ${e==="series"?"active":""}" data-view="series">${f("book-open")} Series</button>
        </div>
        <button class="mobile-menu-item" id="mobile-favorites-btn">${f("star")} Favorites</button>
        <a href="#/queue" class="mobile-menu-item">${f("list-checks")} Task Queue</a>
        ${n}
        ${i}
        <button class="mobile-menu-item" id="mobile-logout-btn">${f("log-out")} Logout</button>
        <a href="#/scrapers" class="mobile-menu-item">${f("search")} Scrapers</a>
        ${s}
        <a href="#/settings" class="mobile-menu-item">${f("settings")} Settings</a>
      </div>
    </header>
  `}function Ue(){const e=document.querySelector("header");if(e&&e.dataset.listenersBound)return;e&&(e.dataset.listenersBound="true");const t=document.getElementById("hamburger-btn"),s=document.getElementById("mobile-menu");t&&s&&t.addEventListener("click",()=>{s.classList.toggle("hidden")});const a=document.getElementById("logout-btn"),n=document.getElementById("mobile-logout-btn"),r=()=>{var x;localStorage.removeItem("manga_auth_token");let $=!1;try{$=!!((x=JSON.parse(localStorage.getItem("manga_user")||"null"))!=null&&x.homeLogin)}catch{}localStorage.removeItem("manga_user"),window.location.href=$?"/_home/logout":"/login.html"};a&&a.addEventListener("click",r),n&&n.addEventListener("click",r);const i=document.getElementById("demo-exit-btn");i&&i.addEventListener("click",$=>{$.preventDefault(),localStorage.removeItem("manga_auth_token"),window.location.href="/login.html"}),document.querySelectorAll("[data-view]").forEach($=>{$.addEventListener("click",()=>{const x=$.dataset.view;localStorage.setItem("library_view_mode",x),document.querySelectorAll("[data-view]").forEach(I=>{I.classList.toggle("active",I.dataset.view===x)}),window.dispatchEvent(new CustomEvent("viewModeChange",{detail:{mode:x}}))})});const c=document.querySelector(".logo");c&&c.addEventListener("click",$=>{localStorage.removeItem("library_active_category"),localStorage.removeItem("library_artist_filter"),localStorage.removeItem("library_search"),$e.loadBookmarks(!0).catch(()=>{}),window.dispatchEvent(new CustomEvent("clearFilters"))});const l=document.getElementById("favorites-btn"),d=document.getElementById("mobile-favorites-btn"),p=$=>{$.preventDefault(),H.go("/favorites")};l&&l.addEventListener("click",p),d&&d.addEventListener("click",p);const u=document.getElementById("queue-nav-btn");u&&u.addEventListener("click",$=>{$.preventDefault(),H.go("/queue")});const m=document.getElementById("add-manga-btn"),b=document.getElementById("mobile-add-btn"),g=()=>{document.getElementById("add-modal")||(sessionStorage.setItem("open_add_modal","1"),H.go("/"))};m&&m.addEventListener("click",g),b&&b.addEventListener("click",g);const y=document.getElementById("scan-btn"),C=document.getElementById("mobile-scan-btn");if(y||C){const $=()=>{qr(y,C,async()=>{await $e.loadBookmarks(!0),H.reload()})};y&&y.addEventListener("click",$),C&&C.addEventListener("click",$)}}const Ha="app-dialog-modal";function Fe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ws(){var e;(e=document.getElementById(Ha))==null||e.remove()}function Va({title:e,message:t,body:s="",confirmText:a="OK",cancelText:n="Cancel",danger:r=!1}){Ws();const i=document.createElement("div");return i.id=Ha,i.className="modal open app-dialog",i.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content app-dialog-content" role="dialog" aria-modal="true" ${e?`aria-label="${Fe(e)}"`:""}>
            ${e?`<div class="modal-header"><h2>${Fe(e)}</h2></div>`:""}
            <div class="app-dialog-body">
                ${t?`<p class="app-dialog-message">${Fe(t)}</p>`:""}
                ${s}
            </div>
            <div class="app-dialog-footer">
                <button type="button" class="btn btn-secondary" data-act="cancel">${Fe(n)}</button>
                <button type="button" class="btn ${r?"btn-danger":"btn-primary"}" data-act="ok">${Fe(a)}</button>
            </div>
        </div>
    `,document.body.appendChild(i),i}function re(e,t={}){const{option:s=null,...a}=t,n=s?`<label class="app-dialog-option"><input type="checkbox" id="app-dialog-option"> ${Fe(s)}</label>`:"";return new Promise(r=>{const i=Va({message:e,body:n,confirmText:a.confirmText||(a.danger?"Delete":"OK"),...a}),c=d=>{var u;const p=s?!!((u=i.querySelector("#app-dialog-option"))!=null&&u.checked):void 0;document.removeEventListener("keydown",l,!0),Ws(),r(s?{ok:d,option:p}:d)},l=d=>{var p;d.key==="Escape"?(d.stopImmediatePropagation(),d.preventDefault(),c(!1)):d.key==="Enter"&&((p=document.activeElement)==null?void 0:p.tagName)!=="BUTTON"&&(d.stopImmediatePropagation(),d.preventDefault(),c(!0))};document.addEventListener("keydown",l,!0),i.querySelector(".modal-overlay").addEventListener("click",()=>c(!1)),i.querySelector('[data-act="cancel"]').addEventListener("click",()=>c(!1)),i.querySelector('[data-act="ok"]').addEventListener("click",()=>c(!0)),i.querySelector('[data-act="ok"]').focus()})}function ja(e,t={}){const{value:s="",placeholder:a="",type:n="text",...r}=t,i=`<input class="app-dialog-input" id="app-dialog-input" type="${Fe(n)}" value="${Fe(s)}" placeholder="${Fe(a)}" autocomplete="off">`;return new Promise(c=>{const l=Va({message:e,body:i,confirmText:r.confirmText||"OK",...r}),d=l.querySelector("#app-dialog-input"),p=m=>{const b=d.value;document.removeEventListener("keydown",u,!0),Ws(),c(m?b:null)},u=m=>{m.key==="Escape"?(m.stopImmediatePropagation(),m.preventDefault(),p(!1)):m.key==="Enter"&&(m.stopImmediatePropagation(),m.preventDefault(),p(!0))};document.addEventListener("keydown",u,!0),l.querySelector(".modal-overlay").addEventListener("click",()=>p(!1)),l.querySelector('[data-act="cancel"]').addEventListener("click",()=>p(!1)),l.querySelector('[data-act="ok"]').addEventListener("click",()=>p(!0)),d.focus(),d.select()})}const Wt={series:"any",downloads:"any",reading:"any",source:"any",monitor:"any"};function Dr(){try{const e=JSON.parse(localStorage.getItem("library_filters")||"{}");return{...Wt,...e&&typeof e=="object"?e:{}}}catch{return{...Wt}}}let A={bookmarks:[],series:[],favorites:{favorites:{},listOrder:[]},activeCategory:localStorage.getItem("library_active_category")||null,artistFilter:null,searchQuery:localStorage.getItem("library_search")||"",searchAuthor:localStorage.getItem("library_search_author")||null,searchAuthorSource:localStorage.getItem("library_search_author_source")||null,sortBy:localStorage.getItem("library_sort")||"updated",filters:Dr(),viewMode:"manga",loading:!0},Gt=[],Ke=null;function Nr(){localStorage.setItem("library_filters",JSON.stringify(A.filters))}function Fr(e){var i,c,l;const t=new Set(e.excludedChapters||[]),s=new Set((e.chapters||[]).filter(d=>!t.has(d.number)).map(d=>d.number)).size||e.uniqueChapters||0,a=e.downloadedCount??((i=e.downloadedChapters)==null?void 0:i.length)??0,n=e.readCount??((c=e.readChapters)==null?void 0:c.length)??0,r=(e.updatedCount??((l=e.updatedChapters)==null?void 0:l.length)??0)>0;return{total:s,downloaded:a,read:n,updates:r}}const Or=[{key:"series",label:"Series",options:[{value:"none",label:"Not in a series",test:e=>!e.series},{value:"in",label:"In a series",test:e=>!!e.series}]},{key:"downloads",label:"Downloads",options:[{value:"none",label:"Nothing downloaded",test:(e,t)=>t.downloaded===0},{value:"partial",label:"Partly downloaded",test:(e,t)=>t.downloaded>0&&t.downloaded<t.total},{value:"complete",label:"Fully downloaded",test:(e,t)=>t.total>0&&t.downloaded>=t.total}]},{key:"reading",label:"Reading",options:[{value:"unread",label:"Not started",test:(e,t)=>t.read===0},{value:"progress",label:"In progress",test:(e,t)=>t.read>0&&t.read<t.total},{value:"finished",label:"Finished",test:(e,t)=>t.total>0&&t.read>=t.total},{value:"updates",label:"New chapters",test:(e,t)=>t.updates}]},{key:"source",label:"Source",options:[]},{key:"monitor",label:"Auto-check",options:[{value:"on",label:"On",test:e=>!!e.autoCheck},{value:"off",label:"Off",test:e=>!e.autoCheck}]}];function Ur(){const t=[...new Set(A.bookmarks.filter(s=>s.source!=="local"&&s.website).map(s=>s.website))].sort().map(s=>({value:`site:${s}`,label:s,test:a=>a.source!=="local"&&a.website===s}));return A.bookmarks.some(s=>s.source==="local")&&t.unshift({value:"local",label:"Local files",test:s=>s.source==="local"}),t}function za(){return Or.map(e=>e.key==="source"?{...e,options:Ur()}:e)}function Qa(){return Object.values(A.filters).filter(e=>e&&e!=="any").length}function Hr(e){const s=za().map(a=>({g:a,option:a.options.find(n=>n.value===A.filters[a.key])})).filter(a=>a.option);return s.length===0?e:e.filter(a=>{const n=Fr(a);return s.every(({option:r})=>r.test(a,n))})}function Kt(e){return String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}function Vr(e){return[...e].sort((t,s)=>{var a,n;switch(A.sortBy){case"az":return(t.alias||t.title).localeCompare(s.alias||s.title);case"za":return(s.alias||s.title).localeCompare(t.alias||t.title);case"lastread":return(s.lastReadAt||"").localeCompare(t.lastReadAt||"");case"chapters":{const r=((a=t.chapters)==null?void 0:a.length)||t.uniqueChapters||0;return(((n=s.chapters)==null?void 0:n.length)||s.uniqueChapters||0)-r}case"updated":default:return(s.updatedAt||"").localeCompare(t.updatedAt||"")}})}function os(){let e=A.bookmarks;const t=(Array.isArray(A.categories)?A.categories:[]).filter(s=>typeof s=="object"?s.isNsfw:!1).map(s=>s.name);if(A.activeCategory==="__nsfw__"?e=e.filter(s=>(s.categories||[]).some(a=>t.includes(a))):A.activeCategory?e=e.filter(s=>(s.categories||[]).includes(A.activeCategory)):t.length>0&&(e=e.filter(s=>!(s.categories||[]).some(a=>t.includes(a)))),A.artistFilter&&(e=e.filter(s=>(s.artists||[]).includes(A.artistFilter))),A.searchQuery){const s=A.searchQuery.toLowerCase();e=e.filter(a=>(a.title||"").toLowerCase().includes(s)||(a.alias||"").toLowerCase().includes(s)||(a.artists||[]).some(n=>n.toLowerCase().includes(s)))}return e=Hr(e),Vr(e)}function jr(e){const t=Qa(),s=za().filter(a=>a.options.length>0);return`
    <div class="library-filter" id="library-filter">
      <button type="button" class="library-filter-btn ${t?"has-filter":""}" id="library-filter-btn" aria-haspopup="true" aria-expanded="false">
        ${f("sliders")} Filter${t?` · ${t}`:""}
      </button>
      <div class="library-filter-menu hidden" id="library-filter-menu" role="menu">
        <div class="library-filter-header">
          <span>Filter library</span>
          <button type="button" class="library-filter-reset" id="library-filter-reset" ${t?"":"hidden"}>Reset</button>
        </div>
        ${s.map(a=>`
          <div class="library-filter-group">
            <div class="library-filter-group-title">${a.label}</div>
            <div class="library-filter-options">
              <button type="button" class="filter-chip ${A.filters[a.key]==="any"||!A.filters[a.key]?"active":""}" data-group="${a.key}" data-value="any">Any</button>
              ${a.options.map(n=>`<button type="button" class="filter-chip ${A.filters[a.key]===n.value?"active":""}" data-group="${a.key}" data-value="${Kt(n.value)}">${Kt(n.label)}</button>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
    <span class="library-count" id="library-count" title="Shown / in library">${e} / ${A.bookmarks.length}</span>
  `}function ha(){const e=document.getElementById("library-grid");if(!e)return;const t=os();e.innerHTML=t.map(is).join("")||ls();const s=document.getElementById("library-count");s&&(s.textContent=`${t.length} / ${A.bookmarks.length}`);const a=Qa(),n=document.getElementById("library-filter-btn");n&&(n.classList.toggle("has-filter",a>0),n.innerHTML=`${f("sliders")} Filter${a?` · ${a}`:""}`);const r=document.getElementById("library-filter-reset");r&&(r.hidden=a===0),document.querySelectorAll("#library-filter-menu .filter-chip").forEach(i=>{const c=A.filters[i.dataset.group]||"any";i.classList.toggle("active",i.dataset.value===c)})}function is(e){var p,u,m;const t=e.alias||e.title,s=e.downloadedCount??((p=e.downloadedChapters)==null?void 0:p.length)??0,a=new Set(e.excludedChapters||[]),n=(e.chapters||[]).filter(b=>!a.has(b.number)),r=new Set(n.map(b=>b.number)).size||e.uniqueChapters||0,i=e.readCount??((u=e.readChapters)==null?void 0:u.length)??0,c=(e.updatedCount??((m=e.updatedChapters)==null?void 0:m.length)??0)>0,l=e.localCover?`/api/public/covers/${e.id}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover,d=e.source==="local";return`
    <div class="manga-card" data-id="${e.id}">
      <div class="manga-card-cover">
        ${l?Me(l,t,{kind:d?"local":"book"}):be(d?"local":"book")}
        <div class="manga-card-badges">
          ${i>0?`<span class="badge badge-read" title="Read">${i}</span>`:""}
          <span class="badge badge-chapters" title="Total">${r}</span>
          ${s>0?`<span class="badge badge-downloaded" title="Downloaded">${s}</span>`:""}
          ${c?'<span class="badge badge-warning" title="Updates available">!</span>':""}
          ${e.autoCheck?`<span class="badge badge-monitored" title="Auto-check enabled">${f("alarm-clock",{title:"Auto-check enabled"})}</span>`:""}
          ${A.activeCategory==="Favorites"?`<span class="badge badge-play" title="Click to Read">${f("play",{title:"Click to Read"})}</span>`:""}
        </div>
      </div>
      <div class="manga-card-title">${t}</div>
    </div>
  `}function ls(){return`
    <div class="empty-state">
      <h2>No manga in your library</h2>
      <p>Click "Add Manga" to get started!</p>
      <button class="btn btn-primary" id="empty-add-btn">+ Add Manga</button>
    </div>
  `}function zr(e){var n;const t=e.alias||e.title,s=((n=e.entries)==null?void 0:n.length)||e.entry_count||0;let a=null;return e.localCover&&e.coverBookmarkId?a=`/api/public/covers/${e.coverBookmarkId}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover&&(a=e.cover),`
    <div class="manga-card series-card" data-series-id="${e.id}">
      <div class="manga-card-cover">
        ${a?Me(a,t,{kind:"series"}):be("series")}
        <div class="manga-card-badges">
          <span class="badge badge-series">Series</span>
          <span class="badge badge-chapters">${s} entries</span>
        </div>
      </div>
      <div class="manga-card-title">${t}</div>
    </div>
  `}function Yt(){const e=localStorage.getItem("library_view_mode");if(e&&e!==A.viewMode&&(A.viewMode=e),A.activeCategory==="Favorites")return H.go("/favorites"),"";let t="";if(A.viewMode==="series"){const s=A.series.map(zr).join("");t=`
      <div class="library-grid" id="library-grid">
        ${A.loading?'<div class="loading-spinner"></div>':s||'<div class="empty-state"><h2>No series yet</h2><p>Create a series to group related manga together.</p><button class="btn btn-primary" id="empty-add-series-btn">+ Create Series</button></div>'}
      </div>
    `}else{const s=os(),n=A.searchAuthor&&A.searchQuery===A.searchAuthor?`
      <div class="manga-card search-sources-card" id="search-sources-card" title="Search online sources for ${Kt(A.searchAuthor)}"
           style="display:flex;align-items:center;justify-content:center;cursor:pointer;border:2px dashed var(--border-color, #3a3a4a);background:transparent;min-height:220px;text-align:center;">
        <div style="padding:1rem;color:var(--text-muted, #9aa);">
          <div style="font-size:2.5rem;line-height:1;margin-bottom:.5rem;">＋</div>
          <div style="font-size:.85rem;">Search sources for<br><strong style="color:var(--text-color, #fff);">${Kt(A.searchAuthor)}</strong></div>
        </div>
      </div>`:"",r=s.map(is).join("")+n;t=`
      <div class="library-controls">
        <div class="search-bar">
          <span class="search-icon">${f("search")}</span>
          <input type="text" id="library-search" placeholder="Search manga or author..." value="${A.searchQuery}" autocomplete="off">
          ${A.searchQuery?'<button class="search-clear" id="search-clear">×</button>':""}
        </div>
        <select class="sort-select" id="library-sort">
          <option value="updated" ${A.sortBy==="updated"?"selected":""}>Recently Updated</option>
          <option value="az" ${A.sortBy==="az"?"selected":""}>A → Z</option>
          <option value="za" ${A.sortBy==="za"?"selected":""}>Z → A</option>
          <option value="lastread" ${A.sortBy==="lastread"?"selected":""}>Last Read</option>
          <option value="chapters" ${A.sortBy==="chapters"?"selected":""}>Most Chapters</option>
        </select>
        ${jr(s.length)}
      </div>
      ${A.artistFilter?`
        <div class="artist-filter-badge" id="artist-filter-badge">
          <span class="artist-filter-icon">${f("palette")}</span>
          <span class="artist-filter-name">${A.artistFilter}</span>
          <span class="artist-filter-clear">×</span>
        </div>
      `:""}
      <div class="library-grid" id="library-grid">
        ${A.loading?'<div class="loading-spinner"></div>':r||ls()}
      </div>
    `}return`
    ${ve(A.viewMode)}
    <div class="container">
      ${t}
    </div>
    ${Qr()}
    ${Gr()}
    ${Kr()}
  `}function Qr(){const{activeCategory:e}=A,s=(Array.isArray(A.categories)?A.categories:[]).map(n=>typeof n=="object"?n:{name:n,isNsfw:!1}),a=s.some(n=>n.isNsfw);return`
      <div class="category-fab" id="category-fab">
      <button class="category-fab-btn ${e?"has-filter":""}" id="category-fab-btn">
        ${e==="__nsfw__"?f("shield-alert",{title:"18+"}):e||f("tag",{title:"Filter by category"})}
      </button>
      <div class="category-fab-menu hidden" id="category-fab-menu">
        <div class="category-fab-menu-header">
          <span>Filter by Category</span>
          <button class="btn-icon small" id="manage-categories-btn" title="Manage categories">${f("settings",{title:"Manage categories"})}</button>
        </div>
        <div class="category-fab-menu-items">
          <button class="category-menu-item ${e?"":"active"}" data-category="">All</button>
          ${a?`<button class="category-menu-item ${e==="__nsfw__"?"active":""}" data-category="__nsfw__" style="color: var(--error);">${f("shield-alert")} All 18+</button>`:""}
          ${s.map(n=>`
            <button class="category-menu-item ${e===n.name?"active":""}" data-category="${n.name}">
              ${n.name}${n.isNsfw?' <span style="color:var(--error);font-size:0.75em;">18+</span>':""}
            </button>
          `).join("")}
        </div>
      </div>
    </div>
    ${Wr()}
      `}function Wr(){const t=(Array.isArray(A.categories)?A.categories:[]).map(s=>typeof s=="object"?s:{name:s,isNsfw:!1});return`
    <div class="modal" id="manage-categories-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content" style="max-width: 450px;">
        <div class="modal-header">
          <h2>${f("settings")} Manage Categories</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group" style="display: flex; gap: 8px; margin-bottom: 16px;">
            <input type="text" id="new-category-input" placeholder="New category name..." style="flex: 1;">
            <button class="btn btn-primary" id="add-category-btn">Add</button>
          </div>
          <div id="categories-list" style="max-height: 300px; overflow-y: auto;">
            ${t.length===0?'<p class="text-muted">No categories yet</p>':""}
            ${t.map(s=>`
              <div class="category-manage-row" style="display: flex; align-items: center; justify-content: space-between; padding: 8px 4px; border-bottom: 1px solid var(--border-color);">
                <span style="flex: 1;">${s.name}</span>
                <div style="display: flex; gap: 6px; align-items: center;">
                  <label style="display: flex; align-items: center; gap: 4px; cursor: pointer; font-size: 0.85em; color: ${s.isNsfw?"var(--error)":"var(--text-secondary)"}">
                    <input type="checkbox" class="nsfw-toggle" data-category="${s.name}" ${s.isNsfw?"checked":""} style="width: 16px; height: 16px;">
                    18+
                  </label>
                  <button class="btn-icon small danger delete-category-btn" data-category="${s.name}" title="Delete">${f("trash-2",{title:"Delete"})}</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="close-manage-categories-btn">Close</button>
        </div>
      </div>
    </div>
  `}function Gr(){return`
      <div class="modal" id="add-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>Add Manga</h2>
          <button class="modal-close" id="add-modal-close">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="manga-url">Manga URL</label>
            <input type="url" id="manga-url" placeholder="https://comix.li/..." required>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="add-modal-cancel">Cancel</button>
          <button class="btn btn-primary" id="add-modal-submit">Add</button>
        </div>
      </div>
    </div>
      `}function Kr(){return`
      <div class="modal" id="add-series-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>Create New Series</h2>
          <button class="modal-close" id="add-series-modal-close">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="series-title">Series Title</label>
            <input type="text" id="series-title" placeholder="e.g., Marvel Cinematic Universe" required>
          </div>
          <div class="form-group">
            <label for="series-alias">Alias (Optional)</label>
            <input type="text" id="series-alias" placeholder="e.g., MCU">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" id="add-series-modal-cancel">Cancel</button>
          <button class="btn btn-primary" id="add-series-modal-submit">Create</button>
        </div>
      </div>
    </div>
      `}function Cs(){A.activeCategory=null,A.artistFilter=null,A.searchQuery="",A.searchAuthor=null,A.searchAuthorSource=null,A.filters={...Wt},localStorage.removeItem("library_active_category"),localStorage.removeItem("library_artist_filter"),localStorage.removeItem("library_search"),localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source"),localStorage.removeItem("library_filters"),Ee()}function Yr(){const e=document.getElementById("library-filter-btn"),t=document.getElementById("library-filter-menu");!e||!t||(e.addEventListener("click",s=>{s.stopPropagation();const a=t.classList.toggle("hidden")===!1;e.setAttribute("aria-expanded",String(a))}),t.addEventListener("click",s=>{s.stopPropagation();const a=s.target.closest(".filter-chip");if(a){A.filters[a.dataset.group]=a.dataset.value,Nr(),ha();return}s.target.closest("#library-filter-reset")&&(A.filters={...Wt},localStorage.removeItem("library_filters"),ha())}),Ke&&document.removeEventListener("click",Ke),Ke=s=>{!t.classList.contains("hidden")&&!s.target.closest("#library-filter")&&(t.classList.add("hidden"),e.setAttribute("aria-expanded","false"))},document.addEventListener("click",Ke))}async function xs(e){const t=e.target.closest(".manga-card");if(t){if(t.classList.contains("gallery-card")){const n=t.dataset.gallery;H.go(`/read/gallery/${encodeURIComponent(n)}`);return}const s=t.dataset.id,a=t.dataset.seriesId;if(a){H.go(`/series/${a}`);return}if(s){if(A.activeCategory==="Favorites"){const n=A.bookmarks.find(r=>r.id===s);if(n){let r=n.last_read_chapter;if(!r&&n.chapters&&n.chapters.length>0&&(r=[...n.chapters].sort((c,l)=>c.number-l.number)[0].number),r){H.go(`/read/${s}/${r}`);return}else h("No chapters available to read","warning")}}H.go(`/manga/${s}`)}}}function Wa(){var F,V,ee,z,ae;const e=document.getElementById("app");e.removeEventListener("click",xs),e.addEventListener("click",xs),window._libraryViewModeListenerSet||(window._libraryViewModeListenerSet=!0,window.addEventListener("viewModeChange",O=>{A.viewMode=O.detail.mode;const S=document.getElementById("app");S.innerHTML=Yt(),Wa(),Ue()}));const t=document.getElementById("category-fab-btn"),s=document.getElementById("category-fab-menu");t&&s&&(t.addEventListener("click",()=>{s.classList.toggle("hidden")}),s.addEventListener("click",O=>{const S=O.target.closest(".category-menu-item");if(S){const M=S.dataset.category||null;Jr(M),s.classList.add("hidden")}})),(F=document.getElementById("manage-categories-btn"))==null||F.addEventListener("click",O=>{O.stopPropagation();const S=document.getElementById("manage-categories-modal");S&&S.classList.add("open")}),(V=document.getElementById("close-manage-categories-btn"))==null||V.addEventListener("click",()=>{var O;(O=document.getElementById("manage-categories-modal"))==null||O.classList.remove("open")}),(ee=document.querySelector("#manage-categories-modal .modal-overlay"))==null||ee.addEventListener("click",()=>{var O;(O=document.getElementById("manage-categories-modal"))==null||O.classList.remove("open")}),(z=document.querySelector("#manage-categories-modal .modal-close"))==null||z.addEventListener("click",()=>{var O;(O=document.getElementById("manage-categories-modal"))==null||O.classList.remove("open")}),(ae=document.getElementById("add-category-btn"))==null||ae.addEventListener("click",async()=>{var M;const O=document.getElementById("new-category-input"),S=(M=O==null?void 0:O.value)==null?void 0:M.trim();if(S)try{await v.post("/categories",{name:S}),O.value="",h("Category added","success"),await nt(!0),Ee()}catch(D){h("Failed: "+D.message,"error")}}),document.querySelectorAll(".nsfw-toggle").forEach(O=>{O.addEventListener("change",async S=>{const M=O.dataset.category;try{await v.put(`/categories/${encodeURIComponent(M)}/nsfw`,{isNsfw:O.checked}),h(`${M} ${O.checked?"marked as 18+":"unmarked"}`,"success"),await nt(!0),Ee()}catch(D){h("Failed: "+D.message,"error"),O.checked=!O.checked}})}),document.querySelectorAll(".delete-category-btn").forEach(O=>{O.addEventListener("click",async()=>{const S=O.dataset.category;if(await re(`Delete category "${S}"?`,{danger:!0}))try{await v.delete(`/categories/${encodeURIComponent(S)}`),h("Category deleted","success"),A.activeCategory===S&&(A.activeCategory=null,localStorage.removeItem("library_active_category")),await nt(!0),Ee()}catch(M){h("Failed: "+M.message,"error")}})});const a=document.getElementById("artist-filter-badge");a&&a.addEventListener("click",()=>{A.artistFilter=null,localStorage.removeItem("library_artist_filter"),Ee()});const n=document.getElementById("library-search");n&&(n.addEventListener("input",O=>{var M;A.searchQuery=O.target.value,localStorage.setItem("library_search",O.target.value),A.searchAuthor=null,A.searchAuthorSource=null,localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source");const S=document.getElementById("library-grid");if(S){const D=os();S.innerHTML=D.map(is).join("")||ls();const N=document.getElementById("search-clear");!N&&A.searchQuery?(n.parentElement.insertAdjacentHTML("beforeend",'<button class="search-clear" id="search-clear">×</button>'),(M=document.getElementById("search-clear"))==null||M.addEventListener("click",()=>{A.searchQuery="",A.searchAuthor=null,A.searchAuthorSource=null,localStorage.removeItem("library_search"),localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source"),n.value="",Ee()})):N&&!A.searchQuery&&N.remove()}}),A.searchQuery&&n.focus());const r=document.getElementById("search-clear");r&&r.addEventListener("click",()=>{A.searchQuery="",A.searchAuthor=null,A.searchAuthorSource=null,localStorage.removeItem("library_search"),localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source"),Ee()});const i=document.getElementById("search-sources-card");i&&i.addEventListener("click",()=>{const O=A.searchAuthor||A.searchQuery,S=A.searchAuthorSource||"nhentai.net";O&&(window.location.hash=`#/scrapers?browse=${encodeURIComponent(S)}&q=${encodeURIComponent(O)}`)});const c=document.getElementById("library-sort");c&&c.addEventListener("change",O=>{A.sortBy=O.target.value,localStorage.setItem("library_sort",A.sortBy),Ee()}),Yr(),window.removeEventListener("clearFilters",Cs),window.addEventListener("clearFilters",Cs);const l=document.getElementById("add-manga-btn"),d=document.getElementById("mobile-add-btn"),p=document.getElementById("add-modal"),u=document.getElementById("add-modal-close"),m=document.getElementById("add-modal-cancel"),b=document.getElementById("add-modal-submit"),g=document.getElementById("mobile-menu"),y=()=>{g&&g.classList.add("hidden"),p&&p.classList.add("open")};l&&l.addEventListener("click",y),d&&d.addEventListener("click",y),u&&u.addEventListener("click",()=>p.classList.remove("open")),m&&m.addEventListener("click",()=>p.classList.remove("open")),b&&b.addEventListener("click",async()=>{const O=document.getElementById("manga-url"),S=O.value.trim();if(!S){h("Please enter a URL","error");return}try{b.disabled=!0,b.textContent="Adding...",await v.addBookmark(S),h("Manga added successfully!","success"),p.classList.remove("open"),O.value="",await nt(),Ee()}catch(M){h("Failed to add manga: "+M.message,"error")}finally{b.disabled=!1,b.textContent="Add"}});const C=document.getElementById("add-series-btn"),$=document.getElementById("mobile-add-series-btn"),x=document.getElementById("add-series-modal"),I=document.getElementById("add-series-modal-close"),P=document.getElementById("add-series-modal-cancel"),w=document.getElementById("add-series-modal-submit"),q=document.getElementById("mobile-menu");if((C||$)&&x){const O=()=>{q&&q.classList.add("hidden"),x.classList.add("open")};C&&C.addEventListener("click",O),$&&$.addEventListener("click",O)}I&&I.addEventListener("click",()=>x.classList.remove("open")),P&&P.addEventListener("click",()=>x.classList.remove("open")),w&&w.addEventListener("click",async()=>{const O=document.getElementById("series-title"),S=document.getElementById("series-alias"),M=O.value.trim(),D=S.value.trim();if(!M){h("Please enter a title","error");return}try{w.disabled=!0,w.textContent="Creating...",await v.createSeries(M,D),h("Series created successfully!","success"),x.classList.remove("open"),O.value="",S.value="",await nt(!0),Ee()}catch(N){h("Failed to create series: "+N.message,"error")}finally{w.disabled=!1,w.textContent="Create"}});const E=x==null?void 0:x.querySelector(".modal-overlay");E&&E.addEventListener("click",()=>x.classList.remove("open"));const k=document.getElementById("empty-add-btn");k&&p&&k.addEventListener("click",()=>p.classList.add("open"));const T=document.getElementById("empty-add-series-btn");T&&x&&T.addEventListener("click",()=>x.classList.add("open"));const B=p==null?void 0:p.querySelector(".modal-overlay");B&&B.addEventListener("click",()=>p.classList.remove("open")),Ue()}function Jr(e){A.activeCategory=e,e?localStorage.setItem("library_active_category",e):localStorage.removeItem("library_active_category"),Ee()}async function nt(e=!1){try{if(Z.isDemo){const[r,i]=await Promise.all([$e.loadBookmarks(e),$e.loadSeries(e)]);A.bookmarks=r,A.categories=[],A.series=i,A.favorites={favorites:{},listOrder:[]},A.loading=!1;return}const[t,s,a,n]=await Promise.all([$e.loadBookmarks(e),$e.loadCategories(e),$e.loadSeries(e),$e.loadFavorites(e)]);A.bookmarks=t,A.categories=s,A.series=a,A.favorites=n,A.loading=!1}catch{h("Failed to load library","error"),A.loading=!1}}async function Ee(){var t;const e=document.getElementById("app");if(Z.isDemo)A.activeCategory=null,A.artistFilter=null,A.searchQuery="",A.searchAuthor=null,A.searchAuthorSource=null;else{const s=localStorage.getItem("library_active_category");A.activeCategory!==s&&(A.activeCategory=s);const a=localStorage.getItem("library_artist_filter")||null;A.artistFilter!==a&&(A.artistFilter=a);const n=localStorage.getItem("library_search")||"";A.searchQuery!==n&&(A.searchQuery=n),A.searchAuthor=localStorage.getItem("library_search_author")||null,A.searchAuthorSource=localStorage.getItem("library_search_author_source")||null}A.loading&&(e.innerHTML=Yt()),A.bookmarks.length===0&&A.loading&&await nt(),e.innerHTML=Yt(),Wa(),sessionStorage.getItem("open_add_modal")&&(sessionStorage.removeItem("open_add_modal"),(t=document.getElementById("add-modal"))==null||t.classList.add("open")),Gt.forEach(s=>s()),Gt=[$e.subscribe("bookmarks",s=>{A.bookmarks=s;const a=document.getElementById("library-grid");if(a){const n=os();a.innerHTML=n.map(is).join("")||ls()}})]}function Xr(){const e=document.getElementById("app");e&&e.removeEventListener("click",xs),window.removeEventListener("clearFilters",Cs),Ke&&(document.removeEventListener("click",Ke),Ke=null),Gt.forEach(t=>t()),Gt=[]}const Zr={mount:Ee,unmount:Xr,render:Yt},eo="manga-offline",to=1,Ze="images",he="chapters";let qt=null;function At(){return new Promise((e,t)=>{if(qt)return e(qt);const s=indexedDB.open(eo,to);s.onupgradeneeded=a=>{const n=a.target.result;n.objectStoreNames.contains(Ze)||n.createObjectStore(Ze),n.objectStoreNames.contains(he)||n.createObjectStore(he)},s.onsuccess=()=>{qt=s.result,e(qt)},s.onerror=()=>t(s.error)})}function et(e,t){return At().then(s=>new Promise((a,n)=>{const c=s.transaction(e,"readonly").objectStore(e).get(t);c.onsuccess=()=>a(c.result),c.onerror=()=>n(c.error)}))}function Ls(e,t,s){return At().then(a=>new Promise((n,r)=>{const l=a.transaction(e,"readwrite").objectStore(e).put(s,t);l.onsuccess=()=>n(),l.onerror=()=>r(l.error)}))}function Is(e,t){return At().then(s=>new Promise((a,n)=>{const c=s.transaction(e,"readwrite").objectStore(e).delete(t);c.onsuccess=()=>a(),c.onerror=()=>n(c.error)}))}function Gs(e){return At().then(t=>new Promise((s,a)=>{const i=t.transaction(e,"readonly").objectStore(e).getAllKeys();i.onsuccess=()=>s(i.result),i.onerror=()=>a(i.error)}))}function ct(e,t){return`${e}:${t}`}function Ks(e,t,s){return`${e}:${t}:${s}`}function so(e){const t=e.split(":");return{mangaId:t[0],chapterNum:parseFloat(t[1])}}async function Ys(e,t,s=null){const a=await v.get(`/bookmarks/${e}/chapters/${t}/reader-images`);if(!a||!a.images||a.images.length===0)throw new Error("No images found for this chapter");const n=a.images,r=n.length;let i=0;const c=v.getToken();for(let d=0;d<n.length;d++){const p=typeof n[d]=="string"?n[d]:n[d].url,u=p.startsWith("http")?p:`${window.location.origin}${p}`;try{const m=await fetch(u,{headers:c?{Authorization:`Bearer ${c}`}:{}});if(!m.ok)throw new Error(`HTTP ${m.status}`);const b=await m.blob();await Ls(Ze,Ks(e,t,p),b),i++,s&&s(i,r)}catch(m){console.error(`[Offline] Failed to cache image ${d+1}/${r}:`,m)}}const l={mangaId:e,chapterNum:t,imageUrls:n.map(d=>typeof d=="string"?d:d.url),savedAt:Date.now(),imageCount:i};return await Ls(he,ct(e,t),l),{success:!0,imageCount:i}}async function ao(e,t){const s=await et(he,ct(e,t));if(!s)return null;const a=[];for(const n of s.imageUrls){const r=await et(Ze,Ks(e,t,n));if(r)a.push(URL.createObjectURL(r));else return a.forEach(i=>URL.revokeObjectURL(i)),null}return a}async function Ga(e,t){const s=await et(he,ct(e,t));if(s&&s.imageUrls)for(const a of s.imageUrls)await Is(Ze,Ks(e,t,a));await Is(he,ct(e,t))}async function no(e,t){if(!await et(he,ct(e,t)))return!1;await Ga(e,t);try{return await Ys(e,t),!0}catch(a){return console.warn("[Offline] Could not re-save chapter after edit:",a),!1}}async function ro(e,t){return!!await et(he,ct(e,t))}async function oo(){const e=await Gs(he),t=[];for(const s of e){if(s.startsWith("auto-offline-"))continue;const a=await et(he,s);a&&t.push(a)}return t}async function Ka(e){const t=await Gs(he),s=[];for(const a of t)if(!a.startsWith("auto-offline-")&&a.startsWith(`${e}:`)){const{chapterNum:n}=so(a);s.push(n)}return s}async function io(){if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();return{used:e.usage||0,quota:e.quota||0,usedMB:((e.usage||0)/(1024*1024)).toFixed(1),quotaMB:((e.quota||0)/(1024*1024)).toFixed(0)}}return{used:0,quota:0,usedMB:"0",quotaMB:"Unknown"}}async function lo(){const e=await At();await new Promise((t,s)=>{const r=e.transaction(Ze,"readwrite").objectStore(Ze).clear();r.onsuccess=t,r.onerror=s}),await new Promise((t,s)=>{const r=e.transaction(he,"readwrite").objectStore(he).clear();r.onsuccess=t,r.onerror=s})}async function co(e,t){t?await Ls(he,`auto-offline-${e}`,{enabled:!0,mangaId:e}):await Is(he,`auto-offline-${e}`)}async function uo(e){const t=await et(he,`auto-offline-${e}`);return!!(t!=null&&t.enabled)}async function po(){return(await Gs(he)).filter(t=>t.startsWith("auto-offline-")).map(t=>t.replace("auto-offline-",""))}"serviceWorker"in navigator&&navigator.serviceWorker.addEventListener("message",async e=>{var t;if(((t=e.data)==null?void 0:t.type)==="sync-offline"){const s=e.data.mangaId;console.log(`[Offline] Auto-sync triggered for manga ${s}`);try{await Ya(s)}catch(a){console.error("[Offline] Auto-sync failed:",a)}}});async function Ya(e){try{const t=await v.getBookmark(e);if(!t)return;const s=t.downloadedChapters||[],a=await Ka(e),n=s.filter(r=>!a.includes(r));console.log(`[Offline] ${n.length} new chapters to sync for ${t.alias||t.title}`);for(const r of n)await Ys(e,r),console.log(`[Offline] Auto-synced chapter ${r}`)}catch(t){console.error("[Offline] Sync error:",t)}}const ho={saveChapterOffline:Ys,getOfflineChapter:ao,deleteOfflineChapter:Ga,refreshOfflineChapter:no,isChapterOffline:ro,getOfflineChapters:oo,getOfflineChaptersForManga:Ka,getStorageUsage:io,clearAllOfflineData:lo,setAutoOffline:co,isAutoOffline:uo,getAutoOfflineManga:po,syncNewChaptersForManga:Ya},mo=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let o={manga:null,chapter:null,versionUrl:null,images:[],trophyPages:{},mode:"manga",direction:"rtl",firstPageSingle:!0,lastPageSingle:!1,singlePageMode:!0,currentPage:0,zoom:100,loading:!0,showControls:!0,isGalleryMode:!1,isCollectionMode:!1,favoriteLists:[],allFavorites:null,navigationDirection:null,nextChapterImage:null,nextChapterNum:null,_preloadCache:null,isStreamingMode:!1,_streamAbortController:null,isVolumeMode:!1,volume:null};function Js(e,t=o.manga){if(!e||!t)return"";const s=(t.chapters||[]).find(n=>n.url===e),a=[];return s&&(s.releaseGroup?a.push(s.releaseGroup):s.title&&s.title!==`Chapter ${s.number}`&&a.push(s.title)),e.startsWith("local://")&&a.push("Local"),a.join(" · ")}function Xs(e){var s,a;const t=(a=(s=o.manga)==null?void 0:s.downloadedVersions)==null?void 0:a[e];return Array.isArray(t)?t:t?[t]:[]}function go(){var t;const e=Xs((t=o.chapter)==null?void 0:t.number);return e.length<2||!o.versionUrl?"":Js(o.versionUrl)||`Version ${e.indexOf(o.versionUrl)+1}`}function Ja(){if(!o.manga||!o.chapter||!o.allFavorites||!o.allFavorites.favorites)return!1;if(o.isCollectionMode)return!0;let t=[As()];if(o.mode==="manga"&&!o.singlePageMode){const n=ue()[o.currentPage];n&&Array.isArray(n)?t=n:n&&n.pages&&(t=n.pages)}const s=t.map(a=>{const n=It(o.images[a]);return n?{filename:n}:null}).filter(Boolean);for(const a in o.allFavorites.favorites){const n=o.allFavorites.favorites[a];if(Array.isArray(n)){for(const r of n)if(r.mangaId===o.manga.id&&r.chapterNum===o.chapter.number&&r.imagePaths)for(const i of r.imagePaths){const c=typeof i=="string"?i:(i==null?void 0:i.filename)||(i==null?void 0:i.path);for(const l of s)if(l&&l.filename===c)return!0}}}return!1}function Ts(){const e=document.getElementById("favorites-btn");e&&(Ja()?e.classList.add("active"):e.classList.remove("active"))}function Je(){var u,m;if(o.loading)return`
      <div class="reader-loading">
        <div class="loading-spinner"></div>
        <p>Loading chapter...</p>
      </div>
    `;if(!o.manga||!o.images.length&&!o.isStreamingMode)return`
      <div class="reader-error">
        <h2>Failed to load chapter</h2>
        <button class="btn btn-primary" id="reader-back-btn">← Back</button>
      </div>
    `;const e=o.manga.alias||o.manga.title,t=(u=o.chapter)==null?void 0:u.number,s=o.isCollectionMode||o.isStreamingMode?"":go(),a=!o.isCollectionMode&&!o.isStreamingMode&&Xs(t).length>1,r=ue().length,i=o.images.length;let c,l;o.mode==="webtoon"?(c=i-1,l=`${i} pages`):o.singlePageMode?(c=i-1,l=`${o.currentPage+1} / ${i}`):(c=r-1,l=`${o.currentPage+1} / ${r}`);const d=Ja(),p=tn();return`
    <div class="reader ${o.mode}-mode ${o.showControls?"":"controls-hidden"}">
      <!-- Unified Top Bar -->
      <div class="reader-bar">
        <button class="reader-bar-btn close-btn" id="reader-close-btn" title="Back">×</button>
        <div class="reader-title">
          <span class="manga-name">${e}</span>
          ${o.isStreamingMode?"":o.isVolumeMode?`<span class="chapter-name" title="Volume release">${mo(((m=o.volume)==null?void 0:m.name)||"Volume")}</span>`:`<span class="chapter-name">Ch. ${t}${s?` · <span class="version-label" title="Version being read">${s}</span>`:""}</span>`}
        </div>
        ${o.isCollectionMode?"":`
        <div class="reader-bar-tools" id="reader-toolbar">
          ${o.isStreamingMode?`
          <button class="reader-bar-btn" id="stream-add-lib-btn" title="Add to Library">${f("download",{title:"Add to Library"})}</button>
          <span class="reader-bar-divider"></span>
          `:`
          ${o.isVolumeMode?"":`<button class="reader-bar-btn ${d?"active":""}" id="favorites-btn" title="Add to favorites">${f("star",{title:"Add to favorites"})}</button>`}

          <button class="reader-bar-btn" id="rotate-btn" title="Rotate 90° CW">${f("rotate-cw",{title:"Rotate 90 degrees clockwise"})}</button>
          ${o.mode==="manga"&&!o.singlePageMode?`
            <button class="reader-bar-btn" id="swap-btn" title="Swap pages in spread">${f("arrow-left-right",{title:"Swap pages in spread"})}</button>
          `:""}
          ${o.singlePageMode||o.mode==="webtoon"?`
            <button class="reader-bar-btn" id="split-btn" title="Split wide image into halves">${f("scissors",{title:"Split wide image into halves"})}</button>
          `:""}
          <span class="reader-bar-divider"></span>
          `}
          ${o.mode==="manga"?`
            <button class="reader-bar-btn ${o.singlePageMode?"active":""}" id="single-page-btn" title="${o.singlePageMode?"Switch to double page":"Switch to single page"}">
              ${o.singlePageMode?f("rectangle-vertical"):f("columns-2")}
            </button>
            ${o.isStreamingMode?"":`
            <button class="reader-bar-btn ${p?"active":""}" id="trophy-btn" title="${p?"Unmark trophy":"Mark as trophy"}">${f("trophy")}</button>
            `}
          `:""}
          ${a?`<button class="reader-bar-btn" id="version-btn" title="Switch version / keep only one">${f("list",{title:"Versions"})}</button>`:""}
          <button class="reader-bar-btn" id="fullscreen-btn" title="Toggle fullscreen">${f("maximize",{title:"Toggle fullscreen"})}</button>
          <button class="reader-bar-btn" id="reader-settings-btn" title="Settings">${f("settings",{title:"Settings"})}</button>
        </div>
        `}
      </div>
      
      <!-- Content -->
      <div class="reader-content" id="reader-content" style="${o.mode==="webtoon"?`zoom: ${o.zoom}%`:""}">
        ${o.isCollectionMode?Xa():o.mode==="webtoon"?Za():en()}
      </div>
      
      <!-- Footer -->
      <div class="reader-footer">
        ${o.isStreamingMode?"":`
        <button class="btn btn-secondary" id="prev-chapter-btn">← Prev</button>
        `}
        <div class="page-slider-container">
          ${o.mode!=="webtoon"?`
          <input type="range" class="page-slider" id="page-slider"
            min="0" max="${c}" value="${o.currentPage}"
          >
          `:""}
          <span class="page-indicator" id="page-indicator">${l}</span>
        </div>
        ${o.isStreamingMode?"":`
        <button class="btn btn-secondary" id="next-chapter-btn">Next →</button>
        `}
      </div>
      
      <!-- Settings panel -->
      <div class="reader-settings hidden" id="reader-settings">
        <div class="settings-panel">
          <h3>Reader Settings</h3>
          <div class="setting-row">
            <label>Mode</label>
            <div class="btn-group">
              <button class="btn ${o.mode==="webtoon"?"btn-primary":"btn-secondary"}" data-mode="webtoon">Webtoon</button>
              <button class="btn ${o.mode==="manga"?"btn-primary":"btn-secondary"}" data-mode="manga">Manga</button>
            </div>
          </div>
          ${o.mode==="webtoon"?`
          <div class="setting-row">
            <label>Zoom: ${o.zoom}%</label>
            <input type="range" min="50" max="200" value="${o.zoom}" id="zoom-slider">
          </div>
          `:`
          <div class="setting-row">
            <label>Direction</label>
            <div class="btn-group">
              <button class="btn ${o.direction==="rtl"?"btn-primary":"btn-secondary"}" data-direction="rtl">RTL ←</button>
              <button class="btn ${o.direction==="ltr"?"btn-primary":"btn-secondary"}" data-direction="ltr">→ LTR</button>
            </div>
          </div>
          <div class="settings-divider"></div>
          <div class="setting-row">
            <label class="checkbox-label">
                <input type="checkbox" id="first-page-single" ${o.firstPageSingle?"checked":""}> First Page Single
            </label>
            <span class="setting-hint">Show cover page alone</span>
          </div>
          <div class="setting-row">
            <label class="checkbox-label">
                <input type="checkbox" id="last-page-single" ${o.lastPageSingle?"checked":""}> 
                Link to Next Chapter
            </label>
            <span class="setting-hint">Pair last page with next chapter's first page</span>
          </div>
          `}
          <button class="btn btn-secondary settings-close-btn" id="close-settings-btn">Close</button>
        </div>
      </div>
    </div>
  `}function Xa(){const e=o.mode==="manga";if(e&&!o.singlePageMode){const t=o.images[o.currentPage];if(!t)return"";const s=t.urls||[t.url],a=t.displayMode||"single";return t.displaySide,a==="double"&&s.length>=2?`
            <div class="manga-spread collection-spread ${o.direction} double-page">
              <div class="manga-page"><img src="${s[0]}" alt="Page A"></div>
              <div class="manga-page"><img src="${s[1]}" alt="Page B"></div>
            </div>
            `:`
            <div class="manga-spread collection-spread single ${o.direction}">
              <div class="manga-page"><img src="${s[0]}" alt="Page"></div>
            </div>
            `}return`
    <div class="${e?"manga-spread single "+o.direction:"gallery-pages"}">
      ${(e?[o.images[o.currentPage]]:o.images).map((t,s)=>{if(!t)return"";const a=t.displayMode||"single",n=t.displaySide||"left",r=t.urls||[t.url];return a==="double"&&r.length>=2?`
            <div class="gallery-page double-page side-${n} ${e?"manga-page":""}" data-page="${s}">
              <img src="${r[0]}" alt="Page ${s+1}A" loading="lazy">
              <img src="${r[1]}" alt="Page ${s+1}B" loading="lazy">
            </div>
          `:`
            <div class="gallery-page single-page ${e?"manga-page":""}" data-page="${s}">
              <img src="${r[0]}" alt="Page ${s+1}" loading="lazy">
            </div>
          `}).join("")}
    </div>
  `}function Za(){return`
    <div class="webtoon-pages">
      ${o.images.map((e,t)=>{const s=typeof e=="string"?e:e.url,a=o.trophyPages[t];return`
        <div class="webtoon-page ${a?"trophy-page":""}" data-page="${t}">
          ${a?`<div class="trophy-indicator">${f("trophy")}</div>`:""}
          <img src="${s}" alt="Page ${t+1}" loading="lazy">
        </div>
      `}).join("")}
    </div>
  `}function en(){if(o.singlePageMode)return fo();const t=ue()[o.currentPage];if(!t)return"";if(t.type==="link"){const s=t.pages[0],a=o.images[s],n=typeof a=="string"?a:a.url,r=o.trophyPages[s];return`
        <div class="manga-spread ${o.direction}">
          <div class="manga-page ${r?"trophy-page":""}">
            ${r?`<div class="trophy-indicator">${f("trophy")}</div>`:""}
            <img src="${n}" alt="Page ${s+1}">
          </div>
          <div class="manga-page link-page" id="link-page">
            <div class="link-overlay">Ch. ${t.nextChapter} →</div>
            <img src="${t.nextImage}" alt="Next chapter preview">
          </div>
        </div>
      `}return`
    <div class="manga-spread ${o.direction}">
      ${t.map(s=>{const a=o.images[s],n=typeof a=="string"?a:a.url,r=o.trophyPages[s];return`
        <div class="manga-page ${r?"trophy-page":""}">
          ${r?`<div class="trophy-indicator">${f("trophy")}</div>`:""}
          <img src="${n}" alt="Page ${s+1}">
        </div>
      `}).join("")}
    </div>
  `}function fo(){const e=o.currentPage,t=o.trophyPages[e];if(t&&!t.isSingle&&t.pages&&t.pages.length===2){const[r,i]=t.pages,c=o.images[r],l=o.images[i],d=typeof c=="string"?c:c==null?void 0:c.url,p=typeof l=="string"?l:l==null?void 0:l.url;if(d&&p)return`
            <div class="manga-spread ${o.direction}">
              <div class="manga-page trophy-page"><div class="trophy-indicator">${f("trophy")}</div><img src="${d}" alt="Page ${r+1}"></div>
              <div class="manga-page trophy-page"><div class="trophy-indicator">${f("trophy")}</div><img src="${p}" alt="Page ${i+1}"></div>
            </div>
            `}const s=o.images[e];if(!s)return"";const a=typeof s=="string"?s:s.url,n=o.trophyPages[e];return`
    <div class="manga-spread single ${o.direction}">
      <div class="manga-page ${n?"trophy-page":""}">
        ${n?`<div class="trophy-indicator">${f("trophy")}</div>`:""}
        <img src="${a}" alt="Page ${e+1}">
      </div>
    </div>
  `}function ue(){const e=[],t=o.images.length;let s=0;if(o.isCollectionMode){for(let n=0;n<t;n++)e.push([n]);return e}let a=!o.firstPageSingle;for(;s<t;){const n=o.trophyPages[s];if(n){if(!n.isSingle&&n.pages&&n.pages.length===2){const[r,i]=n.pages;e.push([r,i]),s=Math.max(r,i)+1}else e.push([s]),s++;continue}if(!a){a=!0,e.push([s]),s++;continue}if(o.lastPageSingle&&s===t-1){o.nextChapterImage?e.push({type:"link",pages:[s],nextImage:o.nextChapterImage,nextChapter:o.nextChapterNum}):e.push([s]),s++;break}s+1<t?o.trophyPages[s+1]?(e.push([s]),s++):o.lastPageSingle&&s+1===t-1?(e.push([s]),o.nextChapterImage?e.push({type:"link",pages:[s+1],nextImage:o.nextChapterImage,nextChapter:o.nextChapterNum}):e.push([s+1]),s+=2):(e.push([s,s+1]),s+=2):(e.push([s]),s++)}return e}function tn(){if(o.singlePageMode)return!!o.trophyPages[o.currentPage];const t=ue()[o.currentPage];return t?(Array.isArray(t)?t:t.pages||[]).some(a=>!!o.trophyPages[a]):!1}function Zs(){if(o.singlePageMode)return[o.currentPage];const t=ue()[o.currentPage];return t?Array.isArray(t)?t:t.pages||[]:[]}async function vo(){if(!o.manga||!o.chapter||o.isCollectionMode)return;const e=Zs();if(e.length===0)return;if(e.some(s=>!!o.trophyPages[s])){const s=[...e];if(o.singlePageMode){const a=o.trophyPages[o.currentPage];a&&!a.isSingle&&a.pages&&a.pages.length>1&&(s.length=0,s.push(...a.pages))}s.forEach(a=>delete o.trophyPages[a]),h(`Page${s.length>1?"s":""} unmarked as trophy`,"info")}else{let s=e,a=o.singlePageMode||e.length===1;if(!o.singlePageMode&&e.length===2){const r=await ln(e,"Mark as trophy");if(!r)return;s=r.pages,a=r.pages.length===1}s.forEach(r=>{o.trophyPages[r]={isSingle:a,pages:[...s]}});const n=a?"single":"double";h(`Page${s.length>1?"s":""} marked as trophy (${n})`,"success")}try{await v.saveTrophyPages(o.manga.id,o.chapter.number,o.trophyPages)}catch(s){console.error("Failed to save trophy pages:",s)}Oe(),sn()}function sn(){const e=document.getElementById("trophy-btn");if(e){const t=tn();e.classList.toggle("active",t),e.title=t?"Unmark trophy":"Mark as trophy"}}function an(){var a;if(!o.manga||!o.chapter||o.isCollectionMode||o.isStreamingMode||!o.images.length)return null;const e=o.images.length;let t=1,s=!1;if(o.mode==="manga"){const n=Zs();n.length>0&&(t=Math.min(...n)+1),s=n.includes(e-1)}else{const n=document.getElementById("reader-content");if(n){const r=[...n.querySelectorAll("img")],i=n.scrollTop;let c=0;r.forEach((p,u)=>{i>=c&&(t=u+1),c+=p.offsetHeight});const l=n.scrollHeight>n.clientHeight+10,d=r.length>0&&r.every(p=>p.complete&&p.naturalHeight>0);s=l?i+n.clientHeight>=n.scrollHeight-4:d}}return s&&(t=e),{mangaId:o.manga.id,chapterNumber:o.chapter.number,volumeId:o.isVolumeMode?(a=o.volume)==null?void 0:a.id:null,currentPage:t,totalPages:e}}async function tt(e=an()){var t,s;if(!(!e||Z.isDemo)){if(e.volumeId){try{if(await v.saveVolumeProgress(e.mangaId,e.volumeId,e.currentPage,e.totalPages),e.currentPage>=e.totalPages&&((t=o.manga)==null?void 0:t.id)===e.mangaId&&o.volume){const a=new Set(o.manga.readChapters||[]);for(const n of o.volume.chapters||[])a.add(n);o.manga.readChapters=[...a]}}catch(a){console.error("Failed to save volume progress:",a)}return}try{if(await v.updateReadingProgress(e.mangaId,e.chapterNumber,e.currentPage,e.totalPages),e.currentPage>=e.totalPages&&((s=o.manga)==null?void 0:s.id)===e.mangaId){const a=new Set(o.manga.readChapters||[]);a.add(e.chapterNumber),o.manga.readChapters=[...a]}}catch(a){console.error("Failed to save progress:",a)}}}let Ye=null;function nn(){Ye&&clearTimeout(Ye),Ye=setTimeout(()=>{Ye=null,tt()},1500)}function Jt(){var s,a,n,r,i,c,l,d,p,u,m,b,g,y,C,$,x,I,P,w,q;const e=document.getElementById("app");(s=document.getElementById("reader-close-btn"))==null||s.addEventListener("click",async()=>{o.isStreamingMode||(await tt(),await ze()),o.isStreamingMode?H.go("/scrapers"):o.manga&&o.manga.id!=="gallery"?H.go(`/manga/${o.manga.id}`):H.go("/")}),(a=document.getElementById("reader-back-btn"))==null||a.addEventListener("click",()=>{H.go(o.isStreamingMode?"/scrapers":"/")}),(n=document.getElementById("reader-settings-btn"))==null||n.addEventListener("click",()=>{var E;(E=document.getElementById("reader-settings"))==null||E.classList.toggle("hidden")}),(r=document.getElementById("close-settings-btn"))==null||r.addEventListener("click",()=>{var E;(E=document.getElementById("reader-settings"))==null||E.classList.add("hidden")}),(i=document.getElementById("single-page-btn"))==null||i.addEventListener("click",()=>{if(o.singlePageMode){const E=ue();let k=0;for(let T=0;T<E.length;T++)if(E[T].includes(o.currentPage)){k=T;break}o.singlePageMode=!1,o.currentPage=k}else{const k=ue()[o.currentPage];o.singlePageMode=!0,o.currentPage=k?k[0]:0}localStorage.setItem("reader_single_page",o.singlePageMode?"1":"0"),ot()}),(c=document.getElementById("trophy-btn"))==null||c.addEventListener("click",()=>{vo()}),e.querySelectorAll("[data-mode]").forEach(E=>{E.addEventListener("click",()=>{var B,F;const k=E.dataset.mode;let T=As();if(o.mode=k,localStorage.setItem("reader_mode",o.mode),k==="webtoon")o.currentPage=T;else if(o.singlePageMode)o.currentPage=T;else{const V=ue();let ee=0;for(let z=0;z<V.length;z++)if(V[z].includes(T)){ee=z;break}o.currentPage=ee}(B=o.manga)!=null&&B.id&&((F=o.chapter)!=null&&F.number)&&ze(),ot(),k==="webtoon"&&setTimeout(()=>{const V=document.getElementById("reader-content");if(V){const ee=V.querySelectorAll("img");ee[T]&&ee[T].scrollIntoView({behavior:"auto",block:"start"})}},100)})}),e.querySelectorAll("[data-direction]").forEach(E=>{E.addEventListener("click",async()=>{var k,T;o.direction=E.dataset.direction,localStorage.setItem("reader_direction",o.direction),(k=o.manga)!=null&&k.id&&((T=o.chapter)!=null&&T.number)&&await ze(),ot()})}),(l=document.getElementById("first-page-single"))==null||l.addEventListener("change",async E=>{o.firstPageSingle=E.target.checked,await ze(),Oe()}),(d=document.getElementById("last-page-single"))==null||d.addEventListener("change",async E=>{var k,T;o.lastPageSingle=E.target.checked,await ze(),o.lastPageSingle&&((k=o.manga)!=null&&k.id)&&((T=o.chapter)!=null&&T.number)?await rn():(o.nextChapterImage=null,o.nextChapterNum=null),Oe()}),(p=document.getElementById("zoom-slider"))==null||p.addEventListener("input",E=>{o.zoom=parseInt(E.target.value);const k=document.getElementById("reader-content");k&&(k.style.zoom=`${o.zoom}%`)});const t=document.getElementById("page-slider");if(t&&(t.addEventListener("input",E=>{const k=parseInt(E.target.value),T=document.getElementById("page-indicator");T&&(o.singlePageMode?T.textContent=`${k+1} / ${o.images.length}`:T.textContent=`${k+1} / ${ue().length}`)}),t.addEventListener("change",E=>{o.currentPage=parseInt(E.target.value),Oe()})),o.mode==="manga"){const E=document.getElementById("reader-content");E==null||E.addEventListener("click",k=>{var V;if(k.target.closest("button, a, .link-overlay"))return;const T=E.getBoundingClientRect(),F=(k.clientX-T.left)/T.width;F<.3?Bs():F>.7?Ot():(o.showControls=!o.showControls,(V=document.querySelector(".reader"))==null||V.classList.toggle("controls-hidden",!o.showControls))})}document.addEventListener("keydown",cn),(u=document.getElementById("prev-chapter-btn"))==null||u.addEventListener("click",()=>Xt(-1)),(m=document.getElementById("next-chapter-btn"))==null||m.addEventListener("click",()=>Xt(1)),o.mode==="webtoon"&&((b=document.getElementById("reader-content"))==null||b.addEventListener("click",()=>{var E;o.showControls=!o.showControls,(E=document.querySelector(".reader"))==null||E.classList.toggle("controls-hidden",!o.showControls)}),(g=document.getElementById("reader-content"))==null||g.addEventListener("scroll",nn,{passive:!0})),(y=document.getElementById("rotate-btn"))==null||y.addEventListener("click",async()=>{const E=vs();if(!(!E||!o.manga||!o.chapter))try{h("Rotating...","info");const k=await Pt().rotate(E);k.images&&(await ys(k.images),h("Page rotated","success"))}catch(k){h("Rotate failed: "+k.message,"error")}}),(C=document.getElementById("swap-btn"))==null||C.addEventListener("click",async()=>{const k=ue()[o.currentPage];if(!k||k.length!==2||!o.manga||!o.chapter){h("Select a spread with 2 pages to swap","info");return}const T=It(o.images[k[0]]),B=It(o.images[k[1]]);if(!(!T||!B))try{h("Swapping...","info");const F=await Pt().swap(T,B);F.images&&(await ys(F.images),h("Pages swapped","success"))}catch(F){h("Swap failed: "+F.message,"error")}}),($=document.getElementById("split-btn"))==null||$.addEventListener("click",async()=>{const E=vs();if(!E||!o.manga||!o.chapter||!await re("Split this page into halves? This is permanent.",{danger:!0}))return;const k=document.getElementById("split-btn");try{h("Preparing to split...","info"),k&&(k.disabled=!0),o.images=[],o.loading=!0,e.innerHTML=Je(),await new Promise(B=>setTimeout(B,2e3)),h("Splitting page...","info");const T=await Pt().split(E);k&&(k.disabled=!1),await je(o.manga.id,ma(),o.versionUrl),e.innerHTML=Je(),Jt(),Oe(),T.warning?h(T.warning,"warning"):h("Page split into halves","success")}catch(T){k&&(k.disabled=!1),h("Split failed: "+T.message,"error"),await je(o.manga.id,ma(),o.versionUrl),e.innerHTML=Je(),Jt()}}),(x=document.getElementById("delete-page-btn"))==null||x.addEventListener("click",async()=>{const E=vs();if(!(!E||!o.manga||!o.chapter)&&await re(`Delete page "${E}" permanently? This cannot be undone.`,{danger:!0}))try{h("Deleting...","info");const k=await Pt().remove(E);k.images&&(await ys(k.images),h("Page deleted","success"))}catch(k){h("Delete failed: "+k.message,"error")}}),(I=document.getElementById("favorites-btn"))==null||I.addEventListener("click",async()=>{try{const T=await v.getFavorites();o.allFavorites=T,o.favoriteLists=Object.keys(T.favorites||T||{})}catch(T){console.error("Failed to load favorites",T),h("Failed to load favorites","error");return}let k=[As()];if(o.mode==="manga"&&!o.singlePageMode){const B=ue()[o.currentPage];B&&Array.isArray(B)?k=B:B&&B.pages&&(k=B.pages)}if(k.length>1){const T=await ln(k,"Select Page for Favorites");if(!T)return;k=T.pages}ko(k)}),(P=document.getElementById("version-btn"))==null||P.addEventListener("click",()=>{wo()}),(w=document.getElementById("fullscreen-btn"))==null||w.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{h("Fullscreen not supported","info")})}),(q=document.getElementById("stream-add-lib-btn"))==null||q.addEventListener("click",async()=>{var T;const E=document.getElementById("stream-add-lib-btn");if(!((T=o.manga)!=null&&T._streamUrl)){h("No URL to add","error");return}const k=E.innerHTML;E.innerHTML=f("loader",{spin:!0}),E.disabled=!0;try{const B=await v.addBookmark(o.manga._streamUrl);if(!B.jobId)throw new Error("No job ID returned");h("Adding to library...","info");const F=setInterval(async()=>{var V;try{const z=(await v.getQueueHistory(20)).find(ae=>ae.id===B.jobId);z&&(z.status==="completed"?(clearInterval(F),(V=z.result)!=null&&V.bookmark&&(h("Added to library!","success"),E.innerHTML=f("check"),E.title="Added! Click to view",E.disabled=!1,E.onclick=()=>{H.go(`/manga/${z.result.bookmark.id}`)})):z.status==="failed"&&(clearInterval(F),h("Failed to add: "+(z.error||"Unknown error"),"error"),E.innerHTML=k,E.disabled=!1))}catch{}},1500)}catch(B){h("Failed to add: "+B.message,"error"),E.innerHTML=k,E.disabled=!1}}),document.body.classList.add("reader-active")}function Ms(e){return-(1e3+(Number(e==null?void 0:e.number)||0))}async function yo(e,t){const s=Ms(t.volume);try{let a=await v.getChapterSettings(e,s);!Zt(a)&&t.prev&&(a=await v.getChapterSettings(e,Ms(t.prev))),Zt(a)&&_s(a)}catch(a){console.warn("Failed to load volume settings",a)}try{o.trophyPages=await v.getTrophyPages(e,s)||{}}catch{o.trophyPages={}}}function Pt(){const e=o.manga.id;if(o.isVolumeMode){const s=o.volume.id;return{rotate:a=>v.rotateVolumePage(e,s,a,90),swap:(a,n)=>v.swapVolumePages(e,s,a,n),split:a=>v.splitVolumePage(e,s,a),remove:a=>v.deleteVolumePage(e,s,a)}}const t=o.chapter.number;return{rotate:s=>v.rotatePage(e,t,s,90,o.versionUrl),swap:(s,a)=>v.swapPages(e,t,s,a,o.versionUrl),split:s=>v.splitPage(e,t,s,o.versionUrl),remove:s=>v.deletePage(e,t,s,o.versionUrl)}}function ma(){return o.isVolumeMode?`volume:${o.volume.id}`:o.chapter.number}function It(e){var n;const t=typeof e=="string"?e:(e==null?void 0:e.url)||((n=e==null?void 0:e.urls)==null?void 0:n[0]);if(!t)return null;const a=t.split("?")[0].split("/");return decodeURIComponent(a[a.length-1])}function vs(){const e=Zs();return e.length===0?null:It(o.images[e[0]])}async function ys(e){var s,a;(s=o.manga)!=null&&s.id&&((a=o.chapter)!=null&&a.number)&&!o.isStreamingMode&&!o.isVolumeMode&&ho.refreshOfflineChapter(o.manga.id,o.chapter.number).then(n=>{n&&console.log("[Reader] Refreshed offline copy after page edit")}).catch(n=>console.warn("[Reader] Offline refresh failed:",n));const t=Date.now();if(o.images=e.map(n=>{const r=typeof n=="string"?n:n==null?void 0:n.url;if(!r)return n;const i=r+(r.includes("?")?"&":"?")+`_t=${t}`;return typeof n=="string"?i:{...n,url:i}}),o.mode==="manga")if(o.singlePageMode)o.currentPage=Math.min(o.currentPage,o.images.length-1);else{const n=ue();o.currentPage=Math.min(o.currentPage,n.length-1)}o.currentPage=Math.max(0,o.currentPage),Oe()}async function rn(){var e,t;if(!(!((e=o.manga)!=null&&e.id)||!((t=o.chapter)!=null&&t.number)||o.isVolumeMode))try{const s=await v.getNextChapterPreview(o.manga.id,o.chapter.number);o.nextChapterImage=s.firstImage||null,o.nextChapterNum=s.nextChapter||null}catch{o.nextChapterImage=null,o.nextChapterNum=null}}async function bo(){var r,i;if(!((r=o.manga)!=null&&r.id)||!((i=o.chapter)!=null&&i.number)||o.isCollectionMode||o.isVolumeMode)return;const t=[...o.manga.downloadedChapters||[]].sort((c,l)=>c-l),s=t.indexOf(o.chapter.number);if(s<0||s>=t.length-1)return;const a=t[s+1],n=o.manga.id;if(!(o._preloadCache&&o._preloadCache.chapterNum===a&&o._preloadCache.mangaId===n))try{const l=(o.manga.downloadedVersions||{})[a]||[],d=Array.isArray(l)?l[0]:l,p=d?`/bookmarks/${n}/chapters/${a}/reader-images?version=${encodeURIComponent(d)}`:`/bookmarks/${n}/chapters/${a}/reader-images`,m=(await v.get(p)).images||[];if(m.length===0)return;const b=m.map(g=>{const y=new Image,C=typeof g=="string"?g:g.url;return C&&(y.src=C),y});o._preloadCache={chapterNum:a,mangaId:n,images:m,imageObjects:b,versionUrl:d},console.log(`[Reader] Preloaded ${m.length} images for chapter ${a}`)}catch(c){console.warn("[Reader] Failed to preload next chapter:",c)}}function on(e,t,s=o.manga,a=[],n={}){return new Promise(r=>{const i=document.createElement("div");i.className="version-modal-overlay",i.innerHTML=`
            <div class="version-modal">
                <h3>Chapter ${t} has ${e.length} versions</h3>
                <p>${n.allowKeep?"Switch version, or keep one and delete the rest:":"Select which version to read:"}</p>
                <div class="version-list"></div>
                <button class="version-cancel">Cancel</button>
            </div>
        `;const c=i.querySelector(".version-list");e.forEach((l,d)=>{const p=document.createElement("button");p.className="version-item";const u=n.current&&n.current===l;u&&p.classList.add("current");const m=(Js(l,s)||`Version ${d+1}`)+(u?" (reading)":""),b=a.find($=>$.url===l),g=[];if(b!=null&&b.imageCount&&g.push(`${b.imageCount} pages`),b!=null&&b.folder&&g.push(b.folder),p.innerHTML=`<span class="version-item-title"></span>${g.length?'<span class="version-item-meta"></span>':""}`,p.querySelector(".version-item-title").textContent=m,g.length&&(p.querySelector(".version-item-meta").textContent=g.join(" · ")),p.title=l,p.addEventListener("click",()=>{i.remove(),r(l)}),!n.allowKeep){c.appendChild(p);return}const y=document.createElement("div");y.className="version-item-row",y.appendChild(p);const C=document.createElement("button");C.className="version-item-keep",C.textContent="Keep only",C.title="Delete every other downloaded version of this chapter",C.addEventListener("click",()=>{i.remove(),r({keep:l})}),y.appendChild(C),c.appendChild(y)}),i.querySelector(".version-cancel").addEventListener("click",()=>{i.remove(),r(null)}),i.addEventListener("click",l=>{l.target===i&&(i.remove(),r(null))}),document.body.appendChild(i)})}async function wo(){if(!o.manga||!o.chapter||o.isCollectionMode||o.isStreamingMode)return;const e=o.chapter.number,t=Xs(e);if(t.length<2)return;let s=[];try{s=(await v.getChapterVersions(o.manga.id,e)).versions||[]}catch{}const a=await on(t,e,o.manga,s,{current:o.versionUrl,allowKeep:!0});if(a){if(typeof a=="string"){a!==o.versionUrl&&(await tt(),H.go(`/read/${o.manga.id}/${e}?version=${encodeURIComponent(a)}`));return}a.keep&&await $o(e,a.keep,t)}}async function $o(e,t,s){var c;const a=s.filter(l=>l!==t),n=Js(t)||"this version";if(!await re(`Keep only "${n}" and delete the other ${a.length} downloaded version${a.length>1?"s":""} of chapter ${e}?`,{danger:!0}))return;const r=o.manga.id;let i=0;for(const l of a)try{await v.deleteChapterVersion(r,e,l)}catch(d){i++,h("Failed to delete a version: "+d.message,"error")}i===0&&h("Other versions deleted","success");try{const l=await v.getBookmark(r);((c=o.manga)==null?void 0:c.id)===r&&(o.manga=l)}catch{}t!==o.versionUrl?H.go(`/read/${r}/${e}?version=${encodeURIComponent(t)}`):ot()}function ko(e){if(!o.manga||!o.chapter)return;const t=e.map(l=>{const d=It(o.images[l]);return d?{filename:d}:null}).filter(Boolean),s=l=>{if(!o.allFavorites||!o.allFavorites.favorites)return-1;const d=o.allFavorites.favorites[l];if(!Array.isArray(d))return-1;for(let p=0;p<d.length;p++){const u=d[p];if(u.mangaId===o.manga.id&&u.chapterNum===o.chapter.number&&u.imagePaths)for(const m of u.imagePaths){const b=typeof m=="string"?m:(m==null?void 0:m.filename)||(m==null?void 0:m.path);for(const g of t)if(g&&g.filename===b)return p}}return-1},a=document.createElement("div");a.className="page-picker-overlay";let n="";o.favoriteLists.length===0?n='<div style="margin: 20px 0; color: #888;">No favorite lists available.</div>':(n='<div class="favorite-list-selection" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; max-height: 400px; overflow-y: auto;">',o.favoriteLists.forEach(l=>{const p=s(l)!==-1;n+=`
                <button class="page-picker-option list-option ${p?"active-list":""}" data-list="${l}" style="width: 100%; text-align: left; padding: 12px 15px; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 1.1em; font-weight: bold;">${l}</span>
                    <span style="font-size: 1.2em;">${f(p?"check":"plus")}</span>
                </button>
            `}),n+="</div>"),a.innerHTML=`
        <div class="page-picker-modal" style="width: 90%; max-width: 400px;">
            <h3>${f("star")} Favorites</h3>
            <p class="page-picker-subtitle" style="margin-bottom: 20px;">Manage favorite lists</p>
            ${n}
            <div style="display: flex; gap: 10px;">
                <button class="page-picker-cancel" style="flex: 1;">Close</button>
            </div>
        </div>
    `;const r=document.createElement("style");r.innerHTML=`
        .list-option.active-list {
            background: #2a3b2a;
            border-color: #4CAF50;
        }
        .list-option.active-list:hover {
            background: #384d38;
        }
    `,a.appendChild(r),a.querySelector(".page-picker-cancel").addEventListener("click",()=>{a.remove(),Ts()}),a.addEventListener("click",l=>{l.target===a&&(a.remove(),Ts())}),a.querySelectorAll(".list-option").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.list,p=s(d),u=p!==-1;l.style.opacity="0.5",l.style.pointerEvents="none";try{if(u){await v.removeFavoriteItem(d,p);const m=await v.getFavorites();o.allFavorites=m,l.classList.remove("active-list"),l.querySelector("span:last-child").innerHTML=f("plus")}else{const m=e.length>1?"double":"single",b={mangaId:o.manga.id,chapterNum:o.chapter.number,title:`${o.manga.alias||o.manga.title} Ch.${o.chapter.number} p${e[0]+1}`,imagePaths:t,displayMode:m,displaySide:o.direction==="rtl"?"right":"left"};await v.addFavoriteItem(d,b);const g=await v.getFavorites();o.allFavorites=g,l.classList.add("active-list"),l.querySelector("span:last-child").innerHTML=f("check")}}catch(m){console.error(m)}finally{l.style.opacity="1",l.style.pointerEvents="auto"}})}),document.body.appendChild(a)}function ln(e,t){return new Promise(s=>{const[a,n]=e,r=o.images[a],i=o.images[n],c=typeof r=="string"?r:r==null?void 0:r.url,l=typeof i=="string"?i:i==null?void 0:i.url,d=o.direction==="rtl",p=d?n:a,u=d?a:n,m=d?l:c,b=d?c:l,g=document.createElement("div");g.className="page-picker-overlay",g.innerHTML=`
            <div class="page-picker-modal">
                <h3>${t}</h3>
                <p class="page-picker-subtitle">Which page do you want?</p>
                <div class="page-picker-previews">
                    <button class="page-picker-option" data-choice="left" title="Page ${p+1}">
                        <img src="${m}" alt="Page ${p+1}">
                        <span class="page-picker-label">Page ${p+1}</span>
                    </button>
                    <button class="page-picker-option" data-choice="right" title="Page ${u+1}">
                        <img src="${b}" alt="Page ${u+1}">
                        <span class="page-picker-label">Page ${u+1}</span>
                    </button>
                </div>
                <button class="page-picker-option spread-option" data-choice="both">
                    ${f("columns-2")} Full Spread (both pages)
                </button>
                <button class="page-picker-cancel">Cancel</button>
            </div>
        `;const y=C=>{g.remove(),s(C)};g.querySelectorAll(".page-picker-option").forEach(C=>{C.addEventListener("click",()=>{const $=C.dataset.choice;$==="left"?y({pages:[p]}):$==="right"?y({pages:[u]}):$==="both"&&y({pages:e})})}),g.querySelector(".page-picker-cancel").addEventListener("click",()=>y(null)),g.addEventListener("click",C=>{C.target===g&&y(null)}),document.body.appendChild(g)})}function As(){if(o.mode==="webtoon"){const e=document.getElementById("reader-content");if(e){const t=e.querySelectorAll("img");if(t.length>0){const s=e.scrollTop;if(s>10){let a=0;for(let n=0;n<t.length;n++){const r=t[n].offsetHeight;if(a+r>s)return n;a+=r}}}}return 0}else{if(o.singlePageMode)return o.currentPage;{const t=ue()[o.currentPage];return t&&t.length>0?t[0]:0}}}function cn(e){var t;if(!(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")){if(e.key==="Escape"){const s=(t=o.manga)==null?void 0:t.id;Promise.all([tt(),ze()]).finally(()=>{s&&H.go(`/manga/${s}`)});return}if(o.mode==="manga")e.key==="ArrowLeft"?o.direction==="rtl"?Ot():Bs():e.key==="ArrowRight"?o.direction==="rtl"?Bs():Ot():e.key===" "&&(e.preventDefault(),Ot());else if(o.mode==="webtoon"&&e.key===" "){e.preventDefault();const s=document.getElementById("reader-content");if(s){const a=s.clientHeight*.8;s.scrollBy({top:e.shiftKey?-a:a,behavior:"smooth"})}}}}function Ot(){const e=ue(),t=o.singlePageMode?o.images.length-1:e.length-1;if(o.currentPage<t)o.currentPage++,Oe();else{const s=e[o.currentPage],a=s&&s.type==="link";tt(),a&&(o.navigationDirection="next-linked"),Xt(1)}}function Bs(){o.currentPage>0?(o.currentPage--,Oe()):Xt(-1)}function Oe(){const e=document.getElementById("reader-content");if(e){e.innerHTML=o.isCollectionMode?Xa():o.mode==="webtoon"?Za():en();const t=document.getElementById("page-indicator");t&&(o.singlePageMode?t.textContent=`${o.currentPage+1} / ${o.images.length}`:t.textContent=`${o.currentPage+1} / ${ue().length}`);const s=document.getElementById("page-slider");s&&(s.value=o.currentPage,s.max=o.singlePageMode?o.images.length-1:ue().length-1),sn(),Ts(),o.mode==="manga"&&nn()}}function ot(){const e=document.getElementById("app");e&&(e.innerHTML=Je(),Jt())}async function Xt(e){var r,i;if(console.log("[Nav] navigateChapter called with delta:",e),o.isStreamingMode)return;if(!o.manga||!o.chapter){console.log("[Nav] early return - no manga or chapter");return}if(await tt(),await ze(),o.isVolumeMode){const c=e>0?(r=o.volume)==null?void 0:r.next:(i=o.volume)==null?void 0:i.prev;c?(o.navigationDirection=e<0?"prev":null,H.go(`/read/${o.manga.id}/volume/${c.id}`)):h(e>0?"Last volume":"First volume","info");return}const s=[...o.manga.downloadedChapters||[]].sort((c,l)=>c-l),a=s.indexOf(o.chapter.number),n=a+e;if(console.log("[Nav]",{delta:e,chapterNumber:o.chapter.number,sorted:s,currentIdx:a,newIdx:n}),n>=0&&n<s.length){o.navigationDirection||(o.navigationDirection=e<0?"prev":null);const c=s[n],d=(o.manga.downloadedVersions||{})[c]||[],p=Array.isArray(d)?d[0]:d,u=p?`?version=${encodeURIComponent(p)}`:"";console.log("[Nav] Calling router.go with:",`/read/${o.manga.id}/${c}${u}`),H.go(`/read/${o.manga.id}/${c}${u}`)}else h(e>0?"Last chapter":"First chapter","info")}async function je(e,t,s){var a,n,r,i,c;console.log("[Reader] loadData called:",{mangaId:e,chapterNum:t,versionUrl:s});try{o.mode=localStorage.getItem("reader_mode")||"manga",o.direction=localStorage.getItem("reader_direction")||"rtl",o.singlePageMode=localStorage.getItem("reader_single_page")!=="0",o.firstPageSingle=!0,o.lastPageSingle=!1,o.versionUrl=null,o.isVolumeMode=!1,o.volume=null;let l=null;if(String(t).startsWith("volume:")){const d=String(t).slice(7);o.isVolumeMode=!0,o.isCollectionMode=!1,o.isGalleryMode=!1,o.isStreamingMode=!1;const p=await v.getBookmark(e);o.manga=p;const u=await v.getVolumePages(e,d);o.volume={...u.volume,prev:u.prev||null,next:u.next||null},o.chapter={number:Ms(u.volume),title:u.volume.name,volumeId:d},o.images=u.images||[],l=u.progress&&!u.progress.finished?u.progress:null,await yo(e,u)}else if(e==="gallery"){const d=decodeURIComponent(t),u=((a=(await v.getFavorites()).favorites)==null?void 0:a[d])||[];o.images=[];for(const m of u){const b=m.imagePaths||[],g=[];for(const y of b){let C;typeof y=="string"?C=y:y&&typeof y=="object"&&(C=y.filename||y.path||y.name||y.url,C&&C.includes("/")&&(C=C.split("/").pop()),C&&C.includes("\\")&&(C=C.split("\\").pop())),C&&g.push(`/api/public/chapter-images/${m.mangaId}/${m.chapterNum}/${encodeURIComponent(C)}`)}g.length>0&&o.images.push({urls:g,displayMode:m.displayMode||"single",displaySide:m.displaySide||"left"})}o.manga={id:"gallery",title:d,alias:d},o.chapter={number:"Gallery"},o.isGalleryMode=!0,o.isCollectionMode=!0,o.images.length===0&&h("Gallery is empty","warning")}else if(e==="trophies"){const d=t;let p=[],u="Trophies";if(d.startsWith("series-")){const m=d.replace("series-",""),g=(await store.loadSeries()).find($=>$.id===m);u=g?g.alias||g.title:"Series Trophies";const C=(await store.loadBookmarks()).filter($=>$.seriesId===m);for(const $ of C){const x=await v.getTrophyPagesAll($.id);for(const I in x)if(!(parseFloat(I)<0))for(const P in x[I]){const w=x[I][P],E=(await v.getChapterImages($.id,I)).images[P],k=typeof E=="string"?E.split("/").pop():(E==null?void 0:E.filename)||(E==null?void 0:E.path);p.push({mangaId:$.id,chapterNum:I,imagePaths:[{filename:k}],displayMode:w.isSingle?"single":"double",displaySide:"left"})}}}else{const m=await v.getBookmark(d);u=m?m.alias||m.title:"Manga Trophies";const b=await v.getTrophyPagesAll(d);for(const g in b)if(!(parseFloat(g)<0))for(const y in b[g]){const C=b[g][y],x=(await v.getChapterImages(d,g)).images[y],I=typeof x=="string"?x.split("/").pop():(x==null?void 0:x.filename)||(x==null?void 0:x.path);p.push({mangaId:d,chapterNum:g,imagePaths:[{filename:decodeURIComponent(I)}],displayMode:C.isSingle?"single":"double",displaySide:"left"})}}o.images=p.map(m=>{const b=m.imagePaths[0].filename;return{urls:[`/api/public/chapter-images/${m.mangaId}/${m.chapterNum}/${encodeURIComponent(b)}`],displayMode:m.displayMode,displaySide:m.displaySide}}),o.manga={id:"trophies",title:u,alias:u},o.chapter={number:"🏆"},o.isCollectionMode=!0,o.isGalleryMode=!1}else if(e==="stream"){o.isStreamingMode=!0,o.isCollectionMode=!1,o.isGalleryMode=!1,o.singlePageMode=!0;const d=sessionStorage.getItem("streamPreviewUrl"),p=sessionStorage.getItem("streamPreviewScraper"),u=sessionStorage.getItem("streamPreviewTitle")||"Preview";o.manga={id:"stream",title:u,alias:u,_streamUrl:d},o.chapter={number:1},o.images=[],d?Eo(d,p):h("No stream URL found","error")}else{o.isGalleryMode=!1;const d=await v.getBookmark(e);o.manga=d,console.log("[Reader] manga loaded, finding chapter..."),o.chapter=((n=d.chapters)==null?void 0:n.find(u=>u.number===parseFloat(t)))||{number:parseFloat(t)};const p=parseFloat(t);if(o._preloadCache&&o._preloadCache.mangaId===e&&o._preloadCache.chapterNum===p)console.log("[Reader] Using preloaded images for chapter",t),o.images=o._preloadCache.images||[],o.versionUrl=s||o._preloadCache.versionUrl||null,o._preloadCache=null;else{o.versionUrl=s||null;const u=s?`/bookmarks/${e}/chapters/${t}/reader-images?version=${encodeURIComponent(s)}`:`/bookmarks/${e}/chapters/${t}/reader-images`,m=await v.get(u);console.log("[Reader] images loaded, count:",(r=m.images)==null?void 0:r.length),o.images=m.images||[]}try{const u=await v.getChapterSettings(e,t);if(Zt(u))_s(u);else try{const b=[...o.manga.downloadedChapters||[]].sort((x,I)=>x-I),g=parseFloat(t),y=b.indexOf(g),C=[];if(y!==-1){for(let x=y-1;x>=0;x--)C.push(b[x]);for(let x=y+1;x<b.length;x++)C.push(b[x])}const $=12;for(const x of C.slice(0,$)){const I=await v.getChapterSettings(e,x);if(Zt(I)){_s(I),console.log("[Reader] Inherited settings from chapter",x);break}}}catch(m){console.warn("Failed to inherit chapter settings",m)}}catch(u){console.warn("Failed to load chapter settings",u)}try{const u=await v.getTrophyPages(e,t);o.trophyPages=u||{}}catch(u){console.warn("Failed to load trophy pages",u)}try{const u=await v.getFavorites();o.allFavorites=u,o.favoriteLists=Object.keys(u.favorites||u||{})}catch(u){console.warn("Failed to load favorites",u)}}if(o.isStreamingMode)o.currentPage=0;else{const d=parseFloat(t),p=o.isVolumeMode?l:(c=(i=o.manga)==null?void 0:i.readingProgress)==null?void 0:c[d];if(p&&p.page<p.totalPages)if(o.mode==="manga")if(o.singlePageMode)o.currentPage=Math.max(0,p.page-1);else{const u=Math.max(0,p.page-1),m=ue();let b=0;for(let g=0;g<m.length;g++){const y=m[g],C=Array.isArray(y)?y:y.pages||[];if(C.includes(u)||C[0]>=u){b=g;break}b=g}o.currentPage=b}else o.currentPage=0,o._resumeScrollToPage=p.page-1;else o.currentPage=0}}catch(l){console.error("Error loading chapter:",l),h("Failed to load chapter","error")}if(!o.isStreamingMode){if(o.navigationDirection==="prev"&&o.mode==="manga")if(o.singlePageMode)o.currentPage=Math.max(0,o.images.length-1);else{const l=ue();o.currentPage=Math.max(0,l.length-1)}else if(o.navigationDirection==="next-linked"&&o.mode==="manga"&&o.images.length>1)if(o.singlePageMode)o.currentPage=1;else{const l=ue();let d=0;for(let p=0;p<l.length;p++){const u=l[p];if((Array.isArray(u)?u:u.pages||[]).includes(1)){d=p;break}}o.currentPage=d}}o.navigationDirection=null,o.lastPageSingle&&!o.isStreamingMode&&await rn(),o.loading=!1,ot(),o.isStreamingMode||bo(),o.mode==="webtoon"&&o._resumeScrollToPage&&setTimeout(()=>{const l=document.getElementById("reader-content");if(l){const d=l.querySelectorAll("img");d[o._resumeScrollToPage]&&d[o._resumeScrollToPage].scrollIntoView({behavior:"auto",block:"start"})}delete o._resumeScrollToPage},300)}async function Eo(e,t){o._streamAbortController&&o._streamAbortController.abort(),o._streamAbortController=new AbortController;const{signal:s}=o._streamAbortController;try{let a="/api/scrapers/preview-images-stream?";t&&(a+=`scraper=${encodeURIComponent(t)}&`),a+=`url=${encodeURIComponent(e)}`;const n=localStorage.getItem("manga_auth_token"),r={};n&&(r.Authorization=`Bearer ${n}`),console.log("[Reader] Starting stream from:",a);const i=await fetch(a,{headers:r,signal:s});if(!i.ok)throw new Error(`Failed to start stream: ${i.statusText}`);const c=i.body.getReader(),l=new TextDecoder;let d="";for(;;){const{value:p,done:u}=await c.read();if(u||s.aborted)break;d+=l.decode(p,{stream:!0});const m=d.split(`

`);d=m.pop();let b=!1;for(const g of m)if(g.startsWith("data: ")){const y=g.substring(6);try{const C=JSON.parse(y);if(C.type==="metadata")o.manga.title=C.title,o.manga.alias=C.title,ot();else if(C.type==="image"){const $=`/api/scrapers/proxy-cover?url=${encodeURIComponent(C.url)}`;o.images.push($),b=!0}else if(C.type==="error")h("Stream error: "+C.message,"error");else if(C.type==="done")break}catch(C){console.error("Parse error for SSE data:",C)}}b&&Oe()}}catch(a){a.name!=="AbortError"&&(console.error("Preview stream error:",a),h("Stream failed: "+a.message,"error"))}finally{o._streamAbortController&&o._streamAbortController.signal===s&&(o._streamAbortController=null)}}async function So(e=[]){console.log("[Reader] mount called with params:",e);let[t,s]=e,a=null;if(s&&s.includes("?")){const[r,i]=s.split("?");s=r,a=new URLSearchParams(i).get("version")}else{const r=window.location.hash.split("?")[1];r&&(a=new URLSearchParams(r).get("version"))}if(console.log("[Reader] mangaId:",t,"chapterNum:",s,"urlVersion:",a),!t||!s){H.go("/");return}const n=document.getElementById("app");if(o.loading=!0,console.log("[Reader] loading set to true, calling loadData..."),o.images=[],o.singlePageMode=!1,o._resumeScrollToPage=null,o.nextChapterImage=null,o.nextChapterNum=null,n.innerHTML=Je(),s==="volume"&&e[2])await je(t,`volume:${e[2]}`);else if(a)await je(t,s,decodeURIComponent(a));else try{const r=await v.getBookmark(t),i=r.downloadedVersions||{},c=new Set(r.deletedChapterUrls||[]),l=i[parseFloat(s)];let d=[];if(Array.isArray(l)&&(d=l.filter(p=>!c.has(p))),d.length>1){let p=[];try{p=(await v.getChapterVersions(t,s)).versions||[]}catch{}const u=await on(d,s,r,p);if(u===null){H.go(`/manga/${t}`);return}await je(t,s,u)}else d.length===1?await je(t,s,d[0]):await je(t,s)}catch(r){console.log("[Reader] Error in version check, falling back:",r),await je(t,s)}if(n.innerHTML=Je(),console.log("[Reader] render called, loading:",o.loading,"manga:",!!o.manga,"images:",o.images.length),Jt(),o.mode==="webtoon"&&o._resumeScrollToPage!=null){const r=o._resumeScrollToPage;o._resumeScrollToPage=null,setTimeout(()=>{const i=document.getElementById("reader-content");if(i){const c=i.querySelectorAll("img");c[r]&&c[r].scrollIntoView({behavior:"auto",block:"start"})}},300)}}async function Co(){console.log("[Reader] unmount called"),o._streamAbortController&&(o._streamAbortController.abort(),o._streamAbortController=null),Ye&&(clearTimeout(Ye),Ye=null);const e=an(),t=dn();document.body.classList.remove("reader-active"),document.removeEventListener("keydown",cn),o.manga=null,o.chapter=null,o.versionUrl=null,o.images=[],o.loading=!0,o.singlePageMode=!1,o.isStreamingMode=!1,o._resumeScrollToPage=null,o._preloadCache=null,await tt(e),await ze(t)}function Zt(e){return!!e&&(e.mode!==void 0||e.direction!==void 0||e.firstPageSingle!==void 0||e.lastPageSingle!==void 0)}function _s(e){e&&(e.mode&&(o.mode=e.mode),e.direction&&(o.direction=e.direction),e.firstPageSingle!==void 0&&(o.firstPageSingle=e.firstPageSingle),e.lastPageSingle!==void 0&&(o.lastPageSingle=e.lastPageSingle))}function dn(){return!o.manga||!o.chapter||o.isCollectionMode||o.isStreamingMode?null:{mangaId:o.manga.id,chapterNumber:o.chapter.number,settings:{mode:o.mode,direction:o.direction,firstPageSingle:o.firstPageSingle,lastPageSingle:o.lastPageSingle}}}async function ze(e=dn()){if(!(!e||Z.isDemo))try{await v.updateChapterSettings(e.mangaId,e.chapterNumber,e.settings)}catch(t){console.error("Failed to save settings:",t)}}async function un(e){try{const t=await v.getBookmark(e),s=t.downloadedChapters||[],a=new Set(t.readChapters||[]),n=t.readingProgress||{},r=t.downloadedVersions||{},i=[...s].sort((l,d)=>l-d);let c=null;for(const l of i){const d=n[l];if(d&&d.page<d.totalPages&&!a.has(l)){c=l;break}}if(c===null){for(const l of i)if(!a.has(l)){c=l;break}}if(c===null&&i.length>0&&(c=i[0]),c!==null){const l=r[c]||[],d=Array.isArray(l)?l[0]:l,p=d?`?version=${encodeURIComponent(d)}`:"";H.go(`/read/${e}/${c}${p}`)}else h("No downloaded chapters to read","info")}catch(t){h("Failed to continue reading: "+t.message,"error")}}const xo={mount:So,unmount:Co,render:Je,continueReading:un},pn="torrent-search-modal",Lo=3e3;let ga=0,Ut=null;function Ae(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Tt(e){if(!e)return"";const t=["B","KB","MB","GB","TB"];let s=0,a=e;for(;a>=1024&&s<t.length-1;)a/=1024,s++;return`${a<10&&s>0?a.toFixed(1):Math.round(a)} ${t[s]}`}function Io(e){if(!e)return"";const t=Math.floor((Date.now()-new Date(e).getTime())/864e5);return t<1?"today":t<30?`${t}d`:t<365?`${Math.floor(t/30)}mo`:`${Math.floor(t/365)}y`}function To(e){return e?e.volume!==null&&e.volume!==void 0?e.volumeEnd?`Vol. ${e.volume}–${e.volumeEnd}`:`Vol. ${e.volume}`:e.chapter!==null&&e.chapter!==void 0?e.chapterEnd?`Ch. ${e.chapter}–${e.chapterEnd}`:`Ch. ${e.chapter}`:"":""}function Mo(e){switch(e.status){case"grabbing":return{kind:"pending",text:"Fetching the release for qBittorrent…"};case"downloading":{const t=Math.round((e.progress||0)*100);return{kind:"ok",text:`Downloading in qBittorrent${t?` · ${t}%`:""} · progress on the Queue page`,done:!0}}case"completed":return{kind:"ok",text:"Downloaded, waiting for import",done:!0};case"importing":return{kind:"ok",text:"Importing into the library…",done:!0};case"imported":return{kind:"ok",text:"Imported",done:!0};case"failed":return{kind:"error",text:`Failed: ${e.error||"unknown error"}`,done:!0,retry:!0};case"removed":return{kind:"error",text:"Removed from qBittorrent",done:!0,retry:!0};default:return{kind:"pending",text:e.status}}}function Ht(){var e;(e=document.getElementById(pn))==null||e.remove(),document.removeEventListener("keydown",hn),Ut&&(Ut(),Ut=null)}function hn(e){e.key==="Escape"&&Ht()}async function mn({query:e="",bookmarkId:t=null,bookmarkTitle:s="",library:a=null,onGrabbed:n}={}){const r=++ga;Ht();let i;try{i=await v.getTorrentStatus()}catch{i={prowlarr:!1,qbittorrent:!1}}if(r!==ga)return;if(!i.prowlarr||!i.qbittorrent){h("Set up Prowlarr and qBittorrent under Settings > Torrents first","info");return}const c=document.createElement("div");c.id=pn,c.className="modal open torrent-modal";const l=t?`<div class="torrent-target">Releases go to <strong>${Ae(s)}</strong> and are imported as volumes when they finish.</div>`:`<div class="torrent-target">
             <label>Add to
               <select id="torrent-target-select">
                 <option value="">New series (named after the release)</option>
                 ${(a||[]).map(k=>`<option value="${Ae(k.id)}">${Ae(k.alias||k.title)}</option>`).join("")}
               </select>
             </label>
           </div>`;c.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("download")} Find volume releases</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="torrent-body">
                <form class="torrent-search-form" id="torrent-search-form">
                    <input type="text" id="torrent-query" value="${Ae(e)}" placeholder="Title to search the indexers for" autocomplete="off">
                    <button type="submit" class="btn btn-primary">Search</button>
                </form>
                ${l}
                <label class="torrent-option">
                    <input type="checkbox" id="torrent-auto-import" ${i.autoImport===!1?"":"checked"}>
                    Import automatically when a download finishes. Untick to review what it contains first (Queue page).
                </label>
                <form class="torrent-magnet-form" id="torrent-magnet-form">
                    <input type="text" id="torrent-magnet" placeholder="Or paste a magnet link / .torrent URL from elsewhere" autocomplete="off" spellcheck="false">
                    <button type="submit" class="btn btn-secondary">Add</button>
                </form>
                <div class="torrent-hint" id="torrent-magnet-result" hidden></div>
                <div class="torrent-results" id="torrent-results"><div class="torrent-hint">Searches every indexer enabled in Prowlarr. Volume releases show their volume number when the name says it.</div></div>
            </div>
        </div>
    `,document.body.appendChild(c),document.addEventListener("keydown",hn),c.querySelector(".modal-overlay").addEventListener("click",Ht),c.querySelector('[data-act="close"]').addEventListener("click",Ht);const d=c.querySelector("#torrent-results"),p=c.querySelector("#torrent-query");let u=[];const m=new Map;let b=null;const g=(k,T,B)=>{const F=d.querySelector(`.torrent-row-status[data-index="${k}"]`);F&&(F.className=`torrent-row-status ${T}`,F.textContent=B)},y=(k,T,B,F)=>{const V=d.querySelector(`.torrent-grab[data-index="${k}"]`);V&&(V.textContent=T,V.disabled=!B,V.classList.toggle("btn-primary",F),V.classList.toggle("btn-secondary",!F))},C=k=>{if(Array.isArray(k)){for(const[T,B]of m){let F=k.find(ee=>ee.hash===B.hash);if(F||(F=k.filter(ee=>ee.releaseTitle===B.title).sort((ee,z)=>String(z.addedAt||"").localeCompare(String(ee.addedAt||"")))[0]),!F)continue;B.hash=F.hash;const V=Mo(F);g(T,V.kind,V.text),V.retry?y(T,"Grab again",!0,!0):V.done&&y(T,"Grabbed",!1,!1),V.done&&(B.done=!0)}[...m.values()].some(T=>!T.done)||P()}},$=k=>C(k==null?void 0:k.torrents),x=async()=>{try{const k=await v.getTorrentDownloads();C(k.torrents)}catch{}},I=()=>{b||(b=setInterval(x,Lo))},P=()=>{b&&(clearInterval(b),b=null)};K.on(te.TORRENT_UPDATE,$),Ut=()=>{K.off(te.TORRENT_UPDATE,$),P()};const w=k=>{if(u=k,m.clear(),P(),k.length===0){d.innerHTML='<div class="torrent-hint">No releases found. Try a shorter title.</div>';return}d.innerHTML=`
            <table class="torrent-table">
                <thead><tr><th>Release</th><th>Vol.</th><th>Size</th><th>Seeds</th><th>Indexer</th><th>Age</th><th></th></tr></thead>
                <tbody>
                ${k.map((T,B)=>{var F;return`
                    <tr>
                        <td class="torrent-title" title="${Ae(T.title)}">
                            <div>${Ae(T.title)}${(F=T.parsed)!=null&&F.digital?' <span class="badge badge-downloaded">Digital</span>':""}${T.infoUrl?` <a href="${Ae(T.infoUrl)}" target="_blank" rel="noopener" class="torrent-info-link" title="Open on the indexer">${f("globe")}</a>`:""}</div>
                            <div class="torrent-row-status" data-index="${B}"></div>
                        </td>
                        <td>${Ae(To(T.parsed))}</td>
                        <td>${Tt(T.size)}</td>
                        <td class="${(T.seeders??0)===0?"torrent-dead":""}">${T.seeders??"?"}</td>
                        <td>${Ae(T.indexer)}</td>
                        <td>${Io(T.publishDate)}</td>
                        <td>${T.hasDownload===!1?'<span class="text-muted" title="The indexer gave no download link">No link</span>':`<button class="btn btn-sm btn-primary torrent-grab" data-index="${B}">Grab</button>`}</td>
                    </tr>`}).join("")}
                </tbody>
            </table>`,d.querySelectorAll(".torrent-grab").forEach(T=>T.addEventListener("click",()=>E(parseInt(T.dataset.index,10),T)))},q=async()=>{const k=p.value.trim();if(k){d.innerHTML=`<div class="torrent-hint">${f("loader",{spin:!0})} Searching the indexers…</div>`;try{const T=await v.searchTorrents(k);w(T.results||[])}catch(T){d.innerHTML=`<div class="torrent-hint error">${Ae(T.message)}</div>`}}},E=async(k,T)=>{var ee,z,ae;const B=u[k];if(!B)return;const F=c.querySelector("#torrent-target-select"),V=t||F&&F.value||null;T.disabled=!0,T.textContent="Sending…",g(k,"pending","Sending to qBittorrent…");try{const O=((ee=c.querySelector("#torrent-auto-import"))==null?void 0:ee.checked)??null,S=await v.grabTorrent(B.id,{bookmarkId:V,newSeriesTitle:V?null:((z=B.parsed)==null?void 0:z.title)||null,autoImport:O});m.set(k,{hash:(ae=S.torrent)==null?void 0:ae.hash,title:B.title,done:!1}),y(k,"Grabbed",!1,!1),S.torrent&&C([S.torrent]),I(),typeof n=="function"&&n(S.torrent)}catch(O){y(k,"Grab again",!0,!0),g(k,"error",`Failed: ${O.message}`)}};c.querySelector("#torrent-magnet-form").addEventListener("submit",async k=>{var O,S;k.preventDefault();const T=c.querySelector("#torrent-magnet"),B=c.querySelector("#torrent-magnet-result"),F=T.value.trim();if(!F){T.focus();return}const V=c.querySelector("#torrent-target-select"),ee=t||V&&V.value||null,z=((O=c.querySelector("#torrent-auto-import"))==null?void 0:O.checked)??null,ae=k.currentTarget.querySelector("button");ae.disabled=!0,B.hidden=!1,B.className="torrent-hint",B.textContent="Sending to qBittorrent…";try{const M=await v.addMagnet(F,{bookmarkId:ee,autoImport:z});T.value="",B.textContent=`Added "${((S=M.torrent)==null?void 0:S.name)||"link"}"${ee?"":" as a new series"}; follow it on the Queue page.`,M.torrent&&C([M.torrent]),I(),h("Magnet link added","success"),typeof n=="function"&&n(M.torrent)}catch(M){B.className="torrent-hint error",B.textContent=M.message}finally{ae.disabled=!1}}),c.querySelector("#torrent-search-form").addEventListener("submit",k=>{k.preventDefault(),q()}),e?q():p.focus()}const qs="chapter-pages-modal";function Ve(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ao(e){try{const t=String(e).split("?")[0];return decodeURIComponent(t.slice(t.lastIndexOf("/")+1))}catch{return String(e).slice(String(e).lastIndexOf("/")+1)}}function kt(){var e;(e=document.getElementById(qs))==null||e.remove(),document.removeEventListener("keydown",gn)}function gn(e){e.key==="Escape"&&kt()}function Bo({mangaId:e,num:t,title:s="",versions:a=[],versionUrl:n=null,onChanged:r}={}){var P,w,q,E;kt();const i=a.filter(k=>k.url);let c=n&&i.some(k=>k.url===n)?n:((P=i[0])==null?void 0:P.url)??null;const l=document.createElement("div");l.id=qs,l.className="modal open chapter-pages-modal",l.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("images")} Chapter ${Ve(t)}${s?` · ${Ve(s)}`:""}</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="chapter-pages-toolbar">
                ${i.length>1?`<label class="chapter-pages-version">Version
                    <select id="cp-version">${i.map(k=>`<option value="${Ve(k.url)}" ${k.url===c?"selected":""}>${Ve(k.label||k.folder)} · ${k.imageCount} pages</option>`).join("")}</select>
                </label>`:`<span class="torrent-hint" id="cp-folder">${Ve(((w=i[0])==null?void 0:w.folder)||((q=a[0])==null?void 0:q.folder)||"")}</span>`}
                <span class="spacer"></span>
                <span class="torrent-hint" id="cp-count"></span>
                <button type="button" class="btn btn-sm btn-secondary" id="cp-read" title="Open in the reader">${f("play")} Read</button>
            </div>
            <div class="chapter-pages-hint">Rotate, cut a double page in two, swap two pages (pick one, then the other) or delete. Changes are made to the files on disk right away.</div>
            <div class="chapter-pages-body" id="cp-body"><div class="torrent-hint">${f("loader",{spin:!0})} Loading pages…</div></div>
        </div>
    `,document.body.appendChild(l),document.addEventListener("keydown",gn),l.querySelector(".modal-overlay").addEventListener("click",kt),l.querySelector('[data-act="close"]').addEventListener("click",kt);const d=l.querySelector("#cp-body"),p=l.querySelector("#cp-count");let u=[],m=null,b=!1,g=!1;const y=k=>{u=(k||[]).map(T=>typeof T=="string"?T:T==null?void 0:T.url).filter(Boolean)},C=()=>{if(p.textContent=`${u.length} page${u.length===1?"":"s"}`,u.length===0){d.innerHTML='<div class="torrent-hint">No pages on disk for this version.</div>';return}d.innerHTML=`<div class="chapter-pages-grid">${u.map((k,T)=>{const B=Ao(k),F=m===B;return`
            <figure class="chapter-page ${F?"picked":""}" data-name="${Ve(B)}">
                <img src="${Ve(k)}${k.includes("?")?"&":"?"}t=${Date.now()}" alt="Page ${T+1}" loading="lazy" decoding="async">
                <figcaption>
                    <span class="chapter-page-num">${T+1}</span>
                    <span class="chapter-page-tools">
                        <button type="button" class="btn-icon small" data-tool="rotate" title="Rotate 90°">${f("rotate-cw")}</button>
                        <button type="button" class="btn-icon small" data-tool="split" title="Cut this page in two">${f("columns-2")}</button>
                        <button type="button" class="btn-icon small ${F?"success":""}" data-tool="swap" title="${F?"Cancel swap":m?"Swap with the picked page":"Swap: pick this page, then another"}">${f("arrow-left-right")}</button>
                        <button type="button" class="btn-icon small danger" data-tool="delete" title="Delete this page">${f("trash-2")}</button>
                    </span>
                </figcaption>
            </figure>`}).join("")}</div>`},$=async()=>{if(!c){d.innerHTML=`<div class="torrent-hint">${a.length?"This folder is not linked to a downloaded version, so its pages cannot be edited here. Use the versions list on the chapter row to delete it.":"This chapter has no pages on disk."}</div>`,p.textContent="";return}try{const k=await v.getReaderImages(e,t,c);y(k.images),C()}catch(k){d.innerHTML=`<div class="torrent-hint error">${Ve(k.message)}</div>`}},x=async(k,T)=>{if(!b){b=!0,d.classList.add("busy");try{const B=await T();g=!0,B&&Array.isArray(B.images)?(y(B.images),C()):await $()}catch(B){h(`${k} failed: ${B.message}`,"error")}finally{b=!1,d.classList.remove("busy")}}};d.addEventListener("click",async k=>{var V;const T=k.target.closest("[data-tool]");if(!T)return;const B=(V=T.closest(".chapter-page"))==null?void 0:V.dataset.name;if(!B)return;const F=T.dataset.tool;if(F==="rotate")return x("Rotate",()=>v.rotatePage(e,t,B,90,c));if(F==="split")return x("Split",()=>v.splitPage(e,t,B,c));if(F==="delete")return await re(`Delete page "${B}" from disk?`,{danger:!0})?x("Delete",()=>v.deletePage(e,t,B,c)):void 0;if(F==="swap"){if(m===B){m=null,C();return}if(!m){m=B,C();return}const ee=m;return m=null,x("Swap",()=>v.swapPages(e,t,ee,B,c))}}),(E=l.querySelector("#cp-version"))==null||E.addEventListener("change",k=>{c=k.target.value,m=null,$()}),l.querySelector("#cp-read").addEventListener("click",()=>{kt(),window.location.hash=`#/read/${e}/${t}${c?`?version=${encodeURIComponent(c)}`:""}`});const I=new MutationObserver(()=>{document.getElementById(qs)||(I.disconnect(),g&&typeof r=="function"&&r())});I.observe(document.body,{childList:!0}),$()}const es="import-review-modal";function we(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _o(e){const t=e.parsed||{};return t.volume!==null&&t.volume!==void 0?t.volumeEnd?`name says volumes ${t.volume}–${t.volumeEnd}`:`name says volume ${t.volume}`:t.chapter!==null&&t.chapter!==void 0?t.chapterEnd?`name says chapters ${t.chapter}–${t.chapterEnd}`:`name says chapter ${t.chapter}`:"no number in the name"}const fa=e=>new Promise(t=>setTimeout(t,e));async function qo(e,t){if(!e.importId)return e;for(;;){if(!document.getElementById(es))return null;let s;try{s=await v.getImport(e.importId)}catch{await fa(2e3);continue}if(s.status==="done")return{bookmarkId:s.bookmarkId,summary:s.summary};if(s.status==="failed")throw new Error(s.error||"Import failed");const a=s.status==="queued"?"Queued behind other tasks…":`Importing ${Math.min(s.done+1,s.total||s.done+1)} of ${s.total||"?"}${s.current?`: ${we(s.current)}`:""}`;t.innerHTML=`
            <div class="torrent-row-status">${f("loader",{spin:!0})} ${a}</div>
            <div class="torrent-hint">You can close this dialog; the import carries on and shows on the <a href="#/queue">Queue</a> page.</div>`,await fa(1500)}}function Et(){var e;(e=document.getElementById(es))==null||e.remove(),document.removeEventListener("keydown",fn)}function fn(e){e.key==="Escape"&&Et()}async function vn(e,{onImported:t}={}){var y,C,$,x,I,P;const s=e,a=!e.hash;Et();const n=document.createElement("div");n.id=es,n.className="modal open torrent-modal",n.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("list-checks")} Review import</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="torrent-body" id="review-body"><div class="torrent-hint">${f("loader",{spin:!0})} Reading the download…</div></div>
            <div class="modal-footer" id="review-footer" hidden></div>
        </div>
    `,document.body.appendChild(n),document.addEventListener("keydown",fn),n.querySelector(".modal-overlay").addEventListener("click",Et),n.querySelector('[data-act="close"]').addEventListener("click",Et);const r=n.querySelector("#review-body"),i=n.querySelector("#review-footer");let c;try{c=a?await v.getFolderContents(e.path,e.bookmarkId||null):await v.getTorrentContents(s.hash)}catch(w){r.innerHTML=`<div class="torrent-hint error">${we(w.message)}</div>`;return}if(!document.getElementById(es))return;let l=[];if(!c.bookmarkId)try{const w=await v.getBookmarks();l=(w.bookmarks||w||[]).map(q=>({id:q.id,title:q.alias||q.title})).sort((q,E)=>q.title.localeCompare(E.title))}catch{}const d=c.items||[],p=new Map((((y=c.existing)==null?void 0:y.volumes)||[]).map(w=>[Number(w.number),w.name])),u=new Set((((C=c.existing)==null?void 0:C.chapters)||[]).map(Number));r.innerHTML=`
        <div class="torrent-target">
            <strong>${we(c.releaseName||s.name)}</strong> · ${d.length} item${d.length===1?"":"s"}
            ${c.bookmarkId?` · into <strong>${we(c.bookmarkTitle)}</strong>`:` · into <label>
                    <select id="review-target">
                        <option value="">New series “${we(c.newSeriesTitle||s.name)}”</option>
                        ${l.map(w=>`<option value="${we(w.id)}">${we(w.title)}</option>`).join("")}
                    </select></label>`}
        </div>
        ${d.length===0?'<div class="torrent-hint">Nothing importable in this download: no .cbz/.zip archives or image folders.</div>':`
        <div class="review-tools">
            <button type="button" class="btn btn-sm btn-secondary" id="review-all">Select all</button>
            <button type="button" class="btn btn-sm btn-secondary" id="review-none">Select none</button>
            <span class="torrent-hint">Untick what you don't want. Change Volume/Chapter and the number where the name was read wrongly.</span>
        </div>
        <table class="torrent-table review-table">
            <thead><tr><th></th><th>File</th><th>Size</th><th>Import as</th><th>Number</th><th></th></tr></thead>
            <tbody>
            ${d.map((w,q)=>`
                <tr data-index="${q}">
                    <td><input type="checkbox" class="rv-pick" checked></td>
                    <td class="torrent-title">
                        <div>${w.kind==="dir"?f("folder"):f("package")} ${we(w.name)}</div>
                        <div class="torrent-row-status">${we(_o(w))}</div>
                    </td>
                    <td>${w.kind==="dir"?`${w.pages??"?"} pages`:Tt(w.size)}</td>
                    <td>
                        <select class="rv-as">
                            <option value="volume" ${w.as==="volume"?"selected":""}>Volume</option>
                            <option value="chapter" ${w.as==="chapter"?"selected":""} ${w.kind==="dir"?"disabled":""}>Chapter</option>
                        </select>
                    </td>
                    <td><input type="number" step="any" min="0" class="rv-num" value="${w.number??""}"></td>
                    <td class="rv-warn"></td>
                </tr>`).join("")}
            </tbody>
        </table>`}
        ${($=c.unsupported)!=null&&$.length?`<div class="torrent-hint">Cannot import: ${c.unsupported.map(we).join(", ")} (only .cbz/.zip and image folders).</div>`:""}
        <div id="review-result"></div>
    `;const m=()=>[...r.querySelectorAll("tr[data-index]")],b=w=>({index:parseInt(w.dataset.index,10),picked:w.querySelector(".rv-pick").checked,as:w.querySelector(".rv-as").value,number:parseFloat(w.querySelector(".rv-num").value)}),g=()=>{const w=m().map(b),q=new Map;for(const T of w){if(!T.picked||!Number.isFinite(T.number))continue;const B=`${T.as}:${T.number}`;q.set(B,(q.get(B)||0)+1)}let E=0;for(const T of m()){const B=b(T),F=T.querySelector(".rv-warn"),V=[];B.picked&&(E++,Number.isFinite(B.number)?(q.get(`${B.as}:${B.number}`)>1&&V.push(`same ${B.as} number as another file`),B.as==="volume"&&p.has(B.number)&&V.push(`replaces ${p.get(B.number)}`),B.as==="chapter"&&u.has(B.number)&&V.push(`replaces downloaded chapter ${B.number}`)):V.push("needs a number")),F.textContent=V.join(" · "),T.classList.toggle("rv-skipped",!B.picked)}const k=i.querySelector("#review-import");k&&(k.disabled=E===0,k.textContent=`Import ${E} selected`)};r.addEventListener("change",g),r.addEventListener("input",g),(x=r.querySelector("#review-all"))==null||x.addEventListener("click",()=>{m().forEach(w=>{w.querySelector(".rv-pick").checked=!0}),g()}),(I=r.querySelector("#review-none"))==null||I.addEventListener("click",()=>{m().forEach(w=>{w.querySelector(".rv-pick").checked=!1}),g()}),i.hidden=!1,i.innerHTML=`
        <span class="torrent-hint">Existing volumes with the same number are replaced.</span>
        <span class="spacer"></span>
        <button type="button" class="btn btn-secondary" data-act="close">Cancel</button>
        ${d.length?'<button type="button" class="btn btn-primary" id="review-import">Import</button>':""}
    `,i.querySelector('[data-act="close"]').addEventListener("click",Et),g(),(P=i.querySelector("#review-import"))==null||P.addEventListener("click",async()=>{var B,F,V,ee;const w=i.querySelector("#review-import"),q=m().map(b),E=q.map(z=>({path:d[z.index].path,as:z.picked?z.as:"skip",number:z.number})),k=q.filter(z=>z.picked);if(k.length===0)return;if(k.some(z=>!Number.isFinite(z.number))){h("Every selected item needs a number","error");return}const T=c.bookmarkId||((B=r.querySelector("#review-target"))==null?void 0:B.value)||null;w.disabled=!0,w.textContent="Importing…",r.querySelectorAll("input, select, button").forEach(z=>{z.disabled=!0});try{const z=a?await v.importFolder({path:e.path,bookmarkId:T,newSeriesTitle:c.newSeriesTitle||e.name,selection:E}):await v.importTorrent(s.hash,T,E);w.textContent="Importing…",i.querySelector('[data-act="close"]').textContent="Close";const ae=await qo(z,r.querySelector("#review-result"));if(!ae)return;const O=((F=ae.summary)==null?void 0:F.volumes)||[],S=((V=ae.summary)==null?void 0:V.chapters)||[],M=((ee=ae.summary)==null?void 0:ee.skipped)||[];r.querySelector("#review-result").innerHTML=`
                <div class="torrent-row-status ok">${f("check")} Imported ${O.length} volume${O.length===1?"":"s"}${O.length?` (${O.map(D=>we(D.name)).join(", ")})`:""}${S.length?` and ${S.length} chapter${S.length===1?"":"s"}`:""}.</div>
                ${M.length?`<ul class="task-error-list">${M.map(D=>`<li>${we(D)}</li>`).join("")}</ul>`:""}
                <a href="#/manga/${we(ae.bookmarkId)}" class="btn btn-sm btn-secondary">Open the series</a>
            `,w.textContent="Done",i.querySelector('[data-act="close"]').textContent="Close",typeof t=="function"&&t(ae)}catch(z){r.querySelectorAll("input, select, button").forEach(ae=>{ae.disabled=!1}),r.querySelector("#review-result").innerHTML=`<div class="torrent-row-status error">Import failed: ${we(z.message)}</div>`,w.disabled=!1,g()}})}const yn="folder-import-modal";function Ne(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function St(){var e;(e=document.getElementById(yn))==null||e.remove(),document.removeEventListener("keydown",bn)}function bn(e){e.key==="Escape"&&St()}function Po({bookmarkId:e=null,bookmarkTitle:t="",onImported:s}={}){St();const a=document.createElement("div");a.id=yn,a.className="modal open torrent-modal folder-import-modal",a.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("folder")} Import from folder${t?` into ${Ne(t)}`:""}</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="torrent-body">
                <p class="torrent-hint">Pick a release folder (or a single .cbz/.zip) that is already on disk. Only the torrent save path and the path mappings from Settings can be browsed. Nothing is downloaded and the source files are left as they are.</p>
                <div class="folder-crumbs" id="fi-crumbs"></div>
                <div class="folder-list" id="fi-list"><div class="torrent-hint">${f("loader",{spin:!0})} Loading…</div></div>
            </div>
            <div class="modal-footer">
                <span class="torrent-hint" id="fi-current"></span>
                <span class="spacer"></span>
                <button type="button" class="btn btn-secondary" data-act="close">Cancel</button>
                <button type="button" class="btn btn-primary" id="fi-import" disabled>Import this folder</button>
            </div>
        </div>
    `,document.body.appendChild(a),document.addEventListener("keydown",bn),a.querySelector(".modal-overlay").addEventListener("click",St),a.querySelectorAll('[data-act="close"]').forEach(u=>u.addEventListener("click",St));const n=a.querySelector("#fi-crumbs"),r=a.querySelector("#fi-list"),i=a.querySelector("#fi-current"),c=a.querySelector("#fi-import");let l=null;const d=u=>{l=u,c.disabled=!u,c.textContent=(u==null?void 0:u.kind)==="archive"?"Import this archive":"Import this folder",i.textContent=u?u.path:"",r.querySelectorAll(".folder-entry").forEach(m=>m.classList.toggle("picked",!!u&&m.dataset.path===u.path))},p=async u=>{r.innerHTML=`<div class="torrent-hint">${f("loader",{spin:!0})} Loading…</div>`;let m;try{m=await v.browseImportFolders(u)}catch(g){r.innerHTML=`<div class="torrent-hint error">${Ne(g.message)}</div>`,n.innerHTML="",d(null);return}m.path,n.innerHTML=m.path?`<button type="button" class="btn btn-sm btn-secondary" data-go="">${f("hard-drive")} Roots</button>
               ${m.parent?`<button type="button" class="btn btn-sm btn-secondary" data-go="${Ne(m.parent)}">${f("chevron-left")} Up</button>`:""}
               <span class="folder-path" title="${Ne(m.path)}">${Ne(m.path)}</span>`:'<span class="folder-path">Folders this app may import from</span>',n.querySelectorAll("[data-go]").forEach(g=>g.addEventListener("click",()=>p(g.dataset.go||null)));const b=m.entries||[];r.innerHTML=b.length?b.map(g=>`
                <div class="folder-entry ${g.exists===!1?"missing":""}" data-path="${Ne(g.path)}" data-kind="${g.kind}" data-name="${Ne(g.name)}">
                    <span class="folder-entry-icon">${g.kind==="dir"?f("folder"):f("package")}</span>
                    <span class="folder-entry-name">${Ne(g.name)}${g.exists===!1?" <small>(not found on this machine)</small>":""}</span>
                    <span class="folder-entry-meta">${g.kind==="archive"?Tt(g.size):""}</span>
                    ${g.kind==="dir"&&g.exists!==!1?`<button type="button" class="btn btn-sm btn-secondary" data-open="${Ne(g.path)}">Open</button>`:""}
                </div>`).join(""):'<div class="torrent-hint">Empty: no sub-folders and no .cbz/.zip files here.</div>',r.querySelectorAll("[data-open]").forEach(g=>g.addEventListener("click",y=>{y.stopPropagation(),p(g.dataset.open)})),r.querySelectorAll(".folder-entry").forEach(g=>{g.addEventListener("click",()=>{g.classList.contains("missing")||d({path:g.dataset.path,name:g.dataset.name,kind:g.dataset.kind})}),g.addEventListener("dblclick",()=>{g.dataset.kind==="dir"&&!g.classList.contains("missing")&&p(g.dataset.path)})}),d(m.path&&!m.roots.includes(m.path)?{path:m.path,name:m.path.split(/[\\/]/).pop(),kind:"dir"}:null)};c.addEventListener("click",()=>{if(!l)return;const u={path:l.path,name:l.name,bookmarkId:e,bookmarkTitle:t};St(),vn(u,{onImported:s})}),p(null)}const wn="volume-manager-modal";function ft(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ps(){var e;(e=document.getElementById(wn))==null||e.remove(),document.removeEventListener("keydown",$n)}function $n(e){e.key==="Escape"&&Ps()}function Ro(e){if(e.kind==="release")return`${e.source==="torrent"?"Torrent":"Archive"} release · ${e.pageCount||0} pages`;const t=(e.chapters||[]).length;return`Chapter collection · ${t} chapter${t===1?"":"s"}`}function Do(e,{onChanged:t}={}){Ps();let s=[...e.volumes||[]],a=!1;const n=document.createElement("div");n.id=wn,n.className="modal open torrent-modal",n.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("settings")} Manage volumes</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="torrent-body" id="vm-body"></div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary btn-danger" id="vm-delete" disabled>Delete selected</button>
                <span class="spacer"></span>
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
                <button type="button" class="btn btn-primary" id="vm-save" disabled>Save changes</button>
            </div>
        </div>
    `,document.body.appendChild(n),document.addEventListener("keydown",$n);const r=n.querySelector("#vm-body"),i=n.querySelector("#vm-delete"),c=n.querySelector("#vm-save"),l=()=>{Ps(),a&&typeof t=="function"&&t()};n.querySelector(".modal-overlay").addEventListener("click",l),n.querySelectorAll('[data-act="close"]').forEach($=>$.addEventListener("click",l));const d=()=>{var $,x;r.innerHTML=s.length===0?'<div class="torrent-hint">No volumes left.</div>':`
            <div class="review-tools">
                <button type="button" class="btn btn-sm btn-secondary" id="vm-all">Select all</button>
                <button type="button" class="btn btn-sm btn-secondary" id="vm-none">Select none</button>
                <span class="torrent-hint">Edit a name or number and press Save. Deleting a release volume removes its pages from disk.</span>
            </div>
            <table class="torrent-table volume-manager-table">
                <thead><tr><th></th><th></th><th>No.</th><th>Name</th><th>Kind</th><th>Order</th><th></th></tr></thead>
                <tbody>
                ${s.map((I,P)=>`
                    <tr data-id="${ft(I.id)}">
                        <td><input type="checkbox" class="vm-pick"></td>
                        <td>${I.cover?`<img class="vm-cover" src="${ft(I.cover)}" alt="">`:`<span class="vm-cover vm-cover-empty">${f("book")}</span>`}</td>
                        <td><input type="number" step="any" min="0" class="vm-number" value="${I.number??""}" placeholder="–"></td>
                        <td><input type="text" class="vm-name" value="${ft(I.name)}"></td>
                        <td class="vm-kind">${ft(Ro(I))}</td>
                        <td class="vm-order">
                            <button type="button" class="btn-icon small vm-move" data-dir="up" title="Move up" ${P===0?"disabled":""}>${f("chevron-up")}</button>
                            <button type="button" class="btn-icon small vm-move" data-dir="down" title="Move down" ${P===s.length-1?"disabled":""}>${f("chevron-down")}</button>
                        </td>
                        <td><button type="button" class="btn-icon small danger vm-delete-one" title="Delete this volume">${f("trash-2")}</button></td>
                    </tr>`).join("")}
                </tbody>
            </table>
            <div id="vm-result"></div>`,($=r.querySelector("#vm-all"))==null||$.addEventListener("click",()=>{r.querySelectorAll(".vm-pick").forEach(I=>{I.checked=!0}),b()}),(x=r.querySelector("#vm-none"))==null||x.addEventListener("click",()=>{r.querySelectorAll(".vm-pick").forEach(I=>{I.checked=!1}),b()}),r.querySelectorAll(".vm-move").forEach(I=>I.addEventListener("click",()=>y(I.closest("tr").dataset.id,I.dataset.dir))),r.querySelectorAll(".vm-delete-one").forEach(I=>I.addEventListener("click",()=>C([I.closest("tr").dataset.id]))),b()},p=()=>[...r.querySelectorAll("tr[data-id]")],u=()=>p().map($=>{const x=s.find(E=>E.id===$.dataset.id),I=$.querySelector(".vm-name").value.trim(),P=$.querySelector(".vm-number").value,w=P===""?null:parseFloat(P),q={};return I&&I!==x.name&&(q.name=I),w!==null&&Number.isFinite(w)&&w!==x.number&&(q.number=w),{id:x.id,patch:q,tr:$}}).filter($=>Object.keys($.patch).length>0),m=()=>p().filter($=>$.querySelector(".vm-pick").checked).map($=>$.dataset.id),b=()=>{const $=m().length;i.disabled=$===0,i.textContent=$?`Delete ${$} selected`:"Delete selected";const x=u().length;c.disabled=x===0,c.textContent=x?`Save ${x} change${x===1?"":"s"}`:"Save changes"};r.addEventListener("input",b),r.addEventListener("change",b);const g=async()=>{const $=await v.getBookmark(e.id);s=[...($.bookmark||$).volumes||[]],d()},y=async($,x)=>{try{await v.reorderVolume(e.id,$,x),a=!0,await g()}catch(I){h(`Could not move: ${I.message}`,"error")}},C=async $=>{const x=s.filter(q=>$.includes(q.id));if(x.length===0)return;const I=x.filter(q=>q.kind==="release").length,P=x.length===1?`“${x[0].name}”`:`${x.length} volumes`,w=I?` ${I===x.length?x.length===1?"Its":"Their":`${I} of them are releases; their`} pages are removed from disk.`:"";if(await re(`Delete ${P}?${w}`,{danger:!0}))try{const q=await v.bulkDeleteVolumes(e.id,$);a=!0,h(`Deleted ${q.deleted} volume${q.deleted===1?"":"s"}`,"success"),await g()}catch(q){h(`Delete failed: ${q.message}`,"error")}};i.addEventListener("click",()=>C(m())),c.addEventListener("click",async()=>{const $=u();if($.length===0)return;c.disabled=!0,c.textContent="Saving…";const x=[];for(const I of $)try{await v.updateVolume(e.id,I.id,I.patch),a=!0}catch(P){const w=s.find(q=>q.id===I.id);x.push(`${(w==null?void 0:w.name)||I.id}: ${P.message}`)}if(x.length?h(x.join(" · "),"error"):h(`Saved ${$.length} change${$.length===1?"":"s"}`,"success"),await g(),x.length){const I=r.querySelector("#vm-result");I&&(I.innerHTML=`<ul class="task-error-list">${x.map(ft).map(P=>`<li>${P}</li>`).join("")}</ul>`)}}),d()}const xt=50;let L={manga:null,categories:[],currentPage:0,filter:"all",loading:!0,selectionMode:!1,selected:new Set,activeVolume:null,activeVolumeId:null,cbzFiles:[],manageChapters:!1,mergeMode:!1,mergeSelection:new Set,mergeTargetTouched:!1,mergeTitleTouched:!1,offlineChapters:new Set,isAutoOffline:!1,volumesCollapsed:!1};const kn=e=>`volumes_collapsed_${e}`;function No(e){var s;const t=localStorage.getItem(kn(e==null?void 0:e.id));return t!==null?t==="1":(((s=e==null?void 0:e.volumes)==null?void 0:s.length)||0)>8}function Fo(e){if(!(e.autoCheck===!0))return`<button class="btn btn-secondary" id="schedule-btn">${f("alarm-clock")} Schedule</button>`;const s=e.checkSchedule==="weekly"?`${(e.checkDay||"monday").charAt(0).toUpperCase()+(e.checkDay||"monday").slice(1)} ${e.checkTime||"06:00"}`:e.checkSchedule==="daily"?`Daily ${e.checkTime||"06:00"}`:"Every 6h";return`<button class="btn btn-primary" id="schedule-btn">${f("alarm-clock")} ${s}</button>`}function Oo(e){const t=e.autoCheck===!0,s=e.checkSchedule||"daily",a=e.checkDay||"monday",n=e.checkTime||"06:00",r=e.autoDownload||!1;return`
    <div class="modal" id="schedule-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>${f("alarm-clock")} Auto-Check Schedule</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="schedule-type">Frequency</label>
            <select id="schedule-type">
              <option value="daily" ${s==="daily"?"selected":""}>Daily</option>
              <option value="weekly" ${s==="weekly"?"selected":""}>Weekly</option>
            </select>
          </div>
          <div class="form-group" id="schedule-day-group" style="${s==="weekly"?"":"display:none"}">
            <label for="schedule-day">Day of Week</label>
            <select id="schedule-day">
              <option value="monday" ${a==="monday"?"selected":""}>Monday</option>
              <option value="tuesday" ${a==="tuesday"?"selected":""}>Tuesday</option>
              <option value="wednesday" ${a==="wednesday"?"selected":""}>Wednesday</option>
              <option value="thursday" ${a==="thursday"?"selected":""}>Thursday</option>
              <option value="friday" ${a==="friday"?"selected":""}>Friday</option>
              <option value="saturday" ${a==="saturday"?"selected":""}>Saturday</option>
              <option value="sunday" ${a==="sunday"?"selected":""}>Sunday</option>
            </select>
          </div>
          <div class="form-group">
            <label for="schedule-time">Time</label>
            <input type="time" id="schedule-time" value="${n}">
          </div>
          <div class="form-group">
            <label class="toggle-label" style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
              <input type="checkbox" id="auto-download-toggle" ${r?"checked":""} style="width: 18px; height: 18px;">
              <span>Auto-download new chapters</span>
            </label>
          </div>
        </div>
        <div class="modal-footer">
          ${t?'<button class="btn btn-danger" id="disable-schedule-btn" style="margin-right:auto;">Disable</button>':""}
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-primary" id="save-schedule-btn">${t?"Save":"Enable & Save"}</button>
        </div>
      </div>
    </div>
  `}function Rs(){var q;if(L.loading)return`
      ${ve()}
      <div class="container">
        <div class="loading-center"><div class="loading-spinner"></div></div>
      </div>
    `;const e=L.manga;if(!e)return`
      ${ve()}
      <div class="container">
        <div class="empty-state">
          <h2>Manga not found</h2>
          <button class="btn btn-primary" id="back-btn">← Back to Library</button>
        </div>
      </div>
    `;const t=e.alias||e.title,s=e.chapters||[],a=new Set(e.downloadedChapters||[]),n=new Set(e.readChapters||[]),r=new Set(s.map(E=>E.number)).size,i=new Set(e.excludedChapters||[]),c=new Set(e.deletedChapterUrls||[]),l=e.volumes||[],d=new Set;l.forEach(E=>{(E.chapters||[]).forEach(k=>d.add(k))});let p;L.filter==="hidden"?p=s.filter(E=>i.has(E.number)||c.has(E.url)):p=s.filter(E=>!i.has(E.number)&&!c.has(E.url));const u=p.filter(E=>!d.has(E.number));let m=[];if(L.activeVolume){const E=new Set(L.activeVolume.chapters||[]);m=p.filter(k=>E.has(k.number))}else m=u;const b=new Map;m.forEach(E=>{b.has(E.number)||b.set(E.number,[]),b.get(E.number).push(E)});let g=Array.from(b.entries()).sort((E,k)=>E[0]-k[0]);L.filter==="downloaded"?g=g.filter(([E])=>a.has(E)):L.filter==="not-downloaded"?g=g.filter(([E])=>!a.has(E)):L.filter==="main"?g=g.filter(([E])=>Number.isInteger(E)):L.filter==="extra"&&(g=g.filter(([E])=>!Number.isInteger(E)));const y=Math.max(1,Math.ceil(g.length/xt));L.currentPage>=y&&(L.currentPage=Math.max(0,y-1));const C=L.currentPage*xt,x=[...g.slice(C,C+xt)].reverse(),I=b.size,P=[...b.keys()].filter(E=>a.has(E)).length;n.size;let w="";if(L.activeVolume){const E=L.activeVolume;let k=null;E.local_cover?k=`/api/public/covers/${e.id}/${encodeURIComponent(E.local_cover.split(/[/\\]/).pop())}`:E.cover&&(k=E.cover),w=`
      ${ve()}
      <div class="container">
        <div class="manga-detail">
          <div class="manga-detail-header">
            <div class="manga-detail-cover">
              ${k?`<img src="${k}" alt="${E.name}">`:be("book")}
            </div>
            <div class="manga-detail-info">
              <div class="meta-item" style="margin-bottom: 8px;">
                <a href="#/manga/${e.id}" class="text-muted" style="text-decoration:none;">← ${t}</a>
              </div>
              <h1>${Xe(E.name)}</h1>
              <div class="manga-detail-meta">
                ${E.kind==="release"?`<span class="meta-item">${E.source==="torrent"?"Torrent":"Archive"} release · ${E.pageCount} pages</span>${E.releaseName?`<span class="meta-item text-muted" title="${it(E.releaseName)}">${Xe(E.releaseName)}</span>`:""}`:""}
                <span class="meta-item">${I} Chapters</span>
                ${P>0?`<span class="meta-item downloaded">${P} Downloaded</span>`:""}
              </div>
               <div class="manga-detail-actions">
                 ${E.kind==="release"?`<button class="btn btn-primary" id="read-volume-btn" data-vol-id="${E.id}">${f("play")} Read volume</button>`:""}
                 <button class="btn btn-secondary" onclick="window.location.hash='#/manga/${e.id}'">Back to Manga</button>
                 <button class="btn btn-secondary" id="manage-chapters-btn">${L.manageChapters?"Done Managing":`${f("plus")} Add Chapters`}</button>
                 <button class="btn btn-secondary" id="edit-vol-btn" data-vol-id="${E.id}">${f("pencil")} Edit Volume</button>
               </div>
            </div>
          </div>
      `}else{const E=e.localCover?`/api/public/covers/${e.id}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover;w=`
        ${ve()}
        <div class="container">
          <div class="manga-detail">
            <div class="manga-detail-header">
              <div class="manga-detail-cover">
                ${E?`<img src="${E}" alt="${t}">`:be("book")}
              </div>
              <div class="manga-detail-info">
                <h1>${t}</h1>
                <div class="manga-detail-meta">
                  <span class="meta-item accent" id="source-label" style="cursor: pointer;" title="Click to change source">${e.website||"Local"}</span>
                  <span class="meta-item" title="${r} distinct chapters across ${((q=e.chapters)==null?void 0:q.length)||0} version rows">${r} Chapters</span>
                  ${a.size>0?`<span class="meta-item downloaded">${a.size} Downloaded</span>`:""}
                  ${n.size>0?`<span class="meta-item">${n.size} Read</span>`:""}
                </div>
                ${(e.artists||[]).length>0||(e.categories||[]).length>0?`
                <div class="manga-artists" style="margin-top: 8px;">
                  ${(e.artists||[]).length>0?`
                    <span class="meta-label">Author:</span>
                    ${e.artists.map(k=>`<a href="#//" class="artist-link" data-artist="${k}">${k}</a>`).join(", ")}
                  `:""}
                  ${(e.categories||[]).length>0?`
                    <span class="meta-label" style="margin-left: ${(e.artists||[]).length>0?"16px":"0"};">Tags:</span>
                    ${e.categories.map(k=>`<span class="tag">${k}</span>`).join("")}
                  `:""}
                </div>
                `:""}
                <div class="manga-detail-actions">
                  <button class="btn btn-primary" id="continue-btn">
                    ${f("play")} ${e.lastReadChapter?"Continue":"Start"} Reading
                  </button>
              <button class="btn btn-secondary" id="download-all-btn">
                ${f("download")} Download All
              </button>
              <button class="btn btn-secondary" id="refresh-btn">${f("refresh-cw")} Refresh</button>
              ${e.website!=="Local"?`<button class="btn btn-secondary" id="quick-check-btn">${f("zap")} Quick Check</button>`:""}
              ${e.website==="Local"?`<button class="btn btn-secondary" id="scan-folder-btn">${f("folder")} Scan Folder</button>`:""}
              <button class="btn btn-secondary " id="auto-offline-btn" title="Auto-save new chapters offline for reading without internet">
                ${f("wifi-off")} Auto-Offline
              </button>
              <button class="btn btn-secondary" id="edit-btn">${f("pencil")} Edit</button>
              ${Z.canDownload?`<button class="btn btn-secondary" id="find-volumes-btn" title="Search the torrent indexers for volume releases of this title">${f("package")} Find volumes</button>`:""}
              ${Z.canDownload?`<button class="btn btn-secondary" id="import-folder-btn" title="Import a release that is already on disk (torrent folder), without downloading it again">${f("folder")} Import from folder</button>`:""}
              <button class="btn btn-secondary" id="anilist-track-btn" style="display:none;">${f("link")} Track</button>
              ${(e.volumes||[]).length===0?'<button class="btn btn-secondary" id="add-volume-btn">+ Add Volume</button>':""}
              ${Fo(e)}
            </div>
            ${e.description?`<p class="manga-description">${e.description}</p>`:""}
            ${L.cbzFiles.length>0?`
            <div class="cbz-section" style="margin-top: 16px; padding: 12px; background: var(--bg-secondary); border-radius: 8px;">
              <h3 style="margin: 0 0 12px 0;">${f("package")} CBZ Files (${L.cbzFiles.length})</h3>
              <div class="cbz-list">
                ${L.cbzFiles.map(k=>`
                  <div class="cbz-item" style="display: flex; align-items: center; justify-content: space-between; padding: 8px; background: var(--bg-primary); border-radius: 4px; margin-bottom: 8px;">
                    <div>
                      <div style="font-weight: bold;">${k.name}</div>
                      <div style="font-size: 12px; color: var(--text-secondary);">
                        ${k.chapterNumber?`Chapter ${k.chapterNumber}`:"Unknown chapter"}
                        ${k.isExtracted?` | ${f("check")} Extracted`:""}
                      </div>
                    </div>
                    <button class="btn btn-small ${k.isExtracted?"btn-secondary":"btn-primary"}" 
                            data-cbz-path="${encodeURIComponent(k.path)}" 
                            data-cbz-chapter="${k.chapterNumber||1}"
                            data-cbz-extracted="${k.isExtracted}">
                      ${k.isExtracted?"Re-Extract":"Extract"}
                    </button>
                  </div>
                `).join("")}
              </div>
            </div>
            `:""}
          </div>
        </div>
      `}return`
    ${w}
        
        ${L.activeVolume?L.manageChapters?Ko(e,u):"":Yo(e,a)}
        
        <div class="chapter-section">
          <div class="chapter-header">
            <h2>Chapters</h2>
            <div class="chapter-filters">
              <button class="filter-btn ${L.filter==="all"?"active":""}" data-filter="all">
                All (${b.size})
              </button>
              <button class="filter-btn ${L.filter==="downloaded"?"active":""}" data-filter="downloaded">
                Downloaded (${P})
              </button>
              <button class="filter-btn ${L.filter==="not-downloaded"?"active":""}" data-filter="not-downloaded">
                Not DL'd
              </button>
              <button class="filter-btn ${L.filter==="hidden"?"active":""}" data-filter="hidden">
                Hidden
              </button>
              ${!L.activeVolume&&Z.canEdit?`
              <button class="filter-btn merge-mode-btn ${L.mergeMode?"active":""}" id="merge-mode-btn" title="Combine downloaded chapters into one, e.g. 12.1 + 12.2 + 12.3 into chapter 12">
                ${f("link")} Combine
              </button>`:""}
            </div>
          </div>

          ${L.mergeMode?Qo(e):""}

          ${y>1?va(y):""}
          
          <div class="chapter-list">
            ${x.map(([E,k])=>Wo(E,k,a,n,e)).join("")}
          </div>
          
          ${y>1?va(y):""}
        </div>
      ${zo()}
    </div>
  `}function Uo(){const e=L.manga;if(!e)return"";const t=e.alias||e.title;return`
    <div class="modal" id="delete-manga-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content" style="max-width: 420px;">
        <div class="modal-header">
          <h2>${f("trash-2")} Delete Manga</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <p>Are you sure you want to delete <strong>${t}</strong> from your library?</p>
          <p class="text-muted" style="font-size: 0.85em;">This cannot be undone.</p>
          <div class="form-group" style="margin-top: 12px;">
            <label class="toggle-label" style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
              <input type="checkbox" id="delete-files-toggle" style="width: 18px; height: 18px;">
              <span>Also delete downloaded files from disk</span>
            </label>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-danger" id="confirm-delete-manga-btn">Delete</button>
        </div>
      </div>
    </div>
  `}function Ho(){const e=L.manga;return e?`
    <div class="modal" id="migrate-source-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content" style="max-width: 700px;">
        <div class="modal-header">
          <h2>${f("refresh-cw")} Change Source</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <p>Current source: <strong>${e.website||"Local"}</strong></p>
          <p class="text-muted" style="font-size: 0.85em; margin-bottom: 12px;">Search for the manga on a different source, or paste a URL directly.</p>
          
          <!-- Search Section -->
          <div class="form-group">
            <label>Search for Manga</label>
            <div style="display: flex; gap: 8px;">
              <input type="text" id="migrate-search-input" placeholder="Search manga title..." value="${e.alias||e.title}" style="flex: 1;">
              <select id="migrate-search-scraper" style="width: 150px;">
                <option value="comix.li">comix.li</option>
              </select>
              <button class="btn btn-secondary" id="migrate-search-btn">${f("search")} Search</button>
            </div>
          </div>
          
          <!-- Search Results -->
          <div id="migrate-search-results" style="max-height: 300px; overflow-y: auto; margin-bottom: 12px; display: none;">
            <div id="migrate-results-grid" class="library-grid" style="grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px;"></div>
          </div>
          <div id="migrate-search-loading" style="display: none; text-align: center; padding: 20px;">
            <div class="loading-spinner"></div>
            <p class="text-muted" style="margin-top: 8px;">Searching...</p>
          </div>
          
          <hr style="border-color: var(--border-color); margin: 12px 0;">
          
          <!-- URL Input Section -->
          <div class="form-group">
            <label for="migrate-url-input">Manga URL</label>
            <input type="url" id="migrate-url-input" placeholder="https://..." style="width: 100%;">
          </div>
          <p class="text-muted" style="font-size: 0.8em;">Current URL: <a href="${e.url}" target="_blank" rel="noopener noreferrer" style="word-break:break-all; color: var(--accent-primary); text-decoration: underline;">${e.url}</a></p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-primary" id="confirm-migrate-btn">Migrate Source</button>
        </div>
      </div>
    </div>
  `:""}function Vo(){const e=L.manga;return e?`
    <div class="modal" id="anilist-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content" style="max-width: 600px;">
        <div class="modal-header">
          <h2>${f("link")} AniList Tracking</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <!-- Tracked View (populated by renderAnilistModalView) -->
          <div id="anilist-tracked-view" style="display: none;"></div>

          <!-- Search View -->
          <div id="anilist-search-view">
            <p class="text-muted" style="font-size: 0.85em; margin-bottom: 12px;">Search AniList for this manga to sync reading progress.</p>

            <!-- Search Section -->
            <div class="form-group">
              <label>Search AniList</label>
              <div style="display: flex; gap: 8px;">
                <input type="text" id="anilist-search-input" placeholder="Search AniList..." value="${e.alias||e.title}" style="flex: 1;">
                <button class="btn btn-secondary" id="anilist-search-btn">${f("search")} Search</button>
              </div>
            </div>

            <!-- Search Results -->
            <div id="anilist-search-results" style="max-height: 350px; overflow-y: auto; display: none;">
              <div id="anilist-results-list"></div>
            </div>
            <div id="anilist-search-loading" style="display: none; text-align: center; padding: 20px;">
              <div class="loading-spinner"></div>
              <p class="text-muted" style="margin-top: 8px;">Searching...</p>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary modal-close-btn">Close</button>
        </div>
      </div>
    </div>
  `:""}async function ts(){var s,a;const e=document.getElementById("anilist-track-btn"),t=L.manga;if(t)try{const n=await v.anilistStatus();if(!(n!=null&&n.configured)||!(n!=null&&n.connected)||((s=L.manga)==null?void 0:s.id)!==t.id){e&&(e.style.display="none");return}const{mapping:r}=await v.anilistGetMapping(t.id);if(((a=L.manga)==null?void 0:a.id)!==t.id)return;e&&(e.style.display="",e.style.borderColor=r?"var(--accent-primary)":"",e.innerHTML=r?`${f("check")} Tracked`:`${f("link")} Track`,e.title=r?`Linked to ${r.anilist_title}`:"Link this manga to AniList"),jo(r,t)}catch(n){console.warn("Failed to load AniList state:",n),e&&(e.style.display="none")}}function jo(e,t){var c,l,d,p;const s=document.getElementById("anilist-tracked-view"),a=document.getElementById("anilist-search-view");if(!s||!a)return;if(!e){s.style.display="none",s.innerHTML="",a.style.display="";return}a.style.display="none",s.style.display="",s.innerHTML=`
    <div style="margin-bottom: 12px;">
      <strong>${e.anilist_title}</strong>
      <div class="text-muted" style="font-size: 0.85em;">
        ${[e.media_format,e.chapters_total!=null?`${e.chapters_total} chapters`:null].filter(Boolean).join(" • ")}
      </div>
      ${e.last_pushed_progress!=null?`<div class="text-muted" style="font-size: 0.8em;">Last synced: ch. ${e.last_pushed_progress}</div>`:""}
    </div>
    <div class="anilist-progress" id="anilist-progress">
      <div class="text-muted" style="font-size: 0.85em;" id="anilist-progress-info">Loading progress…</div>
      <form class="anilist-progress-form" id="anilist-progress-form">
        <label for="anilist-progress-input">Set chapter</label>
        <input type="number" id="anilist-progress-input" min="0" step="1" placeholder="e.g. 120">
        <button type="submit" class="btn btn-small btn-primary">Save to AniList</button>
      </form>
      <div class="text-muted" style="font-size: 0.8em;">Read volumes or elsewhere? Set the chapter you are at; reading chapters here keeps syncing from there.</div>
    </div>
    <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; margin-bottom: 12px;">
      <input type="checkbox" id="anilist-sync-toggle" ${e.sync_enabled==1?"checked":""}> Sync progress
    </label>
    <div style="display: flex; gap: 8px;">
      <button class="btn btn-small btn-secondary" id="anilist-relink-btn">Change</button>
      <button class="btn btn-small btn-danger" id="anilist-unlink-btn">Unlink</button>
    </div>
  `;const n=document.getElementById("anilist-progress-info"),r=document.getElementById("anilist-progress-input"),i=async()=>{try{const u=await v.anilistGetProgress(t.id),m=[`AniList: ${u.anilist!=null?`ch. ${u.anilist}`:"not on your list yet"}`,`read here: ${u.local?`ch. ${u.local}`:"nothing"}`,u.chaptersTotal?`of ${u.chaptersTotal}`:""].filter(Boolean);n.textContent=m.join(" · "),r&&!r.value&&(r.value=u.anilist??u.local??"")}catch(u){n.textContent=`Could not read progress: ${u.message}`}};i(),(c=document.getElementById("anilist-progress-form"))==null||c.addEventListener("submit",async u=>{u.preventDefault();const m=parseInt(r.value,10);if(!Number.isFinite(m)||m<0){h("Enter a chapter number","error");return}const b=u.currentTarget.querySelector("button");b.disabled=!0;try{const g=await v.anilistSetProgress(t.id,m);h(`AniList set to chapter ${g.progress}${g.markedReadUpTo?`; chapters up to ${g.markedReadUpTo} marked read here`:""}`,"success"),await i(),g.markedReadUpTo&&(await se(t.id),W([t.id]))}catch(g){h("Failed to set progress: "+g.message,"error")}finally{b.disabled=!1}}),(l=document.getElementById("anilist-sync-toggle"))==null||l.addEventListener("change",async u=>{try{await v.anilistSetSyncEnabled(t.id,u.target.checked),h(u.target.checked?"AniList sync enabled":"AniList sync disabled","success")}catch(m){u.target.checked=!u.target.checked,h("Failed to update sync: "+m.message,"error")}}),(d=document.getElementById("anilist-relink-btn"))==null||d.addEventListener("click",()=>{s.style.display="none",a.style.display=""}),(p=document.getElementById("anilist-unlink-btn"))==null||p.addEventListener("click",async()=>{if(await re(`Unlink "${e.anilist_title}" from AniList?`))try{await v.anilistUnmap(t.id),h("Unlinked from AniList","success"),ts()}catch(u){h("Failed to unlink: "+u.message,"error")}})}function zo(){var t,s;const e=L.manga;return`
    ${e?Oo(e):""}
    ${wi()}
    ${Uo()}
    ${Ho()}
    ${Vo()}

    <!-- Edit Manga Modal -->
    <div class="modal" id="edit-manga-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>${f("pencil")} Edit Manga</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <datalist id="artist-list"></datalist>
          <datalist id="category-list"></datalist>
          <div class="form-group">
            <label for="edit-alias-input">Display Name (Alias)</label>
            <input type="text" id="edit-alias-input" placeholder="Custom display name..." value="${(e==null?void 0:e.alias)||""}">
          </div>
          <div class="form-group">
            <label for="edit-artist-input">Author/Artist</label>
            <input type="text" id="edit-artist-input" list="artist-list" placeholder="Author or artist name..." value="${((t=e==null?void 0:e.artists)==null?void 0:t.join(", "))||""}">
          </div>
          <div class="form-group">
            <label for="edit-categories-input">Tags/Categories (comma separated)</label>
            <input type="text" id="edit-categories-input" list="category-list" placeholder="tag1, tag2, tag3..." value="${((s=e==null?void 0:e.categories)==null?void 0:s.join(", "))||""}">
          </div>
          <div class="form-group">
            <label>Cover Image</label>
            <div id="cover-preview" style="width: 100px; height: 150px; background: var(--bg-secondary); border-radius: 4px; margin-bottom: 8px; overflow: hidden;">
              ${e!=null&&e.localCover?`<img src="/api/public/covers/${e.id}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}" style="width: 100%; height: 100%; object-fit: cover;">`:""}
            </div>
            <button type="button" class="btn btn-small btn-secondary" id="change-cover-btn">Change Cover</button>
          </div>
          <p class="text-muted" style="font-size: 0.8em;">Original title: ${(e==null?void 0:e.title)||""}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-danger" id="delete-manga-btn" style="margin-right:auto;">${f("trash-2")} Delete</button>
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-primary" id="save-manga-btn">Save</button>
        </div>
      </div>
    </div>

    <!-- Download All Modal -->
    <div class="modal" id="download-all-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>Download Options</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <p style="margin-bottom: 15px;">How would you like to download missing chapters?</p>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; padding: 10px; border: 1px solid var(--border-color); border-radius: 4px;">
              <input type="radio" name="download-version-mode" value="single" checked style="width: 16px; height: 16px;">
              <div>
                <strong style="display: block;">1 Version Per Chapter</strong>
                <span class="text-muted" style="font-size: 0.85em;">Only downloads the primary version for each chapter.</span>
              </div>
            </label>
            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; padding: 10px; border: 1px solid var(--border-color); border-radius: 4px;">
              <input type="radio" name="download-version-mode" value="all" style="width: 16px; height: 16px;">
              <div>
                <strong style="display: block;">All Versions</strong>
                <span class="text-muted" style="font-size: 0.85em;">Downloads every available translation/version for missing chapters.</span>
              </div>
            </label>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-primary" id="confirm-download-all-btn">Download</button>
        </div>
      </div>
    </div>

    <!-- Edit Volume Modal -->
    <div class="modal" id="edit-volume-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>Edit Volume</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="volume-name-input">Volume Name</label>
            <input type="text" id="volume-name-input" placeholder="e.g. Volume 1">
          </div>
          <div class="form-group">
            <label>Cover Image</label>
            <div style="display:flex; gap:10px;">
                <button class="btn btn-secondary" id="vol-cover-upload-btn">Upload</button>
                <button class="btn btn-primary" id="vol-cover-selector-btn">Select from Chapter</button>
            </div>
             <p class="text-muted" style="font-size:0.8em; margin-top:5px;">
                You can also set the main series cover using the "Select from Chapter" tool.
            </p>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-danger" id="delete-volume-btn" style="margin-right:auto;">Delete Volume</button>
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-primary" id="save-volume-btn">Save Changes</button>
        </div>
      </div>
    </div>

    <!-- Cover Selector Modal -->
    <div class="modal" id="cover-selector-modal" style="z-index: 210;">
      <div class="modal-overlay"></div>
      <div class="modal-content" style="max-width: 800px;">
        <div class="modal-header">
          <h2>Select Cover Image</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body" style="height: 60vh; display:flex; flex-direction:column;">
          <div class="form-group">
            <label>Select Chapter</label>
            <select id="cover-chapter-select" style="width:100%"></select>
          </div>
          <div id="cover-images-grid" style="flex:1; overflow-y:auto; display:grid; grid-template-columns:repeat(auto-fill, minmax(100px, 1fr)); gap:10px; padding:10px; background:var(--bg-secondary); border-radius:var(--radius-sm);">
            <div class="loading-center"><div class="loading-spinner"></div></div>
          </div>
           <div class="form-group" style="margin-top:10px;">
             <label>Apply To:</label>
             <div style="display:flex; gap:15px; align-items:center;">
                <label style="display:inline-flex; align-items:center; gap:5px; margin:0;">
                    <input type="radio" name="cover-target" value="volume" checked> Volume
                </label>
                <label style="display:inline-flex; align-items:center; gap:5px; margin:0;">
                    <input type="radio" name="cover-target" value="manga"> Main Series
                </label>
             </div>
           </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
        </div>
      </div>
    </div>
  `}function En(e,t){if(t.length===0)return"";const s=Math.min(...t),a=Math.floor(s);return!(e.chapters||[]).some(r=>r.number===a)||t.includes(a)?a:s}function Qo(e){const t=[...L.mergeSelection].sort((a,n)=>a-n),s=En(e,t);return`
    <div class="merge-bar" id="merge-bar">
      <div class="merge-bar-text">
        <strong>Combine chapters</strong>
        <span id="merge-picked">${t.length?`Picked in page order: ${t.map(a=>`Ch. ${a}`).join(", ")}`:"Tick the downloaded chapters to combine (pages follow chapter order)."}</span>
      </div>
      <div class="merge-bar-fields">
        <label>Into chapter <input type="number" step="any" min="0" id="merge-target" value="${s}"></label>
        <label>Title <input type="text" id="merge-title" value="${s!==""?`Chapter ${s}`:""}" placeholder="Chapter ${s||"N"}"></label>
        <label class="merge-check"><input type="checkbox" id="merge-delete-sources"> Remove the original folders</label>
        <button class="btn btn-primary btn-sm" id="merge-submit" ${t.length?"":"disabled"}>Combine</button>
        <button class="btn btn-secondary btn-sm" id="merge-cancel">Cancel</button>
      </div>
    </div>
  `}function Wo(e,t,s,a,n){var S,M,D,N,U,G,J,oe;const r=s.has(e),i=a.has(e),c=!Number.isInteger(e),l=((S=n.mergedChapters)==null?void 0:S[e])||null,d=((M=n.downloadedVersions)==null?void 0:M[e])||[],p=new Set(n.deletedChapterUrls||[]),u=t.filter(_=>L.filter==="hidden"?!0:!p.has(_.url)),m=!!L.activeVolume,b=n.chapterSettings||{},g=m?!0:!!((D=b[e])!=null&&D.locked);let y=u;if(m||g){const _=u.filter(Q=>Array.isArray(d)?d.includes(Q.url):d===Q.url);y=_.length>0?_:u}y.sort((_,Q)=>{const X=Array.isArray(d)?d.includes(_.url):d===_.url;return((Array.isArray(d)?d.includes(Q.url):d===Q.url)?1:0)-(X?1:0)});const C=((N=n.chapterFolders)==null?void 0:N[e])||[],$=C.filter(_=>!_.url),x=C.reduce((_,Q)=>Math.max(_,Q.imageCount),0),I=_=>_.imageCount<3||x>=6&&_.imageCount<x/2,P=_=>C.find(Q=>Q.url===_)||null,w=C.filter(_=>_.url&&I(_)),q=y.length>1||$.length>0,E=(U=y[0])!=null&&U.url?encodeURIComponent(y[0].url):null,k=["chapter-item",r?"downloaded":"",i?"read":"",c?"extra":""].filter(Boolean).join(" "),T=Array.isArray(d)?d:d?[d]:[],B=T.length,F=P((G=y[0])==null?void 0:G.url)||C.find(_=>_.url)||C[0]||null,V=F?F.imageCount:((J=n.downloadedPageCounts)==null?void 0:J[e])??null,ee=r&&V!==null?`<button class="chapter-pages-pill ${F&&I(F)?"warn":""}" data-action="pages" data-num="${e}" ${F!=null&&F.url?`data-url="${encodeURIComponent(F.url)}"`:""} title="${V} pages - view and edit them">${f("images")} ${V}</button>`:"",z=q?`
    <div class="versions-dropdown hidden" id="versions-${e}">
      ${y.map(_=>{const Q=encodeURIComponent(_.url),X=T.includes(_.url),ne=_.url.startsWith("local://"),me=_.title&&_.title!==`Chapter ${e}`?_.title:"",He=me||_.releaseGroup||"Version",ht=[me&&_.releaseGroup?_.releaseGroup:"",Go(_.uploadedAt)].filter(Boolean).join(" · ");return`
          <div class="version-row ${X?"downloaded":""}"
               data-version-url="${Q}" data-num="${e}">
            <span class="version-title" style="cursor: pointer; flex: 1;" title="${it(_.url)}">${Xe(He)}${ne?' <span class="badge badge-local" style="background: var(--color-info, #2196f3); color: white; font-size: 0.65em; padding: 1px 5px; border-radius: 3px; margin-left: 6px; vertical-align: middle;">Local</span>':""}${ht?`<span class="version-meta">${Xe(ht)}</span>`:""}${(()=>{const Ge=X?P(_.url):null;if(!Ge)return"";const mt=I(Ge);return`<span class="version-meta version-pages ${mt?"warn":""}" title="${it(Ge.folder)}">${Ge.imageCount} pages${mt?" - incomplete?":""}</span>`})()}</span>
            <div class="version-actions">
              ${X?`<button class="btn-icon small success" data-action="read-version" data-num="${e}" data-url="${Q}">${f("play",{title:"Read"})}</button>
                   ${B>1?`<button class="btn-icon small" data-action="keep-version" data-num="${e}" data-url="${Q}" title="Keep only this version (delete the other ${B-1})">${f("check",{title:"Keep only this version"})}</button>`:""}
                   <button class="btn-icon small danger" data-action="delete-version" data-num="${e}" data-url="${Q}">${f("trash-2",{title:"Delete version"})}</button>`:`<button class="btn-icon small" data-action="download-version" data-num="${e}" data-url="${Q}">${f("download",{title:"Download"})}</button>`}
              ${p.has(_.url)?`<button class="btn-icon small warning" data-action="restore-version" data-num="${e}" data-url="${Q}" title="Restore Version">${f("undo-2",{title:"Restore version"})}</button>`:`<button class="btn-icon small" data-action="hide-version" data-num="${e}" data-url="${Q}" title="Hide Version">${f("eye-off",{title:"Hide version"})}</button>`}
            </div>
          </div>
        `}).join("")}
      ${$.map(_=>`
          <div class="version-row orphan" data-num="${e}">
            <span class="version-title" title="${it(_.folder)}">Leftover folder on disk<span class="version-meta">${Xe(_.folder)} · ${_.imageCount} pages</span></span>
            <div class="version-actions">
              <button class="btn-icon small danger" data-action="delete-folder" data-num="${e}" data-folder="${encodeURIComponent(_.folder)}">${f("trash-2",{title:"Delete this folder from disk"})}</button>
            </div>
          </div>`).join("")}
    </div>
  `:"",ae=(n.excludedChapters||[]).includes(e),O=L.mergeMode&&r&&!ae&&!l;return`
    <div class="chapter-group" data-chapter="${e}">
      <div class="${k}" data-num="${e}" style="${ae?"opacity: 0.7":""}">
        ${L.mergeMode?`<input type="checkbox" class="merge-pick" data-num="${e}" ${L.mergeSelection.has(e)?"checked":""} ${O?"":"disabled"} title="${O?"Combine this chapter":l?"Already a combined chapter":"Only downloaded chapters can be combined"}">`:""}
        <span class="chapter-number">Ch. ${e}</span>
        <span class="chapter-title">
          ${y[0]?y[0].title!==`Chapter ${e}`?y[0].title:"":t[0].title}
          ${ae?'<span class="badge badge-warning" style="margin-left:8px; font-size:0.7em">Excluded</span>':""}
          ${w.length?`<span class="badge badge-warning" style="margin-left:8px; font-size:0.7em" title="A downloaded version of this chapter has only ${w[0].imageCount} pages">${w[0].imageCount} pages</span>`:""}
          ${$.length?`<span class="badge badge-warning" style="margin-left:8px; font-size:0.7em" title="${$.length} folder(s) on disk not linked to any downloaded version - open the versions list to delete">${$.length} leftover folder${$.length>1?"s":""}</span>`:""}
        </span>
        ${l?`<span class="chapter-tag merged" title="Combined from ${l.sources.map(_=>`Ch. ${_}`).join(", ")}">Combined</span>`:c?'<span class="chapter-tag">Extra</span>':""}
        <div class="chapter-actions">
          ${ee}
          ${l&&!ae?`<button class="btn-icon small" data-action="split-chapter" data-num="${e}" title="Split back into ${l.sources.map(_=>`Ch. ${_}`).join(", ")}">${f("scissors",{title:"Split"})}</button>`:""}
          ${ae?`<button class="btn-icon small warning" data-action="restore-chapter" data-num="${e}" title="Restore Chapter">${f("undo-2",{title:"Restore chapter"})}</button>`:m?`<div style="display: flex; align-items: center; gap: 4px;">
            <span style="opacity: 0.5; font-size: 0.8em">Vol</span>
            ${L.manageChapters?`<button class="btn-icon small danger remove-from-vol-btn" data-num="${e}" title="Remove from Volume">×</button>`:""}
          </div>`:`<button class="btn-icon small lock-btn ${g?"locked":""}"
                        data-action="lock" data-num="${e}"
                        title="${g?"Unlock":"Lock"}">
                  ${g?f("lock",{title:"Locked"}):f("lock-open",{title:"Unlocked"})}
                </button>`}
          ${!ae&&E?p.has((oe=y[0])==null?void 0:oe.url)?`<button class="btn-icon small warning" data-action="unhide-chapter" data-num="${e}" data-url="${E}" title="Unhide Chapter">${f("undo-2",{title:"Unhide chapter"})}</button>`:`<button class="btn-icon small" data-action="hide-chapter" data-num="${e}" data-url="${E}" title="Hide Chapter">${f("eye-off",{title:"Hide chapter"})}</button>`:""}
          <button class="btn-icon small ${i?"success":"muted"}"
                  data-action="read" data-num="${e}"
                  title="${i?"Mark unread":"Mark read"}">
            ${i?f("eye",{title:"Read"}):f("circle",{title:"Unread"})}
          </button>
          ${r?`<button class="btn-icon small danger" data-action="delete-chapter" data-num="${e}" data-url="${E}" title="Delete Files">${f("trash-2",{title:"Delete files"})}</button>
         <button class="btn-icon small ${L.offlineChapters.has(e)?"success":""}" data-action="offline-save" data-num="${e}" title="${L.offlineChapters.has(e)?"Remove offline copy":"Save for offline reading"}">
           ${L.offlineChapters.has(e)?f("wifi-off",{title:"Available offline"}):f("hard-drive",{title:"Save offline"})}
         </button>`:`<button class="btn-icon small ${r?"success":""}"
              data-action="download" data-num="${e}"
              title="${r?"Downloaded":"Download"}">
          ${r?f("check",{title:"Downloaded"}):f("download",{title:"Download"})}
        </button>`}
          ${q?`
            <button class="btn-icon small versions-btn" data-action="versions" data-num="${e}" title="${u.length} versions, ${B} downloaded">
              ${B>1?`${B}/`:""}${u.length} ${f("chevron-down")}
            </button>
          `:""}
        </div>
      </div>
      ${z}
    </div>
  `}function Go(e){if(!e)return"";const t=new Date(e);return isNaN(t.getTime())?String(e).slice(0,10):t.toISOString().slice(0,10)}function Xe(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function it(e){return Xe(e).replace(/"/g,"&quot;")}function va(e){return`
    <div class="chapter-pagination">
      <button class="btn btn-icon" data-page="first" ${L.currentPage===0?"disabled":""}>«</button>
      <button class="btn btn-icon" data-page="prev" ${L.currentPage===0?"disabled":""}>‹</button>
      <span class="pagination-info">Page ${L.currentPage+1} of ${e}</span>
      <button class="btn btn-icon" data-page="next" ${L.currentPage>=e-1?"disabled":""}>›</button>
      <button class="btn btn-icon" data-page="last" ${L.currentPage>=e-1?"disabled":""}>»</button>
    </div>
  `}function Ko(e,t){return t.length===0?`
      <div class="available-chapters-section">
        <div class="section-header">
          <h2>Available Chapters</h2>
        </div>
        <div class="empty-state-lite">All chapters are already assigned to volumes.</div>
      </div>
    `:`
    <div class="available-chapters-section">
      <div class="section-header">
        <h2>Available Chapters</h2>
        <p class="text-muted" style="font-size: 0.9em; margin-bottom: 12px;">These chapters are not assigned to any volume yet.</p>
      </div>
      <div class="available-chapters-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px;">
        ${[...new Set(t.map(a=>a.number))].sort((a,n)=>a-n).map(a=>`
          <div class="available-chapter-item" style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background: var(--bg-secondary); border-radius: var(--radius-sm);">
            <span style="font-weight: 500;">Ch. ${a}</span>
            <button class="btn btn-small btn-primary add-to-vol-btn" data-num="${a}">Add</button>
          </div>
        `).join("")}
      </div>
    </div>
  `}function Yo(e,t){var i;const s=e.volumes||[];if(s.length===0)return"";const a=s.map(c=>{const l=c.chapters||[],d=l.filter(u=>t.has(u)).length,p=c.kind==="release";return`
      <div class="volume-card${p?" volume-release":""}" data-volume-id="${c.id}" title="${p?it(`Volume release · ${c.pageCount} pages${c.releaseName?` · ${c.releaseName}`:""}`):`${l.length} chapters`}">
        <div class="volume-cover">
          ${c.cover?`<img src="${c.cover}" alt="${it(c.name)}">`:be("book")}
          <div class="volume-badges">
            ${p?`<span class="badge badge-release">${c.pageCount} pages</span>${l.length?`<span class="badge badge-chapters">${l.length} ch</span>`:""}`:`<span class="badge badge-chapters">${l.length} ch</span>${d>0?`<span class="badge badge-downloaded">${d}</span>`:""}`}
          </div>
          ${p?`<button class="volume-read-btn" data-read-volume="${c.id}" title="Read this volume">${f("play",{title:"Read"})}</button>`:""}
        </div>
        <div class="volume-info">
          <div class="volume-name">${Xe(c.name)}</div>
          <div class="volume-kind">${p?`${c.source==="torrent"?"Torrent":"Archive"} release`:"Chapter collection"}</div>
        </div>
      </div>
    `}).join(""),n=L.volumesCollapsed,r=s.reduce((c,l)=>c+(l.chapters||[]).filter(d=>t.has(d)).length,0);return`
    <div class="volumes-section${n?" collapsed":""}">
      <div class="volumes-header">
        <button class="volumes-toggle" id="volumes-toggle-btn"
                aria-expanded="${!n}" aria-controls="volumes-grid"
                title="${n?"Expand volumes":"Collapse volumes"}">
          ${f(n?"chevron-down":"chevron-up")}
          <h2>Volumes</h2>
          <span class="volumes-count">${s.length}</span>
          ${n&&r>0?`<span class="badge badge-downloaded">${r} downloaded</span>`:""}
        </button>
        <div class="volumes-actions">
          <button class="btn btn-secondary btn-icon volumes-action-btn" id="manage-volumes-btn"
                  title="Manage volumes: rename, renumber, reorder or delete" aria-label="Manage volumes">${f("settings")}</button>
          <button class="btn btn-secondary btn-icon volumes-action-btn volumes-add-btn" id="add-volume-btn"
                  title="Add a volume" aria-label="Add volume">${f("circle-plus")}</button>
        </div>
      </div>
      <div class="volumes-grid" id="volumes-grid">
        ${a||(((i=e.chapters)==null?void 0:i.length)>0?'<div class="empty-state-lite">No volumes yet. Create one to organize your chapters!</div>':"")}
      </div>
    </div>
  `}function Jo(){var n,r,i,c,l,d,p,u,m,b,g,y,C,$,x,I,P,w,q,E,k,T,B,F,V,ee,z,ae,O;const e=document.getElementById("app"),t=L.manga;if(!t)return;(n=document.getElementById("back-btn"))==null||n.addEventListener("click",()=>H.go("/")),(r=document.getElementById("back-library-btn"))==null||r.addEventListener("click",()=>H.go("/")),e.querySelectorAll(".artist-link").forEach(S=>{S.addEventListener("click",async M=>{M.preventDefault();const D=S.dataset.artist;if(!D)return;localStorage.setItem("library_search",D),localStorage.removeItem("library_artist_filter");let N=null;try{const U=t.website;if(U&&U!=="Local"){const J=(window._scrapersList||(window._scrapersList=(await v.get("/scrapers/list")).scrapers)||[]).find(oe=>oe.name===U);J&&J.supportsBrowse&&(N=U)}}catch{}N?(localStorage.setItem("library_search_author",D),localStorage.setItem("library_search_author_source",N)):(localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source")),H.go("/")})}),(i=document.getElementById("continue-btn"))==null||i.addEventListener("click",()=>{un(t.id)}),(c=document.getElementById("download-all-btn"))==null||c.addEventListener("click",()=>{const S=document.getElementById("download-all-modal");S&&S.classList.add("open")}),(l=document.getElementById("confirm-download-all-btn"))==null||l.addEventListener("click",async()=>{var S;try{h("Queueing downloads...","info");const M=document.getElementsByName("download-version-mode");let D="single";for(const U of M)U.checked&&(D=U.value);(S=document.getElementById("download-all-modal"))==null||S.classList.remove("open");const N=await v.post(`/bookmarks/${t.id}/download`,{all:!0,versionMode:D});N.chaptersCount>0?h(`Download queued: ${N.chaptersCount} versions`,"success"):h("Already have these chapters downloaded","info")}catch(M){h("Failed to download: "+M.message,"error")}}),(d=document.getElementById("check-updates-btn"))==null||d.addEventListener("click",async()=>{try{h("Checking for updates...","info"),await v.post(`/bookmarks/${t.id}/quick-check`),h("Check complete!","success")}catch(S){h("Check failed: "+S.message,"error")}}),(p=document.getElementById("schedule-btn"))==null||p.addEventListener("click",()=>{const S=document.getElementById("schedule-modal");S&&S.classList.add("open")}),(u=document.getElementById("schedule-type"))==null||u.addEventListener("change",S=>{const M=document.getElementById("schedule-day-group");M&&(M.style.display=S.target.value==="weekly"?"":"none")}),(m=document.getElementById("save-schedule-btn"))==null||m.addEventListener("click",async()=>{var S;try{const M=document.getElementById("schedule-type").value,D=document.getElementById("schedule-day").value,N=document.getElementById("schedule-time").value,U=document.getElementById("auto-download-toggle").checked;await v.updateAutoCheckSchedule(t.id,{enabled:!0,schedule:M,day:D,time:N,autoDownload:U}),L.manga.checkSchedule=M,L.manga.checkDay=D,L.manga.checkTime=N,L.manga.autoDownload=U,(S=document.getElementById("schedule-modal"))==null||S.classList.remove("open"),W([t.id]),h("Schedule updated","success")}catch(M){h("Failed to save schedule: "+M.message,"error")}}),(b=document.getElementById("disable-schedule-btn"))==null||b.addEventListener("click",async()=>{var S;try{await v.toggleAutoCheck(t.id,!1),L.manga.autoCheck=!1,L.manga.checkSchedule=null,L.manga.checkDay=null,L.manga.checkTime=null,L.manga.nextCheck=null,(S=document.getElementById("schedule-modal"))==null||S.classList.remove("open"),W([t.id]),h("Auto-check disabled","success")}catch(M){h("Failed to disable: "+M.message,"error")}}),(g=document.getElementById("refresh-btn"))==null||g.addEventListener("click",async()=>{const S=document.getElementById("refresh-btn");try{S.disabled=!0,S.innerHTML=`${f("loader",{spin:!0})} Checking...`,h("Checking for updates...","info"),await v.post(`/bookmarks/${t.id}/check`),await se(t.id),W([t.id]),h("Check complete!","success")}catch(M){h("Check failed: "+M.message,"error"),S&&(S.disabled=!1,S.innerHTML=`${f("refresh-cw")} Refresh`)}}),(y=document.getElementById("scan-folder-btn"))==null||y.addEventListener("click",async()=>{var M,D;const S=document.getElementById("scan-folder-btn");try{S.disabled=!0,S.innerHTML=`${f("loader",{spin:!0})} Scanning...`,h("Scanning folder...","info");const N=await v.scanBookmark(t.id);await se(t.id),W([t.id]);const U=((M=N.addedChapters)==null?void 0:M.length)||0,G=((D=N.removedChapters)==null?void 0:D.length)||0;U>0||G>0?h(`Scan complete: ${U} added, ${G} removed`,"success"):h("Scan complete: No changes","info")}catch(N){h("Scan failed: "+N.message,"error")}finally{S&&(S.disabled=!1,S.innerHTML=`${f("folder")} Scan Folder`)}}),document.querySelectorAll("[data-cbz-path]").forEach(S=>{S.addEventListener("click",async()=>{const M=decodeURIComponent(S.dataset.cbzPath),D=parseInt(S.dataset.cbzChapter)||1,N=S.dataset.cbzExtracted==="true",U=await ja("Chapter number for the extracted pages",{value:String(D),type:"number"});if(!U)return;const G=parseFloat(U);if(isNaN(G)){h("Invalid chapter number","error");return}try{S.disabled=!0,S.textContent="Extracting...",h("Extracting CBZ...","info"),await v.extractCbz(t.id,M,G,{forceReExtract:N}),h("CBZ extracted successfully!","success"),await se(t.id),W([t.id])}catch(J){h("Extract failed: "+J.message,"error")}finally{S.disabled=!1,S.textContent=N?"Re-Extract":"Extract"}})}),(C=document.getElementById("edit-btn"))==null||C.addEventListener("click",async()=>{const S=document.getElementById("edit-manga-modal");if(S){document.getElementById("edit-alias-input").value=t.alias||"",window._selectedCoverPath=null;try{const[M,D]=await Promise.all([v.getAllArtists(),v.getAllCategories()]),N=document.getElementById("artist-list"),U=document.getElementById("category-list");window._allArtists=M,window._allCategories=D,N&&(N.innerHTML=M.map(oe=>`<option value="${oe}">`).join("")),U&&(U.innerHTML=D.map(oe=>`<option value="${oe}">`).join(""));const G=document.getElementById("edit-artist-input"),J=document.getElementById("edit-categories-input");G==null||G.addEventListener("input",()=>{const oe=G.value.toLowerCase(),_=G.value.lastIndexOf(","),Q=G.value.substring(_+1).trim().toLowerCase();if(Q.length>0&&window._allArtists){const X=window._allArtists.filter(ne=>ne.toLowerCase().includes(Q));if(N&&X.length>0){const ne=_>=0?G.value.substring(0,_+1)+" ":"";N.innerHTML=X.map(me=>`<option value="${ne}${me}">`).join("")}}}),J==null||J.addEventListener("input",()=>{const oe=J.value.lastIndexOf(","),_=J.value.substring(oe+1).trim().toLowerCase();if(_.length>0&&window._allCategories){const Q=window._allCategories.filter(X=>X.toLowerCase().includes(_));if(U&&Q.length>0){const X=oe>=0?J.value.substring(0,oe+1)+" ":"";U.innerHTML=Q.map(ne=>`<option value="${X}${ne}">`).join("")}}})}catch(M){console.error("Failed to load artists/categories:",M)}S.classList.add("open")}}),($=document.getElementById("save-manga-btn"))==null||$.addEventListener("click",async()=>{var S;try{const M=document.getElementById("edit-alias-input").value.trim(),D=document.getElementById("edit-artist-input").value.trim(),N=document.getElementById("edit-categories-input").value.trim(),U=D?D.split(",").map(J=>J.trim()).filter(J=>J):[],G=N?N.split(",").map(J=>J.trim()).filter(J=>J):[];await v.updateBookmark(t.id,{alias:M||null}),await v.setBookmarkArtists(t.id,U),await v.setBookmarkCategories(t.id,G),window._selectedCoverPath&&await v.setBookmarkCoverFromImage(t.id,window._selectedCoverPath),L.manga.alias=M||null,L.manga.artists=U,L.manga.categories=G,(S=document.getElementById("edit-manga-modal"))==null||S.classList.remove("open"),W([t.id]),h("Manga updated","success")}catch(M){h("Failed to update: "+M.message,"error")}}),(x=document.getElementById("change-cover-btn"))==null||x.addEventListener("click",async()=>{try{h("Loading images...","info");const S=await v.getFolderImages(t.id);if(S.length===0){h("No images found in manga folder","warning");return}const M=document.createElement("div");M.id="cover-select-modal",M.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:10000;display:flex;align-items:center;justify-content:center;",M.innerHTML=`
        <div style="background:var(--bg-primary);border-radius:8px;padding:24px;max-width:600px;width:90%;max-height:80vh;overflow-y:auto;">
          <h3 style="margin:0 0 16px 0;">Select Cover Image</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:8px;">
            ${S.slice(0,50).map(D=>`
              <div class="cover-option" data-path="${D.path}" style="cursor:pointer;border:2px solid transparent;border-radius:4px;overflow:hidden;">
                <img src="/api/proxy-image?path=${encodeURIComponent(D.path)}" style="width:100%;aspect-ratio:2/3;object-fit:cover;">
              </div>
            `).join("")}
          </div>
          ${S.length>50?`<p style="margin:8px 0 0 0;color:var(--text-secondary);">Showing first 50 of ${S.length} images</p>`:""}
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button class="btn btn-secondary" id="close-cover-modal">Cancel</button>
          </div>
        </div>
      `,document.body.appendChild(M),document.getElementById("close-cover-modal").addEventListener("click",()=>M.remove()),M.addEventListener("click",D=>{D.target===M&&M.remove()}),M.querySelectorAll(".cover-option").forEach(D=>{D.addEventListener("click",()=>{window._selectedCoverPath=D.dataset.path;const N=document.getElementById("cover-preview");N&&(N.innerHTML=`<img src="/api/proxy-image?path=${encodeURIComponent(window._selectedCoverPath)}" style="width:100%;height:100%;object-fit:cover;">`),M.remove(),h("Cover selected","success")})})}catch(S){h("Failed to load images: "+S.message,"error")}}),(I=document.getElementById("delete-manga-btn"))==null||I.addEventListener("click",()=>{const S=document.getElementById("delete-manga-modal");S&&S.classList.add("open")}),(P=document.getElementById("confirm-delete-manga-btn"))==null||P.addEventListener("click",async()=>{var M,D;const S=((M=document.getElementById("delete-files-toggle"))==null?void 0:M.checked)||!1;try{await v.deleteBookmark(t.id,S),(D=document.getElementById("delete-manga-modal"))==null||D.classList.remove("open"),h("Manga deleted","success"),H.go("/")}catch(N){h("Failed to delete: "+N.message,"error")}}),(w=document.getElementById("quick-check-btn"))==null||w.addEventListener("click",async()=>{const S=document.getElementById("quick-check-btn");try{S.disabled=!0,S.innerHTML=`${f("loader",{spin:!0})} Checking...`,h("Quick checking for updates...","info");const M=await v.post(`/bookmarks/${t.id}/quick-check`);await se(t.id),W([t.id]),M.newChaptersCount>0?h(`Found ${M.newChaptersCount} new chapter(s)!`,"success"):h("No new chapters found","info")}catch(M){h("Quick check failed: "+M.message,"error")}finally{S&&(S.disabled=!1,S.innerHTML=`${f("zap")} Quick Check`)}}),(q=document.getElementById("source-label"))==null||q.addEventListener("click",async()=>{const S=document.getElementById("migrate-source-modal");if(S){S.classList.add("open");const M=document.getElementById("migrate-search-scraper");if(M&&M.options.length<=1)try{const D=await v.get("/scrapers/list");if(D.success){const N=D.scrapers.filter(U=>U.supportsSearch);M.innerHTML='<option value="all">All Sources</option>'+N.map(U=>`<option value="${U.name}">${U.name}</option>`).join(""),M.value="all"}}catch(D){console.warn("Failed to load scrapers:",D)}}});const s=async()=>{var G,J,oe;const S=(J=(G=document.getElementById("migrate-search-input"))==null?void 0:G.value)==null?void 0:J.trim(),M=(oe=document.getElementById("migrate-search-scraper"))==null?void 0:oe.value;if(!S)return;const D=document.getElementById("migrate-search-loading"),N=document.getElementById("migrate-search-results"),U=document.getElementById("migrate-results-grid");D.style.display="block",N.style.display="none";try{const Q=(await v.get(`/scrapers/search?q=${encodeURIComponent(S)}&scraper=${encodeURIComponent(M)}`)).results||[];Q.length===0?U.innerHTML='<p class="text-muted" style="text-align: center; padding: 20px;">No results found</p>':(U.innerHTML=Q.map(X=>{var me;const ne=(me=X.cover)!=null&&me.startsWith("/covers/")?X.cover:X.cover?`/api/scrapers/proxy-cover?url=${encodeURIComponent(X.cover)}`:"";return`
            <div class="manga-card migrate-result-card" data-url="${X.url}" style="cursor: pointer; font-size: 0.85em;">
              <div class="manga-card-cover" style="height: 150px;">
                ${ne?Me(ne,"Cover",{kind:"series",self:!0}):be("series")}
                ${X.chapterCount?`<div class="manga-card-badges"><span class="badge badge-chapters">${X.chapterCount} ch</span></div>`:""}
              </div>
              <div class="manga-card-title" title="${X.title}" style="font-size: 0.8rem; padding: 4px;">${X.title}</div>
            </div>
          `}).join(""),U.querySelectorAll(".migrate-result-card").forEach(X=>{X.addEventListener("click",()=>{var me;const ne=X.dataset.url;document.getElementById("migrate-url-input").value=ne,U.querySelectorAll(".migrate-result-card").forEach(He=>He.style.outline=""),X.style.outline="2px solid var(--color-primary)",h(`Selected: ${(me=X.querySelector(".manga-card-title"))==null?void 0:me.textContent}`,"info")})})),D.style.display="none",N.style.display="block"}catch(_){D.style.display="none",h("Search failed: "+_.message,"error")}};(E=document.getElementById("migrate-search-btn"))==null||E.addEventListener("click",s),(k=document.getElementById("migrate-search-input"))==null||k.addEventListener("keydown",S=>{S.key==="Enter"&&s()}),(T=document.getElementById("confirm-migrate-btn"))==null||T.addEventListener("click",async()=>{var D,N,U;const S=(N=(D=document.getElementById("migrate-url-input"))==null?void 0:D.value)==null?void 0:N.trim();if(!S){h("Please enter a URL","warning");return}const M=document.getElementById("confirm-migrate-btn");try{M.disabled=!0,M.textContent="Migrating...",h("Migrating source...","info");const G=await v.migrateSource(t.id,S);h(`Migrated! ${G.migratedChapters} chapters preserved as local`,"success"),h("Running full check on new source...","info"),await v.post(`/bookmarks/${t.id}/check`),(U=document.getElementById("migrate-source-modal"))==null||U.classList.remove("open"),await se(t.id),W([t.id]),h("Source migration complete!","success")}catch(G){h("Migration failed: "+G.message,"error")}finally{M&&(M.disabled=!1,M.textContent="Migrate Source")}}),(B=document.getElementById("anilist-track-btn"))==null||B.addEventListener("click",()=>{var S;(S=document.getElementById("anilist-modal"))==null||S.classList.add("open"),ts()});const a=async()=>{var U,G;const S=(G=(U=document.getElementById("anilist-search-input"))==null?void 0:U.value)==null?void 0:G.trim();if(!S)return;const M=document.getElementById("anilist-search-loading"),D=document.getElementById("anilist-search-results"),N=document.getElementById("anilist-results-list");M.style.display="block",D.style.display="none";try{const oe=(await v.anilistSearch(S)).results||[];oe.length===0?N.innerHTML='<p class="text-muted" style="text-align: center; padding: 20px;">No results found</p>':(N.innerHTML=oe.map(_=>{var ne,me,He,ht,Ge,mt,na;const Q=((ne=_.title)==null?void 0:ne.romaji)||((me=_.title)==null?void 0:me.english)||((He=_.title)==null?void 0:He.native)||"Unknown",X=(ht=_.title)!=null&&ht.english&&_.title.english!==Q?_.title.english:(Ge=_.title)!=null&&Ge.native&&_.title.native!==Q?_.title.native:"";return`
            <div style="display: flex; gap: 10px; align-items: center; padding: 8px; border: 1px solid var(--border-color); border-radius: 6px; margin-bottom: 8px;">
              ${(mt=_.coverImage)!=null&&mt.medium?`<img src="${_.coverImage.medium}" alt="" style="width: 48px; height: 68px; object-fit: cover; border-radius: 4px; flex-shrink: 0;">`:""}
              <div style="flex: 1; min-width: 0;">
                <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${Q}"><strong>${Q}</strong></div>
                <div class="text-muted" style="font-size: 0.8em;">
                  ${[X,_.format,(na=_.startDate)==null?void 0:na.year,`${_.chapters??"?"} ch`].filter(Boolean).join(" • ")}
                </div>
              </div>
              <button class="btn btn-small btn-primary anilist-link-result-btn" data-id="${_.id}" data-title="${Q.replace(/"/g,"&quot;")}">Link</button>
            </div>
          `}).join(""),N.querySelectorAll(".anilist-link-result-btn").forEach(_=>{_.addEventListener("click",async()=>{var Q,X;try{_.disabled=!0,_.textContent="Linking...";const ne=await v.anilistMap(t.id,Number(_.dataset.id)),me=((Q=ne.mapping)==null?void 0:Q.anilist_title)||_.dataset.title,He=(X=ne.pull)!=null&&X.markedUpTo?` — pulled progress up to ch. ${ne.pull.markedUpTo}`:"";h(`Linked to AniList: ${me}${He}`,"success"),ts()}catch(ne){_.disabled=!1,_.textContent="Link",h("Failed to link: "+ne.message,"error")}})})),M.style.display="none",D.style.display="block"}catch(J){M.style.display="none",h("AniList search failed: "+J.message,"error")}};(F=document.getElementById("anilist-search-btn"))==null||F.addEventListener("click",a),(V=document.getElementById("anilist-search-input"))==null||V.addEventListener("keydown",S=>{S.key==="Enter"&&a()}),e.querySelectorAll(".filter-btn[data-filter]").forEach(S=>{S.addEventListener("click",()=>{L.filter=S.dataset.filter,L.currentPage=0,W([t.id])})}),gi(e,t),e.querySelectorAll("[data-page]").forEach(S=>{S.addEventListener("click",()=>{const M=S.dataset.page,D=Math.ceil(L.manga.chapters.length/xt);switch(M){case"first":L.currentPage=0;break;case"prev":L.currentPage=Math.max(0,L.currentPage-1);break;case"next":L.currentPage=Math.min(D-1,L.currentPage+1);break;case"last":L.currentPage=D-1;break}W([t.id])})}),e.querySelectorAll(".chapter-item").forEach(S=>{S.addEventListener("click",M=>{var U;if(M.target.closest(".chapter-actions"))return;const D=parseFloat(S.dataset.num);if((t.downloadedChapters||[]).includes(D)){const G=((U=t.downloadedVersions)==null?void 0:U[D])||[],J=Array.isArray(G)?G[0]:G;J?H.go(`/read/${t.id}/${D}?version=${encodeURIComponent(J)}`):H.go(`/read/${t.id}/${D}`)}else h("Chapter not downloaded","info")})}),e.querySelectorAll("[data-action]").forEach(S=>{S.addEventListener("click",async M=>{var G;M.stopPropagation();const D=S.dataset.action,N=parseFloat(S.dataset.num),U=S.dataset.url?decodeURIComponent(S.dataset.url):null;switch(D){case"lock":await Xo(N);break;case"read":await si(N);break;case"download":await ai(N);break;case"versions":ni(N);break;case"pages":{const J=t.chapters.filter(_=>_.number===N),oe=_=>{const Q=J.find(ne=>ne.url===_);return Q&&((Q.title&&Q.title!==`Chapter ${N}`?Q.title:"")||Q.releaseGroup)||null};Bo({mangaId:t.id,num:N,title:oe(U)||"",versions:(((G=t.chapterFolders)==null?void 0:G[N])||[]).map(_=>({..._,label:oe(_.url)})),versionUrl:U,onChanged:async()=>{await se(t.id),W([t.id])}});break}case"read-version":H.go(`/read/${t.id}/${N}?version=${encodeURIComponent(U)}`);break;case"download-version":await ii(N,U);break;case"delete-version":await li(N,U);break;case"keep-version":await oi(N,U);break;case"delete-folder":await ri(N,decodeURIComponent(S.dataset.folder||""));break;case"hide-version":await ci(N,U);break;case"restore-version":await di(N,U);break;case"restore-chapter":await ui(N);break;case"delete-chapter":await pi(N,U);break;case"hide-chapter":await hi(N,U);break;case"unhide-chapter":await mi(N,U);break;case"split-chapter":await vi(N);break}})}),e.querySelectorAll('[data-action="read"], [data-action="hide-chapter"], [data-action="delete-chapter"]').forEach(S=>{ei(S,()=>ti(S.dataset.action,parseFloat(S.dataset.num)))}),e.querySelectorAll(".version-row .version-title").forEach(S=>{S.addEventListener("click",M=>{M.stopPropagation();const D=S.closest(".version-row"),N=parseFloat(D.dataset.num),U=D.dataset.versionUrl?decodeURIComponent(D.dataset.versionUrl):null;D.classList.contains("downloaded")&&U?H.go(`/read/${t.id}/${N}?version=${encodeURIComponent(U)}`):h("Version not downloaded yet","info")})}),e.querySelectorAll(".volume-card").forEach(S=>{S.addEventListener("click",()=>{const M=S.dataset.volumeId;H.go(`/manga/${t.id}/volume/${M}`)})}),e.querySelectorAll("[data-read-volume]").forEach(S=>{S.addEventListener("click",M=>{M.stopPropagation(),H.go(`/read/${t.id}/volume/${S.dataset.readVolume}`)})}),(ee=e.querySelector("#read-volume-btn"))==null||ee.addEventListener("click",S=>{H.go(`/read/${t.id}/volume/${S.currentTarget.dataset.volId}`)}),(z=e.querySelector("#import-folder-btn"))==null||z.addEventListener("click",()=>{Po({bookmarkId:t.id,bookmarkTitle:t.alias||t.title,onImported:async()=>{await se(t.id),W([t.id])}})}),(ae=e.querySelector("#find-volumes-btn"))==null||ae.addEventListener("click",()=>{mn({query:t.alias||t.title,bookmarkId:t.id,bookmarkTitle:t.alias||t.title})}),(O=e.querySelector("#manage-volumes-btn"))==null||O.addEventListener("click",()=>{Do(t,{onChanged:async()=>{await se(t.id),W([t.id])}})}),$i(e),Ue(),K.subscribeToManga(t.id)}async function Xo(e){var n;const t=L.manga,s=((n=t.chapterSettings)==null?void 0:n[e])||{},a=!s.locked;try{a?await v.lockChapter(t.id,e):await v.unlockChapter(t.id,e),t.chapterSettings||(t.chapterSettings={}),t.chapterSettings[e]={...s,locked:a},h(a?"Chapter locked":"Chapter unlocked","success"),W([t.id])}catch(r){h("Failed: "+r.message,"error")}}const Zo=550;function ei(e,t){let s=null,a=!1;const n=()=>{clearTimeout(s),s=null,e.classList.remove("pressing")};e.addEventListener("pointerdown",r=>{r.button!==void 0&&r.button!==0||(a=!1,n(),e.classList.add("pressing"),s=setTimeout(()=>{a=!0,e.classList.remove("pressing"),t()},Zo))}),e.addEventListener("pointerup",n),e.addEventListener("pointerleave",n),e.addEventListener("pointercancel",n),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("click",r=>{a&&(a=!1,r.preventDefault(),r.stopImmediatePropagation())},!0)}async function ti(e,t){const s=L.manga;if(!s||!Number.isFinite(t))return;const a=`chapter ${t}`,n=(r,i)=>`${r} ${i}${r===1?"":"s"}`;try{if(e==="read"){if(!await re(`Mark every chapter up to ${a} as read?`))return;await v.markChaptersReadUpTo(s.id,t),h(`Marked read up to ${a}`,"success")}else if(e==="hide-chapter"){if(!await re(`Hide every chapter up to ${a}? Their downloaded files are removed too. Locked chapters and chapters in a volume stay.`,{danger:!0}))return;const r=await v.bulkHideChapters(s.id,t);h(`Hid ${n(r.hidden,"chapter version")}${r.skipped?`, ${r.skipped} protected`:""}`,"success")}else if(e==="delete-chapter"){const r=await re(`Delete the downloaded files of every chapter up to ${a}? Locked chapters stay.`,{danger:!0,option:`Also hide those chapters, up to ${a}`});if(!r.ok)return;const i=r.option,c=await v.bulkDeleteChapters(s.id,t,i);h(`Deleted ${n(c.deleted,"chapter")}${i?`, hid ${c.hidden}`:""}${c.skipped?`, ${c.skipped} skipped`:""}`,"success")}else return;await se(s.id),W([s.id])}catch(r){h("Failed: "+r.message,"error")}}async function si(e){const t=L.manga,s=new Set(t.readChapters||[]),a=s.has(e);try{await v.post(`/bookmarks/${t.id}/chapters/${e}/read`,{isRead:!a}),a?s.delete(e):s.add(e),t.readChapters=[...s],h(a?"Marked unread":"Marked read","success"),W([t.id])}catch(n){h("Failed: "+n.message,"error")}}async function ai(e){const t=L.manga,s=new Set(t.deletedChapterUrls||[]),a=(t.chapters||[]).find(n=>n.number===e&&!s.has(n.url));try{h(`Downloading chapter ${e}...`,"info");let n;a?n=await v.post(`/bookmarks/${t.id}/download-version`,{chapterNumber:e,url:a.url}):n=await v.post(`/bookmarks/${t.id}/download`,{chapters:[e]}),h("Download queued!","success"),Sn(n==null?void 0:n.taskId,`Chapter ${e}`)}catch(n){h("Failed: "+n.message,"error")}}function ni(e){document.querySelectorAll(".versions-dropdown").forEach(s=>{s.id!==`versions-${e}`&&s.classList.add("hidden")});const t=document.getElementById(`versions-${e}`);t&&t.classList.toggle("hidden")}async function ri(e,t){const s=L.manga;if(t&&await re(`Delete the folder "${t}" from disk?`,{danger:!0}))try{await v.deleteChapterFolder(s.id,e,t),h("Folder deleted","success"),await se(s.id),W([s.id])}catch(a){h("Failed: "+a.message,"error")}}function Sn(e,t){var r;if(!e)return;const s=(r=L.manga)==null?void 0:r.id,a=Date.now(),n=async()=>{var p,u;if(Date.now()-a>30*60*1e3)return;let i;try{i=await v.getDownloadProgress(e)}catch{return}if(!i)return;if(!["complete","error","cancelled"].includes(i.status)){setTimeout(n,3e3);return}const l=i.errors||[],d=(i.completedChapters||[]).length>0&&i.status!=="error";i.status==="cancelled"?h(`${t}: download cancelled`,"info"):d?l.length?h(`${t} downloaded with problems: ${l[0].error}`,"warning"):h(`${t} downloaded${i.pages?` (${i.pages} pages)`:""}`,"success"):h(`${t} failed: ${((p=l[0])==null?void 0:p.error)||"unknown error"}`,"error"),((u=L.manga)==null?void 0:u.id)===s&&window.location.hash.startsWith(`#/manga/${s}`)&&(await se(s),W([s]))};setTimeout(n,3e3)}async function oi(e,t){var c;const s=L.manga,a=((c=s.downloadedVersions)==null?void 0:c[e])||[],r=(Array.isArray(a)?a:[a]).filter(l=>l&&l!==t);if(r.length===0){h("This is the only downloaded version","info");return}if(!await re(`Delete the other ${r.length} downloaded version${r.length>1?"s":""} of chapter ${e}?`,{danger:!0}))return;let i=0;for(const l of r)try{await v.request(`/bookmarks/${s.id}/chapters`,{method:"DELETE",body:JSON.stringify({chapterNumber:e,url:l})})}catch(d){i++,h("Failed to delete a version: "+d.message,"error")}i===0&&h("Other versions deleted","success"),await se(s.id),W([s.id])}async function ii(e,t){const s=L.manga;try{h("Downloading version...","info");const a=await v.post(`/bookmarks/${s.id}/download-version`,{chapterNumber:e,url:t});h("Download queued!","success"),Sn(a==null?void 0:a.taskId,`Chapter ${e}`)}catch(a){h("Failed: "+a.message,"error")}}async function li(e,t){const s=L.manga;try{await v.request(`/bookmarks/${s.id}/chapters`,{method:"DELETE",body:JSON.stringify({chapterNumber:e,url:t})}),h("Version deleted","success"),await se(s.id),W([s.id])}catch(a){h("Failed: "+a.message,"error")}}async function ci(e,t){const s=L.manga;try{await v.hideVersion(s.id,e,t),h("Version hidden","success"),await se(s.id),W([s.id])}catch(a){h("Failed: "+a.message,"error")}}async function di(e,t){const s=L.manga;try{await v.unhideVersion(s.id,e,t),h("Version restored","success"),await se(s.id),W([s.id])}catch(a){h("Failed to restore version: "+a.message,"error")}}async function ui(e){const t=L.manga;try{await v.unexcludeChapter(t.id,e),h("Chapter restored","success"),await se(t.id),W([t.id])}catch(s){h("Failed to restore chapter: "+s.message,"error")}}async function pi(e,t){const s=L.manga;if(await re("Delete this chapter's files from disk?",{danger:!0}))try{await v.request(`/bookmarks/${s.id}/chapters`,{method:"DELETE",body:JSON.stringify({chapterNumber:e,url:t})}),h("Chapter files deleted","success"),await se(s.id),W([s.id])}catch(a){h("Failed to delete: "+a.message,"error")}}async function hi(e,t){const s=L.manga;if(await re("Hide this chapter? It will be moved to the Hidden filter."))try{await v.hideVersion(s.id,e,t),h("Chapter hidden","success"),await se(s.id),W([s.id])}catch(a){h("Failed to hide chapter: "+a.message,"error")}}async function mi(e,t){const s=L.manga;try{await v.unhideVersion(s.id,e,t),h("Chapter unhidden","success"),await se(s.id),W([s.id])}catch(a){h("Failed to unhide chapter: "+a.message,"error")}}function gi(e,t){var r,i;const s=e.querySelector("#merge-mode-btn");if(s&&s.addEventListener("click",()=>{L.mergeMode=!L.mergeMode,L.mergeSelection=new Set,L.mergeTargetTouched=!1,L.mergeTitleTouched=!1,W([t.id])}),!L.mergeMode)return;e.querySelectorAll(".merge-pick").forEach(c=>{c.addEventListener("click",l=>l.stopPropagation()),c.addEventListener("change",l=>{l.stopPropagation();const d=parseFloat(c.dataset.num);c.checked?L.mergeSelection.add(d):L.mergeSelection.delete(d),fi(t)})});const a=e.querySelector("#merge-target"),n=e.querySelector("#merge-title");a==null||a.addEventListener("input",()=>{L.mergeTargetTouched=!0,!L.mergeTitleTouched&&n&&(n.value=a.value!==""?`Chapter ${a.value}`:"")}),n==null||n.addEventListener("input",()=>{L.mergeTitleTouched=!0}),(r=e.querySelector("#merge-cancel"))==null||r.addEventListener("click",()=>{L.mergeMode=!1,L.mergeSelection=new Set,W([t.id])}),(i=e.querySelector("#merge-submit"))==null||i.addEventListener("click",async()=>{var m;const c=[...L.mergeSelection].sort((b,g)=>b-g),l=parseFloat(a==null?void 0:a.value);if(c.length===0)return h("Tick the chapters to combine first","info");if(!Number.isFinite(l))return h("Give the combined chapter a number","error");const d=(n==null?void 0:n.value.trim())||`Chapter ${l}`,p=!!((m=e.querySelector("#merge-delete-sources"))!=null&&m.checked);if(p&&!await re(`Remove the original folders of ${c.map(b=>`Ch. ${b}`).join(", ")} after combining? Splitting later will need them downloaded again.`,{danger:!0}))return;const u=e.querySelector("#merge-submit");u.disabled=!0,u.textContent="Combining…";try{const b=await v.mergeChapters(t.id,{sources:c,target:l,title:d,deleteSources:p});h(`Chapter ${b.target}: ${b.pageCount} pages from ${c.length} chapter${c.length===1?"":"s"}`,"success"),L.mergeMode=!1,L.mergeSelection=new Set,await se(t.id),W([t.id])}catch(b){h("Combine failed: "+b.message,"error"),u.disabled=!1,u.textContent="Combine"}})}function fi(e){const t=[...L.mergeSelection].sort((c,l)=>c-l),s=document.getElementById("merge-picked");s&&(s.textContent=t.length?`Picked in page order: ${t.map(c=>`Ch. ${c}`).join(", ")}`:"Tick the downloaded chapters to combine (pages follow chapter order).");const a=document.getElementById("merge-submit");a&&(a.disabled=t.length===0);const n=En(e,t),r=document.getElementById("merge-target"),i=document.getElementById("merge-title");r&&!L.mergeTargetTouched&&(r.value=n),i&&!L.mergeTitleTouched&&(i.value=n!==""?`Chapter ${n}`:"")}async function vi(e){var r;const t=L.manga,s=(r=t==null?void 0:t.mergedChapters)==null?void 0:r[e];if(!s)return;const a=s.sources.map(i=>`Ch. ${i}`).join(", "),n=s.sources.includes(e)?` Chapter ${e}'s own pages were folded into the combined folder, so it will need downloading again.`:"";if(await re(`Split chapter ${e} back into ${a}? The combined folder is deleted; the other originals come back as they are on disk.${n}`,{danger:!0}))try{await v.unmergeChapter(t.id,e),h(`Chapter ${e} split into ${a}`,"success"),await se(t.id),W([t.id])}catch(i){h("Split failed: "+i.message,"error")}}async function se(e){try{const[t,s]=await Promise.all([v.getBookmark(e),Z.isDemo?Promise.resolve([]):$e.loadCategories()]);if(L.manga=t,L.categories=s,L.loading=!1,L.volumesCollapsed=No(t),t.website==="Local")try{const r=await v.getCbzFiles(e);L.cbzFiles=r||[]}catch(r){console.error("Failed to load CBZ files:",r),L.cbzFiles=[]}else L.cbzFiles=[];const a=new Set((t.chapters||[]).map(r=>r.number)).size,n=Math.ceil(a/xt);L.currentPage=Math.max(0,n-1),L.activeVolumeId?L.activeVolume=(t.volumes||[]).find(r=>r.id===L.activeVolumeId):L.activeVolume=null}catch{h("Failed to load manga","error"),L.loading=!1}}async function W(e=[]){const[t,s,a]=e;if(!t){H.go("/");return}L.activeVolumeId=s==="volume"?a:null;const n=document.getElementById("app");!L.manga||L.manga.id!==t?(L.loading=!0,L.manga=null,n.innerHTML=Rs(),await se(t)):L.activeVolumeId?L.activeVolume=(L.manga.volumes||[]).find(r=>r.id===L.activeVolumeId):L.activeVolume=null,n.innerHTML=Rs(),Jo(),ts()}function yi(){L.manga&&K.unsubscribeFromManga(L.manga.id),L.manga=null,L.loading=!0}const bi={mount:W,unmount:yi,render:Rs};function wi(){return`
    <div class="modal" id="add-volume-modal">
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h2>${f("package")} Add New Volume</h2>
          <button class="modal-close">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="add-volume-name-input">Volume Name</label>
            <input type="text" id="add-volume-name-input" placeholder="e.g. Volume 1">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-primary" id="add-volume-submit-btn">Create Volume</button>
        </div>
      </div>
    </div>
  `}function $i(e){const t=L.manga;if(!t)return;const s=e.querySelector("#volumes-toggle-btn");s&&s.addEventListener("click",()=>{L.volumesCollapsed=!L.volumesCollapsed,localStorage.setItem(kn(t.id),L.volumesCollapsed?"1":"0");const y=e.querySelector(".volumes-section");y==null||y.classList.toggle("collapsed",L.volumesCollapsed),s.setAttribute("aria-expanded",String(!L.volumesCollapsed)),s.title=L.volumesCollapsed?"Expand volumes":"Collapse volumes";const C=s.querySelector("svg");C&&(C.outerHTML=f(L.volumesCollapsed?"chevron-down":"chevron-up"))});const a=e.querySelector("#add-volume-btn"),n=e.querySelector("#add-volume-modal"),r=e.querySelector("#add-volume-submit-btn");a&&n&&a.addEventListener("click",()=>{n.classList.add("open"),e.querySelector("#add-volume-name-input").focus()}),n==null||n.querySelectorAll(".modal-close, .modal-close-btn, .modal-overlay").forEach(y=>{y.addEventListener("click",()=>n.classList.remove("open"))}),r&&r.addEventListener("click",async()=>{const y=e.querySelector("#add-volume-name-input").value.trim();if(!y)return h("Please enter a volume name","error");try{r.disabled=!0,r.textContent="Creating...",await v.createVolume(t.id,y),h("Volume created successfully!","success"),n.classList.remove("open"),e.querySelector("#add-volume-name-input").value="",await se(t.id),W([t.id])}catch(C){h("Failed to create volume: "+C.message,"error")}finally{r.disabled=!1,r.textContent="Create Volume"}});const i=e.querySelector("#manage-chapters-btn");i&&i.addEventListener("click",()=>{L.manageChapters=!L.manageChapters,W([t.id,"volume",L.activeVolumeId])}),e.querySelectorAll(".add-to-vol-btn").forEach(y=>{y.addEventListener("click",async()=>{const C=parseFloat(y.dataset.num),$=L.activeVolume;if($)try{y.disabled=!0,y.textContent="...";const x=$.chapters||[];if(x.includes(C))return;const I=[...x,C].sort((P,w)=>P-w);await v.updateVolumeChapters(t.id,$.id,I),h(`Chapter ${C} added to volume`,"success"),await se(t.id),W([t.id,"volume",$.id])}catch(x){h("Failed to add chapter: "+x.message,"error"),y.disabled=!1,y.textContent="Add"}})}),e.querySelectorAll(".remove-from-vol-btn").forEach(y=>{y.addEventListener("click",async C=>{C.stopPropagation();const $=parseFloat(y.dataset.num),x=L.activeVolume;if(x)try{y.disabled=!0,y.textContent="...";const P=(x.chapters||[]).filter(w=>w!==$);await v.updateVolumeChapters(t.id,x.id,P),h(`Chapter ${$} removed from volume`,"success"),await se(t.id),W([t.id,"volume",x.id])}catch(I){h("Failed to remove chapter: "+I.message,"error"),y.disabled=!1,y.textContent="×"}})});const c=e.querySelector("#edit-vol-btn"),l=e.querySelector("#edit-volume-modal");c&&l&&c.addEventListener("click",()=>{const y=c.dataset.volId,C=t.volumes.find($=>$.id===y);C&&(e.querySelector("#volume-name-input").value=C.name,l.dataset.editingVolId=y,l.classList.add("open"))});const d=e.querySelector("#save-volume-btn");d&&d.addEventListener("click",async()=>{const y=l.dataset.editingVolId,C=e.querySelector("#volume-name-input").value.trim();if(!C)return h("Volume name cannot be empty","error");try{await v.renameVolume(t.id,y,C),h("Volume renamed","success"),l.classList.remove("open"),await se(t.id),W([t.id,"volume",y])}catch($){h($.message,"error")}});const p=e.querySelector("#delete-volume-btn");p&&p.addEventListener("click",async()=>{var x;const y=(((x=L.manga)==null?void 0:x.volumes)||[]).find(I=>I.id===l.dataset.editingVolId),C=(y==null?void 0:y.kind)==="release"?`Delete "${y.name}"? Its ${y.pageCount||""} pages are removed from disk. Chapters assigned to it stay in the library.`:"Are you sure you want to delete this volume? Chapters will remain in the library.";if(!await re(C))return;const $=l.dataset.editingVolId;try{await v.deleteVolume(t.id,$),h("Volume deleted","success"),l.classList.remove("open"),window.location.hash=`#/manga/${t.id}`}catch(I){h(I.message,"error")}});const u=e.querySelector("#vol-cover-upload-btn");if(u){let y=document.getElementById("vol-cover-input-hidden");y||(y=document.createElement("input"),y.type="file",y.id="vol-cover-input-hidden",y.accept="image/*",y.style.display="none",document.body.appendChild(y),y.addEventListener("change",async C=>{const $=C.target.files[0];if(!$)return;const x=y.dataset.mangaId,I=y.dataset.volId,P=document.getElementById("vol-cover-upload-btn");if(y.value="",!(!x||!I))try{P&&(P.disabled=!0,P.textContent="Uploading..."),await v.uploadVolumeCover(x,I,$),h("Cover uploaded","success"),await se(x),W([x,"volume",I])}catch(w){h("Upload failed: "+w.message,"error")}finally{P&&(P.disabled=!1,P.innerHTML=`${f("upload")} Upload Image`)}})),u.addEventListener("click",()=>{y.dataset.mangaId=t.id,y.dataset.volId=l.dataset.editingVolId||"",y.click()})}const m=e.querySelector("#vol-cover-selector-btn"),b=e.querySelector("#cover-selector-modal");m&&b&&m.addEventListener("click",async()=>{const y=b.querySelector("#cover-chapter-select");y.innerHTML='<option value="">Select a chapter...</option>';const C=e.querySelector("#edit-volume-modal"),$=C?C.dataset.editingVolId:null;let x=[...t.chapters||[]];if($){const P=t.volumes.find(w=>w.id===$);if(P&&P.chapters){const w=new Set(P.chapters);x=x.filter(q=>w.has(q.number))}}x.sort((P,w)=>P.number-w.number);const I=new Set;x.forEach(P=>{if(!I.has(P.number)){I.add(P.number);const w=document.createElement("option");w.value=P.number,w.textContent=`Chapter ${P.number}`,y.appendChild(w)}}),x.length>0&&(y.value=x[0].number,ya(t.id,x[0].number)),b.classList.add("open")});const g=e.querySelector("#cover-chapter-select");g&&g.addEventListener("change",y=>{y.target.value&&ya(t.id,y.target.value)}),e.querySelectorAll(".modal-close, .modal-close-btn").forEach(y=>{y.addEventListener("click",()=>{y.closest(".modal").classList.remove("open")})}),e.querySelectorAll(".modal-overlay").forEach(y=>{y.addEventListener("click",()=>{y.closest(".modal").classList.remove("open")})})}async function ya(e,t){const s=document.getElementById("cover-images-grid");if(s){s.innerHTML='<div class="loading-center"><div class="loading-spinner"></div></div>';try{const n=(await v.getChapterImages(e,t)).images||[];if(s.innerHTML="",n.length===0){s.innerHTML='<div style="grid-column:1/-1; text-align:center; padding:20px;">No images found.</div>';return}n.forEach(r=>{const i=document.createElement("div");i.className="cover-grid-item",i.style.cssText="cursor:pointer; width:100%; padding-bottom:150%; height:0; border-radius:4px; overflow:hidden; position:relative; background: #222;",i.innerHTML=`<img src="${r}" style="position:absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; object-position:top;" loading="lazy">`,i.addEventListener("click",()=>{const c=document.querySelector('input[name="cover-target"]:checked').value,l=r.split("/").pop();ki(l,t,c)}),s.appendChild(i)})}catch(a){s.innerHTML=`<div style="color:var(--danger); padding:20px;">Error: ${a.message}</div>`}}}async function ki(e,t,s){const a=L.manga,n=document.getElementById("edit-volume-modal"),r=document.getElementById("cover-selector-modal");if(await re(`Set this image as ${s} cover?`))try{if(s==="volume"){const i=n.dataset.editingVolId;if(!i)throw new Error("No volume selected");await v.setVolumeCoverFromChapter(a.id,i,t,e),h("Volume cover updated","success"),r.classList.remove("open"),n.classList.remove("open"),await se(a.id),W([a.id,"volume",i])}else{await v.setMangaCoverFromChapter(a.id,t,e),h("Series cover updated","success"),r.classList.remove("open"),await se(a.id);const i=window.location.hash.replace("#","");L.activeVolumeId?W([a.id,"volume",L.activeVolumeId]):W([a.id])}}catch(i){h("Failed to set cover: "+i.message,"error")}}const Vt="scraper-info-modal";function xe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ba(e){return e?e.startsWith("/covers/")?e:`/api/scrapers/proxy-cover?url=${encodeURIComponent(e)}`:""}let Lt=null;function Rt(){const e=document.getElementById(Vt);e!=null&&e._abort&&e._abort.abort(),e==null||e.remove(),Lt&&document.removeEventListener("keydown",Lt,!0),Lt=null}function Ei({result:e,action:t=null}={}){if(!(e!=null&&e.url))return;Rt();const s=document.createElement("div");s.id=Vt,s.className="modal open scraper-info-modal";const a=ba(e.cover);s.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${xe(e.title)}</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="scraper-info-body">
                <div class="scraper-info-top">
                    <div class="scraper-info-cover">
                        ${a?Me(a,xe(e.title),{kind:"series",self:!0}):be("series")}
                    </div>
                    <div class="scraper-info-main">
                        <div class="scraper-info-meta">
                            <span class="badge badge-scraper">${xe(e.website||"")}</span>
                            ${e.chapterCount?`<span class="badge badge-chapters">${e.chapterCount} ch</span>`:""}
                        </div>
                        <div id="scraper-info-details" class="scraper-info-details">
                            <div class="torrent-hint">${f("loader",{spin:!0})} Reading the title page…</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="scraper-info-footer">
                <a class="btn btn-secondary" href="${xe(e.url)}" target="_blank" rel="noopener">${f("globe")} Open on the site</a>
                <span class="spacer"></span>
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
                ${t?`<button type="button" class="btn btn-primary" data-act="action">${xe(t.label)}</button>`:""}
            </div>
        </div>
    `,document.body.appendChild(s),Lt=l=>{l.key==="Escape"&&(l.stopImmediatePropagation(),l.preventDefault(),Rt())},document.addEventListener("keydown",Lt,!0),s.querySelector(".modal-overlay").addEventListener("click",Rt),s.querySelectorAll('[data-act="close"]').forEach(l=>l.addEventListener("click",Rt));const n=s.querySelector('[data-act="action"]');n&&t&&n.addEventListener("click",async()=>{n.disabled=!0;try{await t.onClick(e),n.textContent=t.done||"Added"}catch{n.disabled=!1}});const r=s.querySelector("#scraper-info-details"),i=new AbortController;s._abort=i;const c=(l,d)=>d!=null&&d.length?`<div class="scraper-info-group">
             <h4>${xe(l)}</h4>
             <div class="scraper-info-chips">${d.map(p=>`<span class="badge badge-chapters">${xe(p)}</span>`).join("")}</div>
           </div>`:"";v.get(`/scrapers/info?url=${encodeURIComponent(e.url)}&brief=1`,{signal:i.signal}).then(l=>{var g;if(!document.getElementById(Vt))return;const d=l==null?void 0:l.info;if(!(l!=null&&l.success)||!d){r.innerHTML='<div class="torrent-hint error">The site did not return any details.</div>';return}const p=d.totalChapters||((g=d.chapters)==null?void 0:g.length)||e.chapterCount||null,u=[p?{label:"Chapters",value:p}:null,d.uniqueChapters&&d.uniqueChapters!==p?{label:"Unique",value:d.uniqueChapters}:null,d.pageCount?{label:"Pages",value:d.pageCount}:null,d.displayId?{label:"Gallery",value:d.displayId}:null].filter(Boolean);r.innerHTML=`
                ${u.length?`<div class="scraper-info-facts">${u.map(y=>`
                    <div><div class="scraper-info-fact-label">${xe(y.label)}</div><div class="scraper-info-fact-value">${xe(y.value)}</div></div>`).join("")}</div>`:""}
                ${d.description?`<p class="scraper-info-description">${xe(d.description)}</p>`:""}
                ${c("Artists",d.artists)}
                ${c("Tags",d.tags)}
            `;const m=ba(d.cover),b=s.querySelector(".scraper-info-cover img");m&&b&&!e.cover&&(b.src=m)}).catch(l=>{i.signal.aborted||l.name==="AbortError"||document.getElementById(Vt)&&(r.innerHTML=`<div class="torrent-hint error">${xe(l.message)}</div>`)})}let Ce={series:null,loading:!0};function We(){if(Ce.loading)return`
      ${ve("series")}
      <div class="container">
        <div class="loading-center"><div class="loading-spinner"></div></div>
      </div>
    `;const e=Ce.series;if(!e)return`
      ${ve("series")}
      <div class="container">
        <div class="empty-state">
          <h2>Series not found</h2>
          <button class="btn btn-primary" id="back-btn">← Back to Library</button>
        </div>
      </div>
    `;const t=e.alias||e.title,s=e.entries||[],a=s.reduce((r,i)=>r+(i.chapter_count||0),0);let n=null;if(s.length>0){const r=s[0];r.local_cover&&r.bookmark_id?n=`/api/public/covers/${r.bookmark_id}/${encodeURIComponent(r.local_cover.split(/[/\\]/).pop())}`:r.localCover&&r.bookmark_id?n=`/api/public/covers/${r.bookmark_id}/${encodeURIComponent(r.localCover.split(/[/\\]/).pop())}`:r.cover&&(n=r.cover)}return`
    ${ve("series")}
    <div class="container">
      <div class="series-detail">
        <div class="series-detail-header">
          <div class="series-detail-cover">
            ${n?Me(n,t,{kind:"series"}):be("series")}
          </div>
          <div class="series-detail-info">
            <h1>${t}</h1>
            <div class="series-detail-meta">
              <span class="meta-item">${s.length} Entries</span>
              <span class="meta-item">${a} Total Chapters</span>
            </div>
            <div class="series-detail-actions">
              <button class="btn btn-secondary" id="add-entry-btn">+ Add Entry</button>
              <button class="btn btn-secondary" id="find-more-btn" title="Search the site of this series' manga for more titles and add them here">${f("search")} Find more like this</button>
              <button class="btn btn-secondary" id="edit-series-btn">${f("pencil")} Edit</button>
              <button class="btn btn-secondary" id="back-library-btn">← Library</button>
            </div>
          </div>
        </div>
        
        <div class="series-entries-section">
          <h2>Entries</h2>
          <div class="series-entries-grid">
            ${s.map((r,i)=>Ci(r,i,s.length)).join("")}
          </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Entry Modal -->
    <div class="modal" id="add-entry-modal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Add Manga to Series</h2>
          <button class="btn-icon" onclick="document.getElementById('add-entry-modal').classList.remove('open')">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="available-bookmarks-input">Select Manga:</label>
            <input list="available-bookmarks-list" id="available-bookmarks-input" class="form-control" style="width: 100%; margin-bottom: 1rem;" placeholder="Loading..." autocomplete="off">
            <datalist id="available-bookmarks-list"></datalist>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" onclick="document.getElementById('add-entry-modal').classList.remove('open')">Cancel</button>
          <button class="btn btn-primary" id="confirm-add-entry-btn">Add to Series</button>
        </div>
      </div>
    </div>
  `}const Ds="find-more-modal";function Be(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function jt(){var e;(e=document.getElementById(Ds))==null||e.remove(),document.removeEventListener("keydown",Cn)}function Cn(e){e.key==="Escape"&&jt()}async function Si(e){jt();const t=e.entries||[],s=[...new Set(t.map(b=>b.website).filter(b=>b&&b!=="Local"))],a=t[0]||null,n=document.createElement("div");n.id=Ds,n.className="modal open torrent-modal find-more-modal",n.innerHTML=`
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h2>${f("search")} Find more for ${Be(e.alias||e.title)}</h2>
        <button class="modal-close" data-act="close" title="Close">×</button>
      </div>
      <div class="torrent-body">
        <form class="torrent-search-form" id="find-more-form">
          <select id="find-more-site" title="Site to search">
            ${s.map(b=>`<option value="${Be(b)}">${Be(b)}</option>`).join("")}
            <option value="all">All sites</option>
          </select>
          <input type="text" id="find-more-query" value="${Be(e.alias||e.title)}" placeholder="Title to search for" autocomplete="off">
          <button type="submit" class="btn btn-primary">Search</button>
        </form>
        <div class="torrent-hint">Click a result for its details. Adding one scrapes it and files it in this series${a?`, with the tags and check settings of <strong>${Be(a.alias||a.title)}</strong>`:""}. Titles already in your library are linked as they are.</div>
        <div id="find-more-results"></div>
      </div>
    </div>
  `,document.body.appendChild(n),document.addEventListener("keydown",Cn),n.querySelector(".modal-overlay").addEventListener("click",jt),n.querySelector('[data-act="close"]').addEventListener("click",jt);const r=n.querySelector("#find-more-results"),i=new Set(t.map(b=>b.bookmark_id));let c=new Map;try{const b=await v.getBookmarks(),g=Array.isArray(b)?b:b.bookmarks||[];c=new Map(g.map(y=>[y.url,y]))}catch{}const l=b=>{if(!b.length){r.innerHTML='<div class="torrent-hint">No results. Try a shorter title.</div>';return}r.innerHTML=`<div class="library-grid find-more-grid">${b.map((g,y)=>{const C=g.cover?g.cover.startsWith("/covers/")?g.cover:`/api/scrapers/proxy-cover?url=${encodeURIComponent(g.cover)}`:"",$=c.get(g.url),x=$&&i.has($.id);return`
        <div class="manga-card scraper-result-card find-more-card" data-index="${y}" title="Click for details">
          <div class="manga-card-cover">
            ${C?Me(C,"Cover",{kind:"series",self:!0}):be("series")}
            <div class="manga-card-badges">
              <span class="badge badge-scraper">${Be(g.website)}</span>
              ${g.chapterCount?`<span class="badge badge-chapters">${g.chapterCount} ch</span>`:""}
            </div>
          </div>
          <div class="manga-card-title" title="${Be(g.title)}">${Be(g.title)}</div>
          <div class="find-more-actions">
            ${x?'<span class="torrent-hint">Already in this series</span>':`<button class="btn btn-primary find-more-add" data-index="${y}" style="width: 100%; font-size: 0.8rem;">${$?"Add to series":"+ Add and scrape"}</button>`}
          </div>
        </div>`}).join("")}</div>`};let d=[];const p=async()=>{const b=n.querySelector("#find-more-query").value.trim(),g=n.querySelector("#find-more-site").value||"all";if(b){r.innerHTML=`<div class="torrent-hint">${f("loader",{spin:!0})} Searching ${Be(g==="all"?"every site":g)}…</div>`;try{d=(await v.get(`/scrapers/search?q=${encodeURIComponent(b)}&scraper=${encodeURIComponent(g)}`)).results||[],l(d)}catch(y){r.innerHTML=`<div class="torrent-hint error">${Be(y.message)}</div>`}}};n.querySelector("#find-more-form").addEventListener("submit",b=>{b.preventDefault(),p()});const u=async(b,g)=>{for(let y=0;y<120;y++){if(await new Promise($=>setTimeout($,3e3)),!document.getElementById(Ds))return;let C=null;try{C=(await v.getQueueHistory(30)).find(x=>x.id===b)||null}catch{}if(C){if(C.status==="completed"){g.textContent="Added",h("Added to the series","success"),await ut(e.id),document.getElementById("app").innerHTML=We(),dt();return}if(C.status==="failed"){g.disabled=!1,g.textContent="Retry",h(`Adding failed: ${C.error||"unknown error"}`,"error");return}g.textContent=C.status==="waiting"?"Waiting for site…":"Scraping…"}}},m=async(b,g)=>{const y=c.get(b.url);if(y){await v.post(`/series/${e.id}/entries`,{bookmarkId:y.id}),i.add(y.id),h("Added to the series","success"),await ut(e.id),document.getElementById("app").innerHTML=We(),dt();return}const C=await v.addBookmarkToSeries(b.url,{seriesId:e.id,copyFromBookmarkId:(a==null?void 0:a.bookmark_id)||null});h("Queued: it is scraped and then filed in this series","info"),g&&u(C.jobId,g)};r.addEventListener("click",async b=>{const g=b.target.closest(".find-more-add");if(g){const I=d[parseInt(g.dataset.index,10)];if(!I)return;g.disabled=!0,g.textContent=c.get(I.url)?"Adding…":"Queued…";try{await m(I,g),c.get(I.url)&&(g.textContent="Added")}catch(P){g.disabled=!1,h(`Failed: ${P.message}`,"error")}return}const y=b.target.closest(".find-more-card");if(!y)return;const C=d[parseInt(y.dataset.index,10)];if(!C)return;const $=c.get(C.url),x=$&&i.has($.id);Ei({result:C,action:x?null:{label:$?"Add to series":"Add and scrape",done:$?"Added":"Queued",onClick:async()=>{const I=r.querySelector(`.find-more-add[data-index="${y.dataset.index}"]`);await m(C,I),I&&(I.disabled=!0,I.textContent=$?"Added":"Queued…")}}})}),p()}function Ci(e,t,s){var r;const a=e.alias||e.title;let n=null;return e.local_cover?n=`/api/public/covers/${e.bookmark_id}/${encodeURIComponent(e.local_cover.split(/[/\\]/).pop())}`:e.localCover?n=`/api/public/covers/${e.bookmark_id}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover&&(n=e.cover),`
    <div class="series-entry-card" data-id="${e.bookmark_id}" data-order="${e.order_index}">
      <div class="series-entry-order-controls">
        <span class="order-number">${t+1}</span>
        <div class="order-buttons">
          <button class="btn-icon small" data-action="move-up" data-id="${e.bookmark_id}" ${t===0?"disabled":""}>↑</button>
          <button class="btn-icon small" data-action="move-down" data-id="${e.bookmark_id}" ${t===s-1?"disabled":""}>↓</button>
        </div>
      </div>
      <div class="series-entry-cover">
        ${n?Me(n,a,{kind:"book"}):be("book")}
        <div class="series-entry-badges">
          <span class="badge badge-chapters">${e.chapter_count||0} ch</span>
          ${((r=e.downloadedChapters)==null?void 0:r.length)>0?`<span class="badge badge-downloaded">${e.downloadedChapters.length}</span>`:""}
        </div>
        <button class="series-set-cover-btn" data-action="set-cover" data-id="${e.bookmark_id}" data-entryid="${e.id}" title="Use as series cover">${f("image",{title:"Use as series cover"})}</button>
      </div>
      <div class="series-entry-info">
        <div class="series-entry-title">${a}</div>
      </div>
    </div>
  `}function dt(){var l,d,p,u;const e=document.getElementById("app"),t=Ce.series;(l=document.getElementById("find-more-btn"))==null||l.addEventListener("click",()=>Si(t)),(d=document.getElementById("back-btn"))==null||d.addEventListener("click",()=>H.go("/")),(p=document.getElementById("back-library-btn"))==null||p.addEventListener("click",()=>H.go("/")),e.querySelectorAll(".series-entry-card").forEach(m=>{m.addEventListener("click",b=>{if(b.target.closest("[data-action]"))return;const g=m.dataset.id;H.go(`/manga/${g}`)})}),e.querySelectorAll("[data-action]").forEach(m=>{m.addEventListener("click",async b=>{b.stopPropagation();const g=m.dataset.action,y=m.dataset.id;switch(g){case"move-up":await wa(y,-1);break;case"move-down":await wa(y,1);break;case"set-cover":const C=m.dataset.entryid;await xi(C);break}})});const s=document.getElementById("add-entry-btn"),a=document.getElementById("add-entry-modal"),n=document.getElementById("available-bookmarks-input"),r=document.getElementById("available-bookmarks-list"),i=document.getElementById("confirm-add-entry-btn");let c=[];s&&a&&(s.addEventListener("click",async()=>{try{s.disabled=!0,n&&(n.value="",n.placeholder="Loading...",n.disabled=!0),r&&(r.innerHTML=""),a.classList.add("open");const m=await v.getAvailableBookmarksForSeries();c=m,m.length===0?(n&&(n.placeholder="No available manga found"),i.disabled=!0):(n&&(n.placeholder="Select or type a manga...",n.disabled=!1),r&&(r.innerHTML=m.map(b=>`<option value="${(b.alias||b.title||"").replace(/"/g,"&quot;")}"></option>`).join("")),i.disabled=!1)}catch{h("Failed to load available manga","error"),a.classList.remove("open")}finally{s.disabled=!1}}),i.addEventListener("click",async()=>{const m=n?n.value:"",b=c.find(y=>(y.alias||y.title||"")===m);if(!b){h("Please select a valid manga from the list","warning");return}const g=b.id;try{i.disabled=!0,i.textContent="Adding...",await v.addSeriesEntry(t.id,g),h("Manga added to series","success"),a.classList.remove("open"),await ut(t.id),e.innerHTML=We(),dt()}catch(y){h("Failed to add manga: "+y.message,"error")}finally{i.disabled=!1,i.textContent="Add to Series"}})),(u=document.getElementById("edit-series-btn"))==null||u.addEventListener("click",()=>{h("Edit series coming soon","info")})}async function wa(e,t){const s=Ce.series;if(!s)return;const a=s.entries||[],n=a.findIndex(c=>c.bookmark_id===e);if(n===-1)return;const r=n+t;if(r<0||r>=a.length)return;const i=a.map(c=>c.bookmark_id);[i[n],i[r]]=[i[r],i[n]];try{await v.post(`/series/${s.id}/reorder`,{order:i}),h("Order updated","success"),await ut(s.id);const c=document.getElementById("app");c.innerHTML=We(),dt()}catch(c){h("Failed to reorder: "+c.message,"error")}}async function xi(e){const t=Ce.series;if(t)try{await v.setSeriesCover(t.id,e),h("Series cover updated","success"),await ut(t.id);const s=document.getElementById("app");s.innerHTML=We(),dt()}catch(s){h("Failed to set cover: "+s.message,"error")}}async function ut(e){try{const t=await v.get(`/series/${e}`);Ce.series=t,Ce.loading=!1}catch{h("Failed to load series","error"),Ce.loading=!1}}async function Li(e=[]){const[t]=e;if(!t){H.go("/");return}const s=document.getElementById("app");Ce.loading=!0,Ce.series=null,s.innerHTML=We(),await ut(t),s.innerHTML=We(),dt()}function Ii(){Ce.series=null,Ce.loading=!0}const Ti={mount:Li,unmount:Ii,render:We},Mi={disabledMangaIds:[],includeLists:!1,includeTrophies:!1,intervalMs:8e3,shuffle:!1};function qe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ai(){return`
        <div class="settings-group" id="torrents-group">
            <h2>Torrents</h2>
            <p class="settings-hint">Search volume releases through Prowlarr and download them with qBittorrent. Finished downloads are imported as volumes with their own pages.</p>

            <h3 class="settings-subhead">Prowlarr</h3>
            <div class="form-group">
                <label for="tor-prowlarr-url">URL</label>
                <input type="url" id="tor-prowlarr-url" placeholder="http://truenas.local:9696" autocomplete="off">
            </div>
            <div class="form-group">
                <label for="tor-prowlarr-key">API key <span class="settings-hint-inline">(Prowlarr → Settings → General)</span></label>
                <input type="password" id="tor-prowlarr-key" autocomplete="new-password">
            </div>
            <div class="settings-actions torrents-actions">
                <button type="button" class="btn btn-secondary" id="tor-test-prowlarr">Test connection</button>
                <span class="torrents-test-result" id="tor-prowlarr-result"></span>
            </div>

            <h3 class="settings-subhead">qBittorrent</h3>
            <div class="form-group">
                <label for="tor-qbt-url">Web UI URL</label>
                <input type="url" id="tor-qbt-url" placeholder="http://truenas.local:8080" autocomplete="off">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="tor-qbt-user">Username</label>
                    <input type="text" id="tor-qbt-user" autocomplete="off">
                </div>
                <div class="form-group">
                    <label for="tor-qbt-pass">Password</label>
                    <input type="password" id="tor-qbt-pass" autocomplete="new-password">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="tor-qbt-category">Category</label>
                    <input type="text" id="tor-qbt-category" placeholder="manga" autocomplete="off">
                </div>
                <div class="form-group">
                    <label for="tor-qbt-savepath">Save path <span class="settings-hint-inline">(optional, as qBittorrent sees it)</span></label>
                    <input type="text" id="tor-qbt-savepath" placeholder="/downloads/manga" autocomplete="off">
                </div>
            </div>
            <div class="settings-actions torrents-actions">
                <button type="button" class="btn btn-secondary" id="tor-test-qbt">Test connection</button>
                <span class="torrents-test-result" id="tor-qbt-result"></span>
            </div>

            <h3 class="settings-subhead">Path mappings</h3>
            <p class="settings-hint">qBittorrent reports where it saved a download using its own paths. If this app sees that folder under a different path (a different container mount, or a network share), map the prefix here. Leave empty when both run on the same machine with the same paths.</p>
            <div id="tor-path-mappings"></div>
            <div class="settings-actions torrents-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="tor-add-mapping">${f("plus")} Add mapping</button>
            </div>

            <div class="setting-item">
                <label for="tor-auto-import">Import finished downloads automatically</label>
                <input type="checkbox" id="tor-auto-import" checked>
            </div>

            <div class="settings-actions">
                <span class="torrents-test-result" id="tor-save-result"></span>
                <button type="button" class="btn btn-primary" id="tor-save">Save torrent settings</button>
            </div>
        </div>
    `}function Bi(){return`
        <div class="settings-group" id="cleanup-group">
            <h2>Downloads folder</h2>
            <p class="settings-hint">Find folders on disk that nothing in the library refers to any more: chapter versions whose download was removed, volumes that were deleted, series folders left behind by a renamed alias, and unfinished imports. Scanning changes nothing; you choose what to delete.</p>
            <div class="settings-actions torrents-actions">
                <button type="button" class="btn btn-secondary" id="cleanup-scan">${f("search")} Scan for leftovers</button>
                <span class="torrents-test-result" id="cleanup-summary"></span>
            </div>
            <div id="cleanup-results"></div>
        </div>
    `}async function _i(){const e=p=>document.getElementById(p),t=e("cleanup-scan"),s=e("cleanup-summary"),a=e("cleanup-results");if(!t)return;const n=p=>{if(!p)return"0 B";const u=["B","KB","MB","GB","TB"];let m=0,b=p;for(;b>=1024&&m<u.length-1;)b/=1024,m++;return`${b.toFixed(b>=100||m===0?0:1)} ${u[m]}`},r={series:"Series folder",chapter:"Chapter folder",volume:"Volume folder",temp:"Unfinished import"},i=()=>[...a.querySelectorAll(".cl-pick:checked")].map(p=>p.value),c=()=>{const p=a.querySelector("#cleanup-delete");if(!p)return;const u=i().length;p.disabled=u===0,p.textContent=u?`Delete ${u} selected`:"Delete selected"},l=p=>{if(!p.groups.length){a.innerHTML='<p class="settings-hint">Nothing left over. Every folder on disk is in use.</p>';return}a.innerHTML=`
            <div class="review-tools">
                <button type="button" class="btn btn-sm btn-secondary" id="cleanup-all">Select all</button>
                <button type="button" class="btn btn-sm btn-secondary" id="cleanup-none">Select none</button>
                <span class="spacer"></span>
                <button type="button" class="btn btn-sm btn-danger" id="cleanup-delete" disabled>Delete selected</button>
            </div>
            ${p.groups.map(u=>`
                <div class="cleanup-group">
                    <div class="cleanup-series">${f("book-open")} ${qe(u.series)}${u.bookmarkIds.length?"":" <small>(no series in the library)</small>"}</div>
                    ${u.items.map(m=>`
                        <label class="cleanup-item">
                            <input type="checkbox" class="cl-pick" value="${qe(m.path)}">
                            <span class="cleanup-kind">${r[m.kind]||m.kind}</span>
                            <span class="cleanup-name" title="${qe(m.path)}">${qe(m.name)}</span>
                            <span class="cleanup-note">${qe(m.note)}</span>
                            <span class="cleanup-size">${n(m.size)}</span>
                        </label>`).join("")}
                </div>`).join("")}
            <div id="cleanup-result"></div>
        `,a.querySelector("#cleanup-all").addEventListener("click",()=>{a.querySelectorAll(".cl-pick").forEach(u=>{u.checked=!0}),c()}),a.querySelector("#cleanup-none").addEventListener("click",()=>{a.querySelectorAll(".cl-pick").forEach(u=>{u.checked=!1}),c()}),a.addEventListener("change",c),a.querySelector("#cleanup-delete").addEventListener("click",async()=>{const u=i();if(!u.length)return;const m=p.groups.flatMap(g=>g.items).filter(g=>u.includes(g.path)).reduce((g,y)=>g+y.size,0);if(!await re(`Delete ${u.length} folder${u.length===1?"":"s"} from disk (${n(m)})? This cannot be undone.`,{danger:!0}))return;const b=a.querySelector("#cleanup-delete");b.disabled=!0,b.textContent="Deleting…";try{const g=await v.removeDownloadLeftovers(u);h(`Deleted ${g.removed.length} folder${g.removed.length===1?"":"s"}, freed ${n(g.freed)}`,"success"),g.skipped.length&&(a.querySelector("#cleanup-result").innerHTML=`<ul class="task-error-list">${g.skipped.map(y=>`<li>${qe(y.path)}: ${qe(y.reason)}</li>`).join("")}</ul>`),await d()}catch(g){h(`Delete failed: ${g.message}`,"error"),c()}})},d=async()=>{t.disabled=!0,s.textContent="Scanning…";try{const p=await v.getDownloadLeftovers();s.textContent=p.totalItems?`${p.totalItems} leftover${p.totalItems===1?"":"s"}, ${n(p.totalSize)}`:"Nothing left over",l(p)}catch(p){s.textContent=`Scan failed: ${p.message}`}finally{t.disabled=!1}};t.addEventListener("click",d)}async function qi(){const e=l=>document.getElementById(l),t=e("tor-path-mappings");if(!t)return;const s=l=>{t.innerHTML=l.length?l.map((d,p)=>`
                <div class="tor-mapping" data-index="${p}">
                    <input type="text" class="tor-map-from" value="${qe(d.from)}" placeholder="qBittorrent path, e.g. /downloads">
                    <span class="tor-map-arrow">→</span>
                    <input type="text" class="tor-map-to" value="${qe(d.to)}" placeholder="path this app sees, e.g. /app/torrents">
                    <button type="button" class="btn-icon small danger tor-map-remove" title="Remove">×</button>
                </div>`).join(""):'<p class="settings-hint">No mappings.</p>',t.querySelectorAll(".tor-map-remove").forEach(d=>d.addEventListener("click",()=>{d.closest(".tor-mapping").remove(),t.querySelector(".tor-mapping")||s([])}))},a=()=>[...t.querySelectorAll(".tor-mapping")].map(l=>({from:l.querySelector(".tor-map-from").value.trim(),to:l.querySelector(".tor-map-to").value.trim()})),n=()=>a().filter(l=>l.from&&l.to),r=()=>({prowlarr:{baseUrl:e("tor-prowlarr-url").value.trim(),apiKey:e("tor-prowlarr-key").value},qbittorrent:{baseUrl:e("tor-qbt-url").value.trim(),username:e("tor-qbt-user").value.trim(),password:e("tor-qbt-pass").value,category:e("tor-qbt-category").value.trim()||"manga",savePath:e("tor-qbt-savepath").value.trim()},pathMappings:n(),autoImport:e("tor-auto-import").checked}),i=(l,d,p)=>{l.textContent=p,l.className=`torrents-test-result ${d?"ok":"error"}`};try{const{settings:l}=await v.getTorrentSettings();e("tor-prowlarr-url").value=l.prowlarr.baseUrl||"",e("tor-prowlarr-key").value=l.prowlarr.apiKey||"",e("tor-qbt-url").value=l.qbittorrent.baseUrl||"",e("tor-qbt-user").value=l.qbittorrent.username||"",e("tor-qbt-pass").value=l.qbittorrent.password||"",e("tor-qbt-category").value=l.qbittorrent.category||"manga",e("tor-qbt-savepath").value=l.qbittorrent.savePath||"",e("tor-auto-import").checked=l.autoImport!==!1,s(l.pathMappings||[])}catch(l){s([]),i(e("tor-save-result"),!1,`Could not load torrent settings: ${l.message}`)}e("tor-add-mapping").addEventListener("click",()=>s([...a(),{from:"",to:""}]));const c=async(l,d,p)=>{d.disabled=!0,p.textContent="Testing…",p.className="torrents-test-result";try{const{result:u}=await v.testTorrentService(l,r()[l]);l==="prowlarr"?i(p,!0,`Connected: ${u.appName} ${u.version}${u.indexers!==null?`, ${u.indexers} indexer${u.indexers===1?"":"s"} enabled`:""}`):i(p,!0,`Connected: qBittorrent ${u.version}${u.savePath?`, default save path ${u.savePath}`:""}`)}catch(u){i(p,!1,u.message)}finally{d.disabled=!1}};e("tor-test-prowlarr").addEventListener("click",l=>c("prowlarr",l.currentTarget,e("tor-prowlarr-result"))),e("tor-test-qbt").addEventListener("click",l=>c("qbittorrent",l.currentTarget,e("tor-qbt-result"))),e("tor-save").addEventListener("click",async l=>{const d=l.currentTarget;d.disabled=!0;try{const{settings:p}=await v.saveTorrentSettings(r());e("tor-prowlarr-key").value=p.prowlarr.apiKey||"",e("tor-qbt-pass").value=p.qbittorrent.password||"",i(e("tor-save-result"),!0,"Saved"),h("Torrent settings saved","success")}catch(p){i(e("tor-save-result"),!1,p.message)}finally{d.disabled=!1}})}const Pi={mount:async e=>{const t=document.getElementById("app");t.innerHTML=`
            ${ve()}
            <div class="settings-container">
                <header class="settings-header">
                    <h1>Settings</h1>
                </header>
                <div class="settings-content">
                    <div id="settings-loader" class="loader">Loading settings...</div>
                    <form id="settings-form" style="display: none;">
                        <div class="settings-group">
                            <h2>General</h2>
                            <div class="setting-item">
                                <label for="theme">Theme</label>
                                <select id="theme" name="theme">
                                    <option value="dark">Dark</option>
                                    <option value="light">Light</option>
                                    <option value="system">System Default</option>
                                </select>
                            </div>

                            <!-- Add more settings here as needed -->

                            <div class="settings-actions">
                                <button type="submit" class="btn btn-primary">Save Changes</button>
                            </div>
                        </div>
                    </form>

                    <div class="settings-group" id="anilist-group" style="display: none;">
                        <h2>AniList</h2>
                        <div id="anilist-status" class="setting-item">Loading…</div>
                        <div class="settings-actions">
                            <button id="anilist-connect" class="btn btn-primary" style="display: none;">Connect AniList</button>
                            <button id="anilist-sync" class="btn btn-secondary" style="display: none;">Sync from AniList</button>
                            <button id="anilist-disconnect" class="btn btn-secondary" style="display: none;">Disconnect</button>
                        </div>
                        <div id="anilist-sync-result"></div>
                    </div>

                    <div class="settings-group" id="slideshow-group">
                        <h2>Slideshow</h2>
                        <p class="settings-hint">Fullscreen slideshow of your volume covers. Pick which manga to include — only manga with volumes are listed.</p>
                        <div class="setting-item">
                            <label for="slideshow-interval">Slide duration</label>
                            <select id="slideshow-interval">
                                <option value="3000">3 seconds</option>
                                <option value="5000">5 seconds</option>
                                <option value="8000">8 seconds</option>
                                <option value="10000">10 seconds</option>
                                <option value="15000">15 seconds</option>
                                <option value="30000">30 seconds</option>
                            </select>
                        </div>
                        <div class="setting-item">
                            <label for="slideshow-shuffle">Shuffle order</label>
                            <input type="checkbox" id="slideshow-shuffle">
                        </div>
                        <div class="setting-item">
                            <label for="slideshow-lists">Include gallery lists</label>
                            <input type="checkbox" id="slideshow-lists">
                        </div>
                        <div class="setting-item">
                            <label for="slideshow-trophies">Include trophy pages</label>
                            <input type="checkbox" id="slideshow-trophies">
                        </div>
                        <div id="slideshow-manga-list" class="slideshow-manga-list">
                            <div class="loader">Loading manga…</div>
                        </div>
                        <div class="settings-actions">
                            <button id="slideshow-start" class="btn btn-primary">${f("images")} Start Slideshow</button>
                        </div>
                    </div>

                    ${Z.isAdmin?Ai():""}
                    ${Z.isAdmin?Bi():""}
                </div>
            </div>
        `;let s={};try{const $=await v.get("/settings")||{};s=$;const x=document.getElementById("settings-form"),I=document.getElementById("settings-loader");$.theme&&(document.getElementById("theme").value=$.theme),I.style.display="none",x.style.display="",x.addEventListener("submit",async P=>{P.preventDefault();const w=new FormData(x),q={};for(const[E,k]of w.entries())q[E]=k;try{await v.post("/settings/bulk",q),h("Settings saved successfully"),q.theme}catch(E){console.error(E),h("Failed to save settings","error")}})}catch($){console.error($),document.getElementById("settings-loader").textContent="Error loading settings"}window.location.hash.includes("anilist=connected")&&h("AniList connected");const a=document.getElementById("anilist-group"),n=document.getElementById("anilist-status"),r=document.getElementById("anilist-connect"),i=document.getElementById("anilist-sync"),c=document.getElementById("anilist-disconnect"),l=document.getElementById("anilist-sync-result"),d=async()=>{a.style.display="block";try{const $=await v.anilistStatus();$.configured?$.connected?(n.textContent=`Connected as ${$.anilistUsername||"AniList user"}.`,r.style.display="none",i.style.display="",c.style.display=""):(n.textContent="Not connected. Link your AniList account to sync reading progress.",r.style.display="",i.style.display="none",c.style.display="none"):(n.textContent="Not configured — set ANILIST_CLIENT_ID and ANILIST_CLIENT_SECRET in .env and restart the server.",r.style.display="none",i.style.display="none",c.style.display="none")}catch($){console.error($),n.textContent="Failed to load AniList status — is the server running the latest code?"}};r.addEventListener("click",async()=>{try{const{url:$}=await v.anilistAuthUrl();window.location.href=$}catch($){h($.message||"Failed to start AniList connection","error")}}),c.addEventListener("click",async()=>{try{await v.anilistDisconnect(),h("AniList disconnected"),d()}catch{h("Failed to disconnect","error")}}),i.addEventListener("click",async()=>{i.disabled=!0,n.textContent="Syncing from AniList…";try{const $=await v.anilistPull();$.updated.length===0?l.textContent="Everything already up to date.":l.innerHTML="<ul>"+$.updated.map(x=>`<li>${x.title} — marked read up to chapter ${x.markedUpTo}</li>`).join("")+"</ul>",h(`AniList sync: ${$.updated.length} manga updated`)}catch($){l.textContent="",h($.message||"AniList sync failed","error")}finally{i.disabled=!1,d()}}),d(),Z.isAdmin&&qi(),Z.isAdmin&&_i();const p={...Mi,...s.slideshow||{}};p.disabledMangaIds=[...p.disabledMangaIds||[]];const u=document.getElementById("slideshow-interval"),m=document.getElementById("slideshow-shuffle"),b=document.getElementById("slideshow-lists"),g=document.getElementById("slideshow-trophies"),y=document.getElementById("slideshow-manga-list");u.value=String(p.intervalMs),u.value||(u.value="8000"),m.checked=!!p.shuffle,b.checked=!!p.includeLists,g.checked=!!p.includeTrophies;const C=async()=>{if(!Z.isDemo)try{await v.post("/settings",{key:"slideshow",value:p})}catch($){console.error($),h("Failed to save slideshow settings","error")}};u.addEventListener("change",()=>{p.intervalMs=parseInt(u.value,10)||8e3,C()}),m.addEventListener("change",()=>{p.shuffle=m.checked,C()}),b.addEventListener("change",()=>{p.includeLists=b.checked,C()}),g.addEventListener("change",()=>{p.includeTrophies=g.checked,C()}),document.getElementById("slideshow-start").addEventListener("click",()=>{var $,x;(x=($=document.documentElement).requestFullscreen)==null||x.call($).catch(()=>{}),H.go("/slideshow")});try{const $=await v.getAllVolumes();if($.length===0)y.innerHTML=`<p class="settings-hint">No manga with volumes yet — create volumes from a manga's page first.</p>`;else{const x=new Set(p.disabledMangaIds);y.innerHTML=$.map(I=>{const P=qe(I.alias||I.title),w=I.volumes.filter(k=>k.cover).length,q=I.localCover?`/api/public/covers/${I.id}/${encodeURIComponent(I.localCover.split(/[/\\]/).pop())}`:I.cover,E=w===0;return`
                        <label class="slideshow-manga-row${E?" no-covers":""}" title="${E?"No volume covers yet":P}">
                            <input type="checkbox" data-manga-id="${I.id}" ${!x.has(I.id)&&!E?"checked":""} ${E?"disabled":""}>
                            <span class="slideshow-manga-thumb">${q?Me(q,P,{kind:"book"}):be("book")}</span>
                            <span class="slideshow-manga-info">
                                <span class="slideshow-manga-name">${P}</span>
                                <span class="slideshow-manga-meta">${I.volumes.length} volume${I.volumes.length===1?"":"s"} · ${w} cover${w===1?"":"s"}</span>
                            </span>
                        </label>
                    `}).join(""),y.addEventListener("change",I=>{const P=I.target.closest("input[data-manga-id]");if(!P)return;const w=P.dataset.mangaId;P.checked?p.disabledMangaIds=p.disabledMangaIds.filter(q=>q!==w):p.disabledMangaIds.includes(w)||p.disabledMangaIds.push(w),C()})}}catch($){console.error($),y.innerHTML='<p class="settings-hint">Failed to load manga list.</p>'}}},Ri={mount:async e=>{const t=document.getElementById("app");if(!Z.isAdmin){t.innerHTML=`
                ${ve()}
                <div class="container"><div class="empty-state">Admin access required.</div></div>
            `;return}t.innerHTML=`
            <div class="admin-container">
                <header class="admin-header">
                    <h1>Admin</h1>
                    <nav class="admin-tabs">
                        <button class="admin-tab active" data-section="users">Users</button>
                        <button class="admin-tab" data-section="database">Database</button>
                    </nav>
                </header>
                <section id="admin-section-users" class="admin-section"></section>
                <section id="admin-section-database" class="admin-section" style="display:none">
                    <div class="admin-layout">
                        <aside class="admin-sidebar" id="admin-sidebar">
                            <div class="loader">Loading tables...</div>
                        </aside>
                        <main class="admin-main" id="admin-main">
                            <div class="empty-state">Select a table to view data</div>
                        </main>
                    </div>
                </section>
            </div>
        `,document.querySelectorAll(".admin-tab").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".admin-tab").forEach(a=>a.classList.remove("active")),s.classList.add("active"),document.querySelectorAll(".admin-section").forEach(a=>a.style.display="none"),document.getElementById(`admin-section-${s.dataset.section}`).style.display=""})}),await Promise.all([zt(),Di()])}};async function zt(){var t;const e=document.getElementById("admin-section-users");try{const s=await v.listUsers();if((t=Z.user)!=null&&t.homeLogin){const a=n=>n.role==="admin"?"admin":n.canEdit?"edit":n.canDownload?"download":"read";e.innerHTML=`
                <h2>Users</h2>
                <p class="text-muted">People are added and removed on Home, under People, and get their level there: read, download, edit or admin.</p>
                <div class="table-responsive">
                    <table class="data-table admin-users-table">
                        <thead><tr><th>Name</th><th>Level</th></tr></thead>
                        <tbody>
                            ${s.map(n=>{var r;return`<tr><td>${$a(n.username)}${n.id===((r=Z.user)==null?void 0:r.id)?' <span class="badge">you</span>':""}</td><td>${a(n)}</td></tr>`}).join("")}
                        </tbody>
                    </table>
                </div>`;return}e.innerHTML=`
            <h2>Users</h2>
            <div class="table-responsive">
                <table class="data-table admin-users-table">
                    <thead>
                        <tr>
                            <th>Username</th><th>Role</th><th>Download</th><th>Edit</th><th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${s.map(a=>{var n;return`
                            <tr data-user-id="${a.id}">
                                <td>${$a(a.username)}${a.id===((n=Z.user)==null?void 0:n.id)?' <span class="badge">you</span>':""}</td>
                                <td>
                                    <select class="user-role">
                                        <option value="user" ${a.role==="user"?"selected":""}>user</option>
                                        <option value="admin" ${a.role==="admin"?"selected":""}>admin</option>
                                    </select>
                                </td>
                                <td><input type="checkbox" class="user-can-download" ${a.canDownload?"checked":""}></td>
                                <td><input type="checkbox" class="user-can-edit" ${a.canEdit?"checked":""}></td>
                                <td class="admin-user-actions">
                                    <button class="btn btn-secondary user-reset-pw">Reset password</button>
                                    <button class="btn btn-secondary danger user-delete">Delete</button>
                                </td>
                            </tr>
                        `}).join("")}
                    </tbody>
                </table>
            </div>

            <h3>Add user</h3>
            <form id="add-user-form" class="admin-add-user">
                <input type="text" id="new-username" placeholder="Username" autocomplete="off" required>
                <input type="password" id="new-password" placeholder="Password" autocomplete="new-password" required>
                <select id="new-role">
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                </select>
                <label><input type="checkbox" id="new-can-download" checked> Download</label>
                <label><input type="checkbox" id="new-can-edit" checked> Edit</label>
                <button type="submit" class="btn btn-primary">Add</button>
            </form>
        `,e.querySelectorAll("tr[data-user-id]").forEach(a=>{const n=Number(a.dataset.userId),r=async()=>{try{await v.updateUser(n,{role:a.querySelector(".user-role").value,canDownload:a.querySelector(".user-can-download").checked,canEdit:a.querySelector(".user-can-edit").checked}),h("User updated","success")}catch(i){h(i.message,"error"),zt()}};a.querySelector(".user-role").addEventListener("change",r),a.querySelector(".user-can-download").addEventListener("change",r),a.querySelector(".user-can-edit").addEventListener("change",r),a.querySelector(".user-reset-pw").addEventListener("click",async()=>{const i=await ja("New password for this user",{type:"password",confirmText:"Set password"});if(i)try{await v.updateUser(n,{password:i}),h("Password reset","success")}catch(c){h(c.message,"error")}}),a.querySelector(".user-delete").addEventListener("click",async()=>{if(await re("Delete this user?",{danger:!0}))try{await v.deleteUser(n),h("User deleted","success"),zt()}catch(i){h(i.message,"error")}})}),document.getElementById("add-user-form").addEventListener("submit",async a=>{a.preventDefault();try{await v.createUser({username:document.getElementById("new-username").value.trim(),password:document.getElementById("new-password").value,role:document.getElementById("new-role").value,canDownload:document.getElementById("new-can-download").checked,canEdit:document.getElementById("new-can-edit").checked}),h("User created","success"),zt()}catch(n){h(n.message,"error")}})}catch(s){console.error(s),e.innerHTML='<div class="error">Failed to load users</div>'}}function $a(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}async function Di(){try{const e=await v.get("/admin/tables"),t=document.getElementById("admin-sidebar");t.innerHTML=`
            <h3>Tables</h3>
            <ul class="table-list">
                ${e.tables.map(s=>`
                    <li>
                        <a href="#/admin/tables/${s.name}" class="table-link" data-table="${s.name}">
                            ${s.name} <span class="badge">${s.rowCount}</span>
                        </a>
                    </li>
                `).join("")}
            </ul>
        `,t.querySelectorAll(".table-link").forEach(s=>{s.addEventListener("click",a=>{a.preventDefault();const n=a.currentTarget.dataset.table;Ns(n),t.querySelectorAll(".table-link").forEach(r=>r.classList.remove("active")),a.currentTarget.classList.add("active")})})}catch(e){console.error(e),document.getElementById("admin-sidebar").innerHTML='<div class="error">Failed to load tables</div>'}}async function Ns(e,t=0){var a,n;const s=document.getElementById("admin-main");s.innerHTML=`<div class="loader">Loading ${e}...</div>`;try{const i=await v.get(`/admin/tables/${e}?page=${t}&limit=50`);if(!i.rows||i.rows.length===0){s.innerHTML=`
                <h2>${e}</h2>
                <div class="empty-state">No records found</div>
            `;return}const c=Object.keys(i.rows[0]);s.innerHTML=`
            <div class="table-header">
                <h2>${e}</h2>
                <div class="table-actions">
                    <span class="page-info">
                        Page ${i.pagination.page+1} of ${i.pagination.totalPages} 
                        (${i.pagination.total} records)
                    </span>
                    <div class="pagination">
                        <button ${t===0?"disabled":""} id="prev-page">Previous</button>
                        <button ${!i.pagination.hasMore&&t>=i.pagination.totalPages-1?"disabled":""} id="next-page">Next</button>
                    </div>
                </div>
            </div>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            ${c.map(l=>`<th>${l}</th>`).join("")}
                        </tr>
                    </thead>
                    <tbody>
                        ${i.rows.map(l=>`
                            <tr>
                                ${c.map(d=>{const p=l[d];let u=p;return p===null?u='<span class="null">NULL</span>':typeof p=="object"?u=JSON.stringify(p):String(p).length>100&&(u=String(p).substring(0,100)+"..."),`<td>${u}</td>`}).join("")}
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `,(a=document.getElementById("prev-page"))==null||a.addEventListener("click",()=>Ns(e,t-1)),(n=document.getElementById("next-page"))==null||n.addEventListener("click",()=>Ns(e,t+1))}catch(r){console.error(r),s.innerHTML=`<div class="error">Failed to load data for ${e}</div>`}}let pe={favorites:{favorites:{},listOrder:[]},trophyPages:{},bookmarks:[],series:[],loading:!0,activeTab:"galleries"};function Ni(e,t){let s=null;if(t.length>0){const n=t[0];if(n.imagePaths&&n.imagePaths.length>0){const r=n.imagePaths[0];let i;typeof r=="string"?i=r:r&&typeof r=="object"&&(i=r.filename||r.path||r.name||r.url,i&&i.includes("/")&&(i=i.split("/").pop()),i&&i.includes("\\")&&(i=i.split("\\").pop())),i&&(s=`/api/public/chapter-images/${n.mangaId}/${n.chapterNum}/${encodeURIComponent(i)}`)}}const a=t.reduce((n,r)=>{var i;return n+(((i=r.imagePaths)==null?void 0:i.length)||0)},0);return`
    <div class="manga-card gallery-card" data-gallery="${e}">
      <div class="manga-card-cover">
        ${s?Me(s,e,{kind:"folder"}):be("folder")}
        <div class="manga-card-badges">
            <span class="badge badge-series">${a} pages</span>
        </div>
      </div>
      <div class="manga-card-title">${e}</div>
    </div>
  `}function Fi(e){const t=pe.bookmarks.find(s=>s.id===e);return t?t.alias||t.title:e}function Oi(e){const t=pe.bookmarks.find(s=>s.id===e);if(t&&t.seriesId){const s=pe.series.find(a=>a.id===t.seriesId);if(s)return{id:s.id,name:s.alias||s.title}}return null}function Ui(e,t,s,a=!1){return`
    <div class="manga-card trophy-gallery-card" data-trophy-id="${e}" data-is-series="${a}">
      <div class="manga-card-cover">
        <div class="placeholder trophy-placeholder" data-icon="trophy"></div>
        <div class="manga-card-badges">
            <span class="badge badge-trophy">${f("trophy")} ${s}</span>
            ${a?'<span class="badge badge-series">Series</span>':""}
        </div>
      </div>
      <div class="manga-card-title">${t}</div>
    </div>
  `}function Hi(){const e={};console.log("Building trophy groups from:",pe.trophyPages);for(const t of Object.keys(pe.trophyPages)){const s=pe.trophyPages[t];let a=0;for(const[r,i]of Object.entries(s))a+=Object.keys(i).length;if(console.log(`Manga ${t}: ${a} trophies`),a===0)continue;const n=Oi(t);if(n)e[n.id]||(e[n.id]={name:n.name,isSeries:!0,count:0,mangaIds:[]}),e[n.id].count+=a,e[n.id].mangaIds.push(t);else{const r=Fi(t);console.log(`No series for ${t}, using name: ${r}`),e[t]={name:r,isSeries:!1,count:a,mangaIds:[t]}}}return console.log("Trophy groups result:",e),e}function ss(){if(pe.loading)return`
      ${ve("manga")}
      <div class="container">
        <div class="loading-spinner"></div>
      </div>
    `;const{favorites:e,listOrder:t}=pe.favorites,s=`
    <div class="favorites-tabs">
      <button class="tab-btn ${pe.activeTab==="galleries"?"active":""}" data-tab="galleries">
        ${f("folder")} Galleries
      </button>
      <button class="tab-btn ${pe.activeTab==="trophies"?"active":""}" data-tab="trophies">
        ${f("trophy")} Trophies
      </button>
    </div>
  `;let a="";if(pe.activeTab==="galleries")t.length===0?a=`
        <div class="empty-state">
          <h2>No Favorite Galleries</h2>
          <p>Create lists to organize your favorite pages.</p>
        </div>
      `:a=`
        <div class="library-grid">
          ${t.map(r=>{const i=e&&e[r]||[];return Ni(r,i)}).join("")}
        </div>
      `;else{const n=Hi(),r=Object.keys(n);r.length===0?a=`
        <div class="empty-state">
          <h2>No Trophy Pages</h2>
          <p>Mark pages as trophies in the reader to see them here.</p>
        </div>
      `:a=`
        <div class="library-grid">
          ${r.map(c=>{const l=n[c];return Ui(c,l.name,l.count,l.isSeries)}).join("")}
        </div>
      `}return`
    ${ve("manga")}
    <div class="container">
      <h2 style="padding: 10px 20px 0;">Favorites</h2>
      ${s}
      ${a}
    </div>
  `}function xn(){Ue();const e=document.getElementById("app");e.querySelectorAll(".tab-btn").forEach(s=>{s.addEventListener("click",()=>{pe.activeTab=s.dataset.tab,e.innerHTML=ss(),xn()})}),e.querySelectorAll(".gallery-card").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.gallery;H.go(`/read/gallery/${encodeURIComponent(a)}`)})}),e.querySelectorAll(".trophy-gallery-card").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.trophyId;s.dataset.isSeries==="true"?H.go(`/read/trophies/series-${a}/🏆`):H.go(`/read/trophies/${a}/🏆`)})})}async function Vi(){try{const[e,t,s,a]=await Promise.all([$e.loadFavorites(),v.get("/trophy-pages"),$e.loadBookmarks(),$e.loadSeries()]);pe.favorites=e||{favorites:{},listOrder:[]},pe.trophyPages=t||{},pe.bookmarks=s||[],pe.series=a||[],pe.loading=!1}catch(e){console.error("Failed to load favorites:",e),h("Failed to load favorites","error"),pe.loading=!1}}async function ji(){console.log("[Favorites] mount called"),pe.loading=!0;const e=document.getElementById("app");e.innerHTML=ss(),await Vi(),console.log("[Favorites] Data loaded, rendering..."),e.innerHTML=ss(),console.log("[Favorites] Calling setupListeners..."),xn(),console.log("[Favorites] setupListeners complete")}function zi(){}const Qi={mount:ji,unmount:zi,render:ss},Wi="site-assist-modal",Gi="/assist",Ki=1,Yi=2,Ji=4,Xi=8,ka=["left","middle","right"];let lt=null;function st(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function vt(e){return(e.altKey?Ki:0)|(e.ctrlKey?Yi:0)|(e.metaKey?Ji:0)|(e.shiftKey?Xi:0)}function at(){if(!lt)return;const{socket:e,modal:t,site:s,onKey:a}=lt;lt=null,document.removeEventListener("keydown",a,!0),document.removeEventListener("keyup",a,!0);try{e.emit("assist:stop",{site:s})}catch{}try{e.disconnect()}catch{}t.remove()}function cs({site:e,url:t,reason:s,onSolved:a}={}){if(!e)return;if(!Z.isAdmin){h("Only an admin can solve a site check for the scraper","error");return}at();const n=document.createElement("div");n.id=Wi,n.className="modal open site-assist-modal",n.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>Solve ${st(e)}'s check here</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="site-assist-body">
                <p class="site-assist-intro">
                    ${s==="expired"?`${st(e)}'s verification cookies ran out, so its work is on hold.`:`${st(e)} wants a person to pass its check before the scraper may continue.`}
                    Below is the scraper's own browser on the server. Complete the check in it, the way you would
                    in your browser (drag, click, type). When ${st(e)} accepts it, the scraper keeps the cookies and
                    every waiting download or check resumes by itself.
                </p>
                <div class="site-assist-status" id="site-assist-status" data-status="connecting">Connecting…</div>
                <div class="site-assist-stage" id="site-assist-stage">
                    <canvas id="site-assist-canvas" width="1024" height="720" tabindex="0" aria-label="${st(e)} in the scraper's browser"></canvas>
                    <div class="site-assist-overlay" id="site-assist-overlay">Waiting for the first picture…</div>
                </div>
                <div class="site-assist-hint">
                    Click the picture first so your keyboard goes to it. Escape closes this window.
                    Not working? <a href="#" data-act="paste">Paste cookies from your own browser</a> instead,
                    or <a href="#" data-act="open">open ${st(e)}</a> yourself.
                </div>
            </div>
            <div class="site-assist-footer">
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
            </div>
        </div>
    `,document.body.appendChild(n);const r=n.querySelector("#site-assist-canvas"),i=r.getContext("2d"),c=n.querySelector("#site-assist-status"),l=n.querySelector("#site-assist-overlay"),d=(w,q)=>{c.dataset.status=w,c.textContent=q||""},p=Ct(Gi,{auth:{token:v.getToken()},reconnection:!0,reconnectionAttempts:3,reconnectionDelay:1e3});let u=!1,m=!1,b=!1;const g=new Image;let y=null;g.onload=()=>{if((r.width!==g.naturalWidth||r.height!==g.naturalHeight)&&(r.width=g.naturalWidth,r.height=g.naturalHeight),i.drawImage(g,0,0),b||(b=!0,m||(l.hidden=!0)),y){const w=y;y=null,g.src=w}},g.onerror=()=>{y=null},p.on("connect",()=>{d("connecting",`Opening ${e} in the scraper's browser…`),p.emit("assist:start",{site:e},w=>{(!w||!w.ok)&&(d("error",(w==null?void 0:w.error)||"The check could not be opened"),l.textContent=(w==null?void 0:w.error)||"The check could not be opened",l.hidden=!1)})}),p.on("connect_error",w=>{d("error",`Not connected: ${w.message}`),l.textContent=`Not connected: ${w.message}`,l.hidden=!1}),p.on("assist:state",w=>{!w||w.site!==e||(w.status==="streaming"&&(u=!0,b&&(l.hidden=!0)),d(w.status,w.message),w.status==="solved"?(u=!1,h(`${e}: check passed, waiting work resumes`,"success"),typeof a=="function"&&a(),setTimeout(at,2500)):w.status==="ended"?(u=!1,m=!0,l.textContent=w.message||"The window was closed.",l.hidden=!1,w.reason!=="solved"&&d("ended",w.message)):w.status==="error"&&(l.textContent=w.message,l.hidden=!1))}),p.on("assist:frame",w=>{if(!w||w.site!==e||m)return;const q=`data:image/jpeg;base64,${w.data}`;g.complete&&!y?g.src=q:y=q,u||(u=!0)});const C=w=>{const q=r.getBoundingClientRect(),E=(w.clientX-q.left)*(r.width/q.width),k=(w.clientY-q.top)*(r.height/q.height);return{x:Math.round(E),y:Math.round(k)}},$=w=>{u&&!m&&p.emit("assist:input",{site:e,...w})};let x=null;const I=()=>{x&&($(x),x=null)};r.addEventListener("pointerdown",w=>{w.preventDefault(),r.focus(),r.setPointerCapture(w.pointerId);const{x:q,y:E}=C(w);$({type:"mousedown",x:q,y:E,button:ka[w.button]||"left",buttons:w.buttons,clickCount:1,modifiers:vt(w)})}),r.addEventListener("pointermove",w=>{const{x:q,y:E}=C(w),k=!x;x={type:"mousemove",x:q,y:E,button:w.buttons&1?"left":w.buttons&2?"right":"none",buttons:w.buttons,modifiers:vt(w)},k&&requestAnimationFrame(I)}),r.addEventListener("pointerup",w=>{w.preventDefault(),I();const{x:q,y:E}=C(w);$({type:"mouseup",x:q,y:E,button:ka[w.button]||"left",buttons:w.buttons,clickCount:1,modifiers:vt(w)});try{r.releasePointerCapture(w.pointerId)}catch{}}),r.addEventListener("pointercancel",w=>{const{x:q,y:E}=C(w);$({type:"mouseup",x:q,y:E,button:"left",buttons:0,clickCount:1})}),r.addEventListener("wheel",w=>{w.preventDefault();const{x:q,y:E}=C(w);$({type:"wheel",x:q,y:E,deltaX:w.deltaX,deltaY:w.deltaY,modifiers:vt(w)})},{passive:!1}),r.addEventListener("contextmenu",w=>w.preventDefault());const P=w=>{if(!lt||lt.modal!==n)return;if(w.key==="Escape"){w.type==="keydown"&&at();return}if(document.activeElement!==r)return;w.preventDefault(),w.stopPropagation();const q=w.key.length===1&&!w.ctrlKey&&!w.metaKey;$({type:w.type,key:w.key,code:w.code,keyCode:w.keyCode,text:q?w.key:void 0,modifiers:vt(w)})};document.addEventListener("keydown",P,!0),document.addEventListener("keyup",P,!0),n.querySelector(".modal-overlay").addEventListener("click",at),n.querySelectorAll('[data-act="close"]').forEach(w=>w.addEventListener("click",at)),n.querySelector('[data-act="paste"]').addEventListener("click",w=>{w.preventDefault(),at(),us({site:e,url:t,stale:s==="expired"||s==="rejected"})}),n.querySelector('[data-act="open"]').addEventListener("click",w=>{w.preventDefault(),ds(e,t)}),lt={site:e,socket:p,modal:n,onKey:P},r.focus()}const Ln="site-cookie-modal",ea=new Set;function ge(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ds(e,t){window.open(t||`https://${e}/`,"_blank","noopener")}function rt(){const e=document.getElementById(Ln);e&&e.remove(),document.removeEventListener("keydown",In)}function In(e){e.key==="Escape"&&rt()}function Zi(e,t){var n;const s=((n=t.session)==null?void 0:n.cookieCount)??0,a=t.probe;return a&&a.ok?{kind:"ok",html:`<strong>${ge(e)} accepted the cookies.</strong> ${s} saved; downloads and checks that were
                   waiting for this site resume by themselves (see the <a href="#/queue">Task Queue</a>).`}:a&&!a.ok&&a.error?{kind:"warn",html:`<strong>Saved ${s} cookie${s===1?"":"s"}, but the server could not load ${ge(e)} to test them.</strong>
                   ${ge(a.error)}. Retry a download to find out whether they work.`}:a&&!a.ok?{kind:"warn",html:`<strong>Saved ${s} cookie${s===1?"":"s"}, but ${ge(e)} still shows its check to the server.</strong>
                   Usually one of: the check was done on a different network than the server (the cookie can be tied to the
                   IP address), or in a different browser than the identity filled in above. Complete the check again from a
                   device on the server's network, export the cookies right away, make sure the identity is that browser's,
                   and paste again.${a.error?`<br><small>${ge(a.error)}</small>`:""}`}:{kind:"ok",html:`<strong>Saved ${s} cookie${s===1?"":"s"}.</strong> The site could not be tested right now; retry your download to find out.`}}function us({site:e,url:t,stale:s=!1,onImported:a}={}){if(!e)return;if(!Z.isAdmin){h("Only an admin can hand site cookies to the scraper","error");return}rt();const n=navigator.userAgent||"",r=document.createElement("div");r.id=Ln,r.className="modal open site-cookie-modal",r.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>Hand ${ge(e)}'s cookies to the scraper</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="site-cookie-body">
                <div class="site-cookie-alt">
                    Easier: <button type="button" class="btn btn-sm btn-primary" data-act="assist">Solve it here</button>
                    passes the check inside the scraper's own browser, so nothing needs copying and the cookies fit
                    the scraper's identity and network. Use the steps below when that does not work.
                </div>
                <ol class="site-cookie-steps">
                    <li><button type="button" class="btn btn-sm btn-secondary" data-act="open">Open ${ge(e)}</button>
                        and complete its "verify you're human" check.
                        ${s?`If no puzzle appears, that browser is still trusted: export its cookies anyway (the site
                        may have renewed them), or clear the site's cookies in that browser to get the puzzle back.`:""}</li>
                    <li>Copy the cookies ${ge(e)} gave that browser, right after the check. Easiest: the
                        <strong>Cookie-Editor</strong> extension (Chrome, Edge, Firefox): open it on the ${ge(e)} tab,
                        choose <em>Export</em>, then <em>JSON</em> or <em>Header String</em>. A Netscape <code>cookies.txt</code>
                        export works too. (The browser console's <code>document.cookie</code> does not: it hides the cookie that matters.)</li>
                    <li>Paste them here and save. The server then loads ${ge(e)} once to see whether it is trusted.</li>
                </ol>
                <div class="form-group">
                    <label for="site-cookie-input">Cookies for ${ge(e)}</label>
                    <textarea id="site-cookie-input" rows="5" spellcheck="false" autocomplete="off" autocapitalize="off"
                        placeholder='[{"name": "...", "value": "..."}]   or   name=value; name2=value2'></textarea>
                </div>
                <div class="form-group site-cookie-ua">
                    <label for="site-cookie-ua">Identity (user agent) of the browser that completed the check</label>
                    <input type="text" id="site-cookie-ua" value="${ge(n)}" spellcheck="false" autocomplete="off">
                    <small>Prefilled with this browser's. Did the check on another device? Paste that browser's user agent
                        instead (search "what is my user agent" on it). Empty keeps the scraper's own identity.</small>
                </div>
                <div class="site-cookie-result" id="site-cookie-result" hidden></div>
            </div>
            <div class="site-cookie-footer">
                <button type="button" class="btn btn-secondary" data-act="close">Cancel</button>
                <button type="button" class="btn btn-primary" data-act="save">Save &amp; test</button>
            </div>
        </div>
    `,document.body.appendChild(r),document.addEventListener("keydown",In);const i=r.querySelector("#site-cookie-input"),c=r.querySelector("#site-cookie-ua"),l=r.querySelector("#site-cookie-result"),d=r.querySelector('[data-act="save"]'),p=(m,b)=>{l.className=`site-cookie-result ${m}`,l.innerHTML=b,l.hidden=!1};r.querySelector(".modal-overlay").addEventListener("click",rt),r.querySelectorAll('[data-act="close"]').forEach(m=>m.addEventListener("click",rt)),r.querySelector('[data-act="open"]').addEventListener("click",()=>ds(e,t)),r.querySelector('[data-act="assist"]').addEventListener("click",()=>{rt(),cs({site:e,url:t,reason:s?"rejected":"check",onSolved:a})});let u=!1;d.addEventListener("click",async()=>{var b;if(u)return;const m=i.value.trim();if(!m){p("error","Paste the cookies first."),i.focus();return}u=!0,d.disabled=!0,d.textContent="Saving & testing…",l.hidden=!0;try{const g=await v.importSiteSession(e,m,c.value.trim()),{kind:y,html:C}=Zi(e,g),$=g.ignored||{},x=[];$.foreign&&x.push(`${$.foreign} for other sites`),$.expired&&x.push(`${$.expired} already expired`),$.invalid&&x.push(`${$.invalid} unreadable`),p(y,C+(x.length?`<br><small>Skipped: ${x.join(", ")}.</small>`:"")),i.value="",typeof a=="function"&&a(g),(b=g.probe)!=null&&b.ok&&(h(`${e}: cookies accepted, checks resume`,"success"),setTimeout(rt,2500))}catch(g){p("error",ge(g.message||"Import failed"))}finally{u=!1,d.disabled=!1,d.textContent="Save & test"}}),i.focus()}const Ea="site-challenge-banners",ps=new Map;function el(e){const t=`<strong>${ge(e.site)}</strong>`,s=" Its downloads and update checks wait in the queue and resume by themselves once the check is passed.";return e.reason==="expired"?`${t}'s verification cookies expired.${s}`:e.sessionStale?`${t} no longer accepts the cookies handed over earlier.${s}`:`${t} is asking for a human verification check.${s}`}function tl(e){var r,i,c,l;const t=Z.isAdmin,s=document.createElement("div");s.className="site-challenge-banner",s.dataset.site=e.site;const a=e.waiting?` <span class="site-challenge-waiting">${e.waiting} task${e.waiting===1?"":"s"} waiting</span>`:"",n=t&&(e.reason==="expired"||e.sessionStale);return s.innerHTML=`
        <div class="site-challenge-text">${el(e)}${t?"":" Ask an admin to pass it."}${a}</div>
        <div class="site-challenge-actions">
            ${n?'<button class="btn btn-secondary btn-sm" data-act="verify" title="Load the site with the cookies already saved; if it serves pages, work resumes without solving anything">Try the saved cookies</button>':""}
            ${t?'<button class="btn btn-primary btn-sm" data-act="assist">Solve it here</button>':""}
            ${t?'<button class="btn btn-secondary btn-sm" data-act="import" title="Complete the check in your own browser and paste its cookies">Paste cookies</button>':`<button class="btn btn-primary btn-sm" data-act="open">Open ${ge(e.site)}</button>`}
            <button class="btn btn-secondary btn-sm" data-act="retry" title="Resume without solving. Only works if the site stopped asking.">Retry anyway</button>
            <button class="site-challenge-close" data-act="close" title="Hide">×</button>
        </div>
    `,(r=s.querySelector('[data-act="assist"]'))==null||r.addEventListener("click",()=>{cs({site:e.site,url:e.url,reason:e.reason||(e.sessionStale?"rejected":"check")})}),(i=s.querySelector('[data-act="verify"]'))==null||i.addEventListener("click",async d=>{const p=d.currentTarget;p.disabled=!0,p.textContent="Trying…";try{const{probe:u}=await v.verifySiteSession(e.site);if(u!=null&&u.ok){h(`${e.site}: the saved cookies still work, waiting work resumes`,"success"),Tn(e.site);return}h(u!=null&&u.blocked?`${e.site} showed its check again; solve it to continue`:`Could not test the cookies: ${(u==null?void 0:u.error)||"the site could not be loaded"}`,"error")}catch(u){h(`Failed: ${u.message}`,"error")}p.disabled=!1,p.textContent="Try the saved cookies"}),(c=s.querySelector('[data-act="open"]'))==null||c.addEventListener("click",()=>ds(e.site,e.url)),(l=s.querySelector('[data-act="import"]'))==null||l.addEventListener("click",()=>{us({site:e.site,url:e.url,stale:!!e.sessionStale||e.reason==="expired"})}),s.querySelector('[data-act="retry"]').addEventListener("click",async()=>{try{await v.clearSiteChallenge(e.site),h(`${e.site}: waiting work resumes. If the puzzle comes back, solve it instead.`,"info")}catch(d){h("Failed: "+d.message,"error")}ps.delete(e.site),as()}),s.querySelector('[data-act="close"]').addEventListener("click",()=>{ea.add(e.site),as()}),s}function as(){let e=document.getElementById(Ea);const t=[...ps.values()].filter(s=>!ea.has(s.site));if(t.length===0){e&&e.remove();return}e||(e=document.createElement("div"),e.id=Ea,e.className="site-challenge-banners",document.body.appendChild(e)),e.replaceChildren(...t.map(tl))}function Sa(e){!e||!e.site||(ps.set(e.site,e),as())}function Tn(e){ps.delete(e),as()}async function sl(){K.on("site:challenge",e=>{ea.delete(e.site),Sa(e)}),K.on("site:challenge-cleared",({site:e})=>Tn(e));try{const e=await v.getSiteStatus();for(const t of e.challenges||[])Sa(t)}catch{}}let j={downloads:{},torrents:[],imports:[],queueTasks:[],historyTasks:[],autoCheck:null,loading:!0,showEmptyChecks:!1,collapsed:{torrents:!1,imports:!1,active:!1,scheduled:!1,completed:!1,history:!0}},Qt=null,le={};function ta(e){if(!e)return"Never";const t=Date.now()-new Date(e).getTime(),s=Math.floor(t/6e4);if(s<1)return"Just now";if(s<60)return`${s}m ago`;const a=Math.floor(s/60);return a<24?`${a}h ${s%60}m ago`:`${Math.floor(a/24)}d ago`}function al(e){if(!e)return"Not scheduled";const t=new Date(e).getTime()-Date.now();if(t<=0)return"Running now...";const s=Math.floor(t/6e4);if(s<60)return`in ${s}m`;const a=Math.floor(s/60),n=s%60;if(a<24)return`in ${a}h ${n}m`;const r=Math.floor(a/24),i=a%24;return`in ${r}d ${i}h`}function Mn(e){switch(e){case"download":return f("download");case"scrape":return f("search");case"scan":return f("folder");default:return f("settings")}}function sa(e){switch(e){case"running":return"var(--color-success)";case"queued":case"pending":case"waiting":return"var(--color-warning)";case"paused":return"var(--color-info)";case"complete":return"var(--color-success)";case"error":case"failed":case"cancelled":return"var(--color-error)";default:return"var(--text-secondary)"}}function aa(e){switch(e){case"running":return"● Running";case"queued":case"pending":return"◌ Queued";case"waiting":return"⏳ Waiting for site";case"paused":return"❚❚ Paused";case"complete":return"✓ Complete";case"error":case"failed":return"✗ Failed";case"cancelled":return"✗ Cancelled";default:return e}}function nl(e){return!e||e==="default"?"Default (6h)":e==="daily"?"Daily":e==="weekly"?"Weekly":e}function rl(){const e=j.autoCheck;return e?`
    <div class="queue-inline-header">
      <span class="text-muted">${e.enabledCount} monitored · Last: ${ta(e.lastRun)}</span>
      <button class="btn btn-sm btn-primary" id="run-autocheck-btn">${f("play")} Run All Now</button>
    </div>
  `:""}function ol(e){const t=e.nextCheck?al(e.nextCheck):"Not set",s=e.nextCheck&&new Date(e.nextCheck)<=new Date;return`
    <div class="queue-card scheduled-manga-card ${s?"due":""}" data-manga-id="${e.id}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${f("book-open")}</span>
          <div>
            <div class="task-title">${e.title}</div>
            <div class="task-status" style="color: var(--text-secondary)">
              ${nl(e.schedule)}${e.schedule==="weekly"&&e.day?` · ${e.day.charAt(0).toUpperCase()+e.day.slice(1)}`:""}${(e.schedule==="daily"||e.schedule==="weekly")&&e.time?` · ${e.time}`:""}
            </div>
          </div>
        </div>
        <div class="schedule-next-info">
          <span class="${s?"text-success":""}">${s?`${f("alarm-clock")} Due now`:t}</span>
        </div>
      </div>
    </div>
  `}function ie(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function il(e){const t=e.challenge||{},s=ie(e.waitingFor||t.site||e.site||"the site"),a=ie(t.url||`https://${e.waitingFor||t.site||e.site}/`),n=Z.isAdmin,r=t.reason||(t.sessionStale?"rejected":"check");return`
    <div class="task-challenge task-waiting">
      <span>${r==="expired"?`${s}'s verification cookies expired. Solve its check again; this download continues where it stopped.`:t.sessionStale?`${s} no longer accepts the saved cookies. Solve its check again; this download continues where it stopped.`:`${s} wants a human verification check. Once it is passed, this download continues where it stopped.`}${n?"":" (An admin has to pass it.)"}</span>
      ${n?`<button class="btn btn-sm btn-primary" data-action="solve" data-site="${s}" data-url="${a}" data-reason="${r}">Solve it here</button>`:""}
      ${n?`<button class="btn btn-sm btn-secondary" data-action="import-cookies" data-site="${s}" data-url="${a}" data-stale="${t.sessionStale||r==="expired"?"1":""}">Paste cookies</button>`:`<button class="btn btn-sm btn-secondary" data-action="open-site" data-site="${s}" data-url="${a}">Open ${s}</button>`}
    </div>`}function Ca(e,t){const s=t.total>0?Math.round(t.completed/t.total*100):0,a=t.status==="waiting",n=t.status==="running"||t.status==="queued"||a,r=t.status==="paused",i=(t.errors||[]).filter(d=>!d.waiting),c=i.length>0,l=!n&&!r&&c&&(t.chapterUrls||[]).length>0;return`
    <div class="queue-card task-card" data-task-id="${e}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${f("download")}</span>
          <div>
            <div class="task-title">${t.mangaTitle||"Download"}</div>
            <div class="task-status" style="color: ${sa(t.status)}">${aa(t.status)}</div>
          </div>
        </div>
        <div class="task-actions">
          ${n&&!a?`<button class="btn btn-sm btn-icon" data-action="pause" data-task="${e}" title="Pause">${f("pause",{title:"Pause"})}</button>`:""}
          ${r?`<button class="btn btn-sm btn-icon" data-action="resume" data-task="${e}" title="Resume">${f("play",{title:"Resume"})}</button>`:""}
          ${n||r?`<button class="btn btn-sm btn-icon btn-danger" data-action="cancel" data-task="${e}" title="Cancel">✕</button>`:""}
        </div>
      </div>
      <div class="queue-card-body">
        <div class="progress-bar-container">
          <div class="progress-bar" style="width: ${s}%"></div>
          <span class="progress-text">${t.completed} / ${t.total} chapters (${s}%)</span>
        </div>
        ${t.current?`<div class="task-current">Currently: Chapter ${t.current}</div>`:""}
        ${c?`
          <div class="task-errors">${f("triangle-alert")} ${i.length} error(s)</div>
          <ul class="task-error-list">${i.slice(0,5).map(d=>`<li>${typeof d.chapter=="number"?`Ch. ${d.chapter}: `:""}${ie(d.error)}</li>`).join("")}</ul>`:""}
        ${a?il(t):l?`
          <div class="task-challenge">
            <button class="btn btn-sm btn-secondary" data-action="retry" data-task="${e}">Retry failed chapters</button>
          </div>`:""}
      </div>
    </div>
  `}function ll(e){switch(e.status){case"downloading":return/paused|stopped/i.test(e.state||"")?"Paused":/queued|metaDL|checking/i.test(e.state||"")?"Waiting":"Downloading";case"grabbing":return"Fetching the release for qBittorrent";case"completed":return e.autoImport?"Downloaded, importing soon":"Downloaded";case"importing":return"Importing";case"imported":return"Imported";case"failed":return"Failed";case"removed":return"Removed from qBittorrent";default:return e.status}}function cl(e){return e.status==="imported"?"var(--success)":e.status==="failed"||e.status==="removed"?"var(--error)":e.status==="importing"||e.status==="completed"||e.status==="grabbing"?"var(--warning)":"var(--text-secondary)"}function dl(e){return!e||e<=0||e>=864e4?"":e<60?`${e}s`:e<3600?`${Math.round(e/60)}m`:`${Math.floor(e/3600)}h ${Math.round(e%3600/60)}m`}function ul(e){var d,p,u,m;const t=Math.round((e.progress||0)*100),s=e.status==="downloading",a=s&&/paused|stopped/i.test(e.state||""),n=["completed","failed","imported"].includes(e.status)&&(e.progress||0)>=1,r=e.bookmarkId?`<a href="#/manga/${ie(e.bookmarkId)}">open series</a>`:e.newSeriesTitle?`new series “${ie(e.newSeriesTitle)}”`:"",i=e.importResult,c=i?[(d=i.volumes)!=null&&d.length?`${i.volumes.length} volume${i.volumes.length===1?"":"s"} (${i.volumes.map(b=>b.name).join(", ")})`:"",(p=i.chapters)!=null&&p.length?`${i.chapters.length} chapter${i.chapters.length===1?"":"s"}`:"",(u=i.skipped)!=null&&u.length?`${i.skipped.length} skipped`:""].filter(Boolean).join(" · "):"",l=[Tt(e.size),s&&e.dlspeed?`${Tt(e.dlspeed)}/s`:"",s?dl(e.eta):"",e.indexer||""].filter(Boolean).join(" · ");return`
    <div class="queue-card task-card torrent-card" data-hash="${ie(e.hash)}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${f("download")}</span>
          <div>
            <div class="task-title" title="${ie(e.releaseTitle||e.name)}">${ie(e.name||e.releaseTitle)}</div>
            <div class="task-status" style="color: ${cl(e)}">${ll(e)}${r?` · ${r}`:""}</div>
          </div>
        </div>
        <div class="task-actions">
          ${s&&!a?`<button class="btn btn-sm btn-icon" data-taction="pause" title="Pause">${f("pause",{title:"Pause"})}</button>`:""}
          ${a?`<button class="btn btn-sm btn-icon" data-taction="resume" title="Resume">${f("play",{title:"Resume"})}</button>`:""}
          ${n?`<button class="btn btn-sm btn-secondary" data-taction="review" title="Choose what to import, and as what">${e.status==="imported"?"Import again":"Review import"}</button>${e.status==="imported"?"":`<button class="btn btn-sm btn-secondary" data-taction="import" title="Import everything at the detected numbers">${e.status==="failed"?"Retry import":"Import all"}</button>`}`:""}
          <button class="btn btn-sm btn-icon btn-danger" data-taction="remove" title="${["imported","grabbing"].includes(e.status)?"Remove from this list":"Remove from qBittorrent and this list"}">✕</button>
        </div>
      </div>
      <div class="queue-card-body">
        ${["imported","grabbing"].includes(e.status)?`<div class="task-current">${l}</div>`:`
        <div class="progress-bar-container">
          <div class="progress-bar" style="width: ${t}%"></div>
          <span class="progress-text">${t}%${l?` · ${l}`:""}</span>
        </div>`}
        ${c?`<div class="task-current">${f("check")} ${ie(c)}</div>`:""}
        ${(m=i==null?void 0:i.skipped)!=null&&m.length?`<ul class="task-error-list">${i.skipped.slice(0,4).map(b=>`<li>${ie(b)}</li>`).join("")}</ul>`:""}
        ${e.error?`<div class="task-errors">${f("triangle-alert")} ${ie(e.error)}</div>`:""}
      </div>
    </div>
  `}function pl(e){switch(e.status){case"queued":return"◌ Queued";case"running":return"● Importing";case"done":return"✓ Imported";case"failed":return"✗ Failed";default:return e.status}}function hl(e){return e.status==="done"?"var(--color-success)":e.status==="failed"?"var(--color-error)":"var(--color-warning)"}function ml(e){var c,l,d,p;const t=e.total||0,s=e.status==="done"?t:e.done||0,a=t>0?Math.round(s/t*100):e.status==="done"?100:0,n=e.summary,r=n?[(c=n.volumes)!=null&&c.length?`${n.volumes.length} volume${n.volumes.length===1?"":"s"} (${n.volumes.map(u=>u.name).join(", ")})`:"",(l=n.chapters)!=null&&l.length?`${n.chapters.length} chapter${n.chapters.length===1?"":"s"}`:"",(d=n.skipped)!=null&&d.length?`${n.skipped.length} skipped`:""].filter(Boolean).join(" · "):"",i=e.bookmarkId?`<a href="#/manga/${ie(e.bookmarkId)}">${ie(e.bookmarkTitle||"open series")}</a>`:e.bookmarkTitle?`new series “${ie(e.bookmarkTitle)}”`:"";return`
    <div class="queue-card task-card import-card" data-import-id="${ie(e.id)}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${f(e.path?"folder":"package")}</span>
          <div>
            <div class="task-title" title="${ie(e.path||e.title)}">${ie(e.title)}</div>
            <div class="task-status" style="color: ${hl(e)}">${pl(e)}${i?` · into ${i}`:""}</div>
          </div>
        </div>
      </div>
      <div class="queue-card-body">
        ${e.status==="running"||e.status==="queued"?`
          <div class="progress-bar-container">
            <div class="progress-bar" style="width: ${a}%"></div>
            <span class="progress-text">${t?`${s} / ${t} items (${a}%)`:"Starting…"}</span>
          </div>
          ${e.current?`<div class="task-current">Currently: ${ie(e.current)}</div>`:""}`:""}
        ${e.status==="done"&&r?`<div class="task-current">${ie(r)}</div>`:""}
        ${e.status==="done"&&((p=n==null?void 0:n.skipped)!=null&&p.length)?`<ul class="task-error-list">${n.skipped.slice(0,5).map(u=>`<li>${ie(u)}</li>`).join("")}</ul>`:""}
        ${e.status==="failed"?`<div class="task-errors">${f("triangle-alert")} ${ie(e.error||"Import failed")}</div>`:""}
      </div>
    </div>
  `}function gl(e){const t=e.data||{};return`
    <div class="queue-card task-card">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${Mn(e.type)}</span>
          <div>
            <div class="task-title">${t.description||t.mangaTitle||e.type}</div>
            <div class="task-status" style="color: ${sa(e.status)}">${aa(e.status)}</div>
          </div>
        </div>
      </div>
      ${e.status==="waiting"&&e.error?`<div class="queue-card-body"><div class="task-challenge task-waiting"><span>${ie(e.error)}</span></div></div>`:e.started_at?`<div class="queue-card-body"><small>Started: ${ta(e.started_at)}</small></div>`:""}
    </div>
  `}function fl(e){const t=e.data||{},s=e.result||{};let a="";if(e.type==="scrape")s.newChaptersCount!==void 0&&s.newChaptersCount>0?(a=`<div class="task-subtext" style="color: var(--color-success); font-weight: bold;">Found ${s.newChaptersCount} new chapters</div>`,s.newChapters&&Array.isArray(s.newChapters)&&(a+=`<div class="task-details hidden" id="task-details-${e.id}" style="font-size: 0.85em; margin-top: 8px;">
                    <strong>New Versions Discovered:</strong>
                    <ul style="padding-left: 20px; margin-top: 4px; margin-bottom: 0;">
                        ${s.newChapters.map(n=>`<li>Ch. ${n.number}: ${n.url}</li>`).join("")}
                    </ul>
                </div>`)):(s.newChaptersCount===0||s.updated===!1)&&(a='<div class="task-subtext" style="color: var(--text-secondary);">No new chapters found</div>');else if(e.type==="scan"||e.type==="scan-local")s.count!==void 0&&(a=`<div class="task-subtext">Scanned ${s.count} local chapters</div>`);else if(e.type==="download"){if(e.status==="failed"&&e.error)a=`<div class="task-subtext" style="color: var(--color-error, #e05555);">${e.error}</div>`;else if(s.downloaded!==void 0){const n=[`${s.downloaded} chapter${s.downloaded===1?"":"s"} downloaded`];s.pages&&n.push(`${s.pages} pages`),s.failed&&n.push(`${s.failed} failed`);const r=(s.errors||[]).filter(i=>i.partial);r.length&&n.push(`${r.length} with missing pages`),a=`<div class="task-subtext" style="color: var(--text-secondary);">${n.join(" · ")}</div>`}}return`
    <div class="queue-card task-card history-card" data-history-id="${e.id}" style="cursor: ${a.includes("task-details")?"pointer":"default"}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${Mn(e.type)}</span>
          <div>
            <div class="task-title">${t.description||t.mangaTitle||e.type}</div>
            <div class="task-status" style="color: ${sa(e.status)}">${aa(e.status)}</div>
            ${a}
          </div>
        </div>
      </div>
      ${e.completed_at?`<div class="queue-card-body"><small>Completed: ${ta(e.completed_at)}</small></div>`:""}
    </div>
  `}function vl(){var p;const e=Object.entries(j.downloads),t=e.filter(([,u])=>u.status!=="complete"),s=e.filter(([,u])=>u.status==="complete"),a=new Set(t.map(([,u])=>u.bookmarkId).filter(Boolean)),n=j.queueTasks.filter(u=>{var m;return!(u.type==="download"&&((m=u.data)!=null&&m.mangaId)&&a.has(u.data.mangaId))}),r=j.torrents.filter(u=>["downloading","completed","importing"].includes(u.status)),i=j.imports.filter(u=>u.status==="running"||u.status==="queued"),c=n.filter(u=>u.type!=="import"),l=t.length+c.length+r.length+i.length,d=((p=j.autoCheck)==null?void 0:p.schedules)||[];return`
    ${ve("manga")}
    <div class="container queue-container">
      <div class="queue-header">
        <h2>${f("list-checks")} Task Queue</h2>
        ${l>0?`<span class="queue-badge">${l} active</span>`:""}
      </div>

      ${j.torrents.length>0?`
        <div class="queue-section ${j.collapsed.torrents?"collapsed":""}">
          <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="torrents">
            <span class="collapse-icon">▼</span> Torrents (${r.length} active)
          </h3>
          <div class="queue-section-content">
            ${j.torrents.map(ul).join("")}
          </div>
        </div>
      `:""}

      ${j.imports.length>0?`
        <div class="queue-section ${j.collapsed.imports?"collapsed":""}">
          <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="imports">
            <span class="collapse-icon">▼</span> Imports (${i.length} active)
          </h3>
          <div class="queue-section-content">
            ${j.imports.map(ml).join("")}
          </div>
        </div>
      `:""}

      ${t.length>0||c.length>0?`
        <div class="queue-section ${j.collapsed.active?"collapsed":""}">
          <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="active">
            <span class="collapse-icon">▼</span> Active Tasks
          </h3>
          <div class="queue-section-content">
            ${t.map(([u,m])=>Ca(u,m)).join("")}
            ${c.map(u=>gl(u)).join("")}
          </div>
        </div>
      `:""}

      ${d.length>0?`
        <div class="queue-section ${j.collapsed.scheduled?"collapsed":""}">
          <div class="queue-section-header">
            <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="scheduled">
              <span class="collapse-icon">▼</span> Scheduled Checks (${d.length})
            </h3>
            ${rl()}
          </div>
          <div class="queue-section-content">
            ${d.map(u=>ol(u)).join("")}
          </div>
        </div>
      `:""}

      ${s.length>0?`
        <div class="queue-section ${j.collapsed.completed?"collapsed":""}">
          <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="completed">
            <span class="collapse-icon">▼</span> Recently Completed Downloads
          </h3>
          <div class="queue-section-content">
            ${s.map(([u,m])=>Ca(u,m)).join("")}
          </div>
        </div>
      `:""}

      ${j.historyTasks&&j.historyTasks.length>0?(()=>{const u=g=>{if(g.type!=="scrape")return!1;const y=g.result||{};return(g.status==="complete"||g.status==="completed")&&(y.newChaptersCount===0||y.updated===!1)},m=j.historyTasks.filter(u).length,b=j.showEmptyChecks?j.historyTasks:j.historyTasks.filter(g=>!u(g));return`
        <div class="queue-section ${j.collapsed.history?"collapsed":""}">
            <div class="queue-section-header">
              <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="history">
                <span class="collapse-icon">▼</span> Task History
              </h3>
              <div style="display: flex; gap: 8px; align-items: center;">
                ${m>0?`
                  <button class="btn btn-sm btn-secondary" id="toggle-empty-checks-btn" title="${j.showEmptyChecks?"Hide":"Show"} checks with no new chapters">
                    ${j.showEmptyChecks?`${f("chevron-up")} Hide`:`${f("chevron-down")} Show`} empty checks (${m})
                  </button>
                `:""}
                <button class="btn btn-sm btn-danger queue-clear-btn" id="clear-history-btn">
                  ${f("trash-2")} Clear History
                </button>
              </div>
            </div>
            <div class="queue-section-content history-list">
                ${b.length>0?b.map(g=>fl(g)).join(""):`
                  <div class="queue-empty" style="padding: 1rem;">
                    <p style="color: var(--text-secondary); margin: 0;">No notable tasks in history. ${m>0?`${m} empty check(s) hidden.`:""}</p>
                  </div>
                `}
            </div>
        </div>
      `})():""}

      ${t.length===0&&n.length===0&&s.length===0&&d.length===0&&(!j.historyTasks||j.historyTasks.length===0)?`
        <div class="queue-empty">
          <div class="empty-icon">${f("check")}</div>
          <h3>All Clear</h3>
          <p>No active tasks or scheduled checks. Enable auto-check on manga to see them here.</p>
        </div>
      `:""}
    </div>
  `}async function Pe(){try{const[e,t,s,a,n,r]=await Promise.all([v.getDownloads().catch(()=>({})),v.getQueueTasks().catch(()=>[]),v.getQueueHistory(50).catch(()=>[]),v.getAutoCheckStatus().catch(()=>null),v.getTorrentDownloads().catch(()=>({torrents:[]})),v.getImports().catch(()=>({imports:[]}))]);j.downloads=e||{},j.torrents=(n==null?void 0:n.torrents)||[],j.imports=(r==null?void 0:r.imports)||[],j.queueTasks=t||[],j.historyTasks=s||[],j.autoCheck=a,j.loading=!1}catch(e){console.error("[Queue] Failed to load data:",e),j.loading=!1}}function fe(){const e=document.getElementById("app");e&&(e.innerHTML=vl(),yl())}function yl(){Ue(),document.querySelectorAll("[data-toggle]").forEach(a=>{a.addEventListener("click",n=>{const r=a.dataset.toggle;j.collapsed[r]=!j.collapsed[r],fe()})});const e=document.getElementById("run-autocheck-btn");e&&e.addEventListener("click",async()=>{e.disabled=!0,e.innerHTML=`${f("loader",{spin:!0})} Running...`;try{h("Auto-check started...","info");const a=await v.runAutoCheck();h(`Check complete: ${a.checked} checked, ${a.updated} updated`,"success"),await Pe(),fe()}catch(a){h("Auto-check failed: "+a.message,"error"),e.disabled=!1,e.innerHTML=`${f("play")} Run Now`}});const t=document.getElementById("clear-history-btn");t&&t.addEventListener("click",async a=>{if(a.stopPropagation(),await re("Are you sure you want to clear the task history?",{danger:!0}))try{await v.clearQueueHistory(),h("History cleared","success"),await Pe(),fe()}catch(n){h(`Failed to clear history: ${n.message}`,"error")}});const s=document.getElementById("toggle-empty-checks-btn");s&&s.addEventListener("click",a=>{a.stopPropagation(),j.showEmptyChecks=!j.showEmptyChecks,fe()}),document.querySelectorAll(".scheduled-manga-card").forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.mangaId;n&&(window.location.hash=`#/manga/${n}`)})}),document.querySelectorAll(".torrent-card [data-taction]").forEach(a=>{a.addEventListener("click",async n=>{n.stopPropagation();const r=a.closest(".torrent-card").dataset.hash,i=j.torrents.find(l=>l.hash===r),c=a.dataset.taction;try{if(c==="pause")await v.pauseTorrent(r);else if(c==="resume")await v.resumeTorrent(r);else if(c==="review"){vn(i,{onImported:async()=>{await Pe(),fe()}});return}else if(c==="import")a.disabled=!0,a.textContent="Queued…",await v.importTorrent(r),h("Import queued; its progress shows under Imports","info");else if(c==="remove"){const l=i&&["imported","removed"].includes(i.status);let d=!1;if(!l){const p=await re(`Remove "${(i==null?void 0:i.name)||"this torrent"}" from qBittorrent and stop tracking it?`,{danger:!0,confirmText:"Remove",option:"Also delete its downloaded files from disk"});if(!p.ok)return;d=p.option}await v.removeTorrent(r,{deleteFiles:d,fromClient:!l}),h("Torrent removed","info")}await Pe(),fe()}catch(l){h(`Action failed: ${l.message}`,"error"),await Pe(),fe()}})}),document.querySelectorAll("[data-action]").forEach(a=>{a.addEventListener("click",async n=>{n.stopPropagation();const r=a.dataset.action,i=a.dataset.task;if(r==="open-site"){ds(a.dataset.site,a.dataset.url);return}if(r==="import-cookies"){us({site:a.dataset.site,url:a.dataset.url,stale:a.dataset.stale==="1"});return}if(r==="solve"){cs({site:a.dataset.site,url:a.dataset.url,reason:a.dataset.reason});return}try{if(r==="pause")await v.pauseDownload(i),h("Download paused","info");else if(r==="resume")await v.resumeDownload(i),h("Download resumed","info");else if(r==="cancel")await re("Cancel this download?")&&(await v.cancelDownload(i),h("Download cancelled","info"));else if(r==="retry"){const c=await v.retryDownload(i);h(`Retrying ${c.chapters.length} chapter${c.chapters.length===1?"":"s"}`,"info")}await Pe(),fe()}catch(c){h(`Action failed: ${c.message}`,"error")}})}),document.querySelectorAll(".history-card").forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.historyId,r=document.getElementById(`task-details-${n}`);r&&r.classList.toggle("hidden")})})}async function bl(){j.loading=!0;const e=document.getElementById("app");e.innerHTML=`
    ${ve("manga")}
    <div class="container queue-container">
      <div class="queue-header"><h2>${f("list-checks")} Task Queue</h2></div>
      <div class="loading-spinner"></div>
    </div>
  `,Ue(),await Pe(),fe(),Qt=setInterval(async()=>{await Pe(),fe()},5e3),le.downloadProgress=t=>{t.taskId&&j.downloads[t.taskId]&&(Object.assign(j.downloads[t.taskId],t),fe())},le.downloadCompleted=t=>{Pe().then(fe)},le.queueUpdated=t=>{Pe().then(fe)},le.torrentUpdate=t=>{Array.isArray(t==null?void 0:t.torrents)&&(j.torrents=t.torrents,fe())},le.importProgress=t=>{if(!(t!=null&&t.id))return;const s=j.imports.findIndex(a=>a.id===t.id);s>=0?j.imports[s]=t:j.imports.unshift(t),fe()},K.on(te.IMPORT_PROGRESS,le.importProgress),K.on(te.DOWNLOAD_PROGRESS,le.downloadProgress),K.on(te.DOWNLOAD_COMPLETED,le.downloadCompleted),K.on(te.QUEUE_UPDATED,le.queueUpdated),K.on(te.TORRENT_UPDATE,le.torrentUpdate)}function wl(){Qt&&(clearInterval(Qt),Qt=null),le.downloadProgress&&K.off(te.DOWNLOAD_PROGRESS,le.downloadProgress),le.downloadCompleted&&K.off(te.DOWNLOAD_COMPLETED,le.downloadCompleted),le.queueUpdated&&K.off(te.QUEUE_UPDATED,le.queueUpdated),le.torrentUpdate&&K.off(te.TORRENT_UPDATE,le.torrentUpdate),le.importProgress&&K.off(te.IMPORT_PROGRESS,le.importProgress),le={}}const $l={mount:bl,unmount:wl};function ke(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function kl(e){if(!e)return"";const t=Math.floor((Date.now()-new Date(e).getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t}m ago`;const s=Math.floor(t/60);return s<24?`${s}h ago`:`${Math.floor(s/24)}d ago`}class El{constructor(){this.container=null,this.scrapers=[],this.siteStatus={challenges:[],sessions:[]},this.onSiteStatusChange=null,this.currentQuery="",this.currentTarget="all",this.isSearching=!1,this.results=[],this.viewMode="main",this.browseScraper=null,this.browseQuery="",this.browseSort="popular",this.browsePage=1,this.browseTotalPages=1,this.isBrowsing=!1,this.browseResults=[],this.previewInfo=null,this.previewImages=[],this.previewIndex=0,this.infoAbortController=null}async mount(t){this.container=document.getElementById("app"),document.body.className="scrapers-mode";const s=new URLSearchParams(window.location.hash.split("?")[1]||""),a=s.get("browse"),n=s.get("q");a&&(this.browseScraper=a,this.viewMode="browse",this.browseQuery=n||"",this.browsePage=1,this.browseResults=[],this.browseTotalPages=1),this.updateView(),this.onSiteStatusChange=()=>this.loadSiteStatus(),K.on(te.SITE_SESSION,this.onSiteStatusChange),K.on(te.SITE_CHALLENGE,this.onSiteStatusChange),K.on(te.SITE_CHALLENGE_CLEARED,this.onSiteStatusChange),await this.loadScrapers(),this.viewMode==="browse"&&this.browseScraper?(a&&(this.startBrowse(a,{query:n||null}),this.updateView()),this.performBrowse()):n&&(this.currentQuery=n,this.updateView(),this.performSearch())}unmount(){this.infoAbortController&&(this.infoAbortController.abort(),this.infoAbortController=null),this.onSiteStatusChange&&(K.off(te.SITE_SESSION,this.onSiteStatusChange),K.off(te.SITE_CHALLENGE,this.onSiteStatusChange),K.off(te.SITE_CHALLENGE_CLEARED,this.onSiteStatusChange),this.onSiteStatusChange=null),this.container.innerHTML="",document.body.className=""}async loadScrapers(){try{const[t,s]=await Promise.all([v.get("/scrapers/list"),v.getSiteStatus().catch(()=>({challenges:[],sessions:[]}))]);this.siteStatus=s||{challenges:[],sessions:[]},t.success&&(this.scrapers=t.scrapers,this.updateView())}catch(t){console.error("Failed to load scrapers",t)}}async loadSiteStatus(){try{this.siteStatus=await v.getSiteStatus()}catch{return}document.getElementById("scraper-cards-list")&&(this.renderScraperList(),this.bindCardEvents())}sessionFor(t){return(this.siteStatus.sessions||[]).find(s=>s.site===t)||null}browseConfig(t=this.browseScraper){const s=this.scrapers.find(n=>n.name===t),a=s&&s.browseOptions;return{sorts:a&&a.sorts&&a.sorts.length?a.sorts:[{value:"popular",label:"Popular"}],defaultSort:a&&a.defaultSort||"popular",defaultQuery:a&&a.defaultQuery||"",queryLabel:a&&a.queryLabel||"Search",queryPlaceholder:a&&a.queryPlaceholder||"Optional: title to search for"}}startBrowse(t,{query:s=null,sort:a=null}={}){const n=this.browseConfig(t);this.browseScraper=t,this.viewMode="browse",this.browseQuery=s??n.defaultQuery,this.browseSort=a&&n.sorts.some(r=>r.value===a)?a:n.defaultSort,this.browsePage=1,this.browseResults=[],this.browseTotalPages=1}challengeFor(t){return(this.siteStatus.challenges||[]).find(s=>s.site===t)||null}renderSessionRow(t){if(!t.supportsSession)return"";const s=this.sessionFor(t.name),a=this.challengeFor(t.name);let n;if(s&&s.stale)n=`<span class="capability-pill capability-soon" title="${ke(s.staleReason||"The site showed its check again")}">${f("triangle-alert")} Rejected, solve again</span>`;else if(s&&s.cookieCount===0)n=`<span class="capability-pill capability-soon" title="Every saved cookie has expired">${f("triangle-alert")} Expired, solve again</span>`;else if(s){const r=kl(s.updatedAt||s.importedAt),i=Z.isAdmin?`${(s.cookieNames||[]).join(", ")}${s.userAgent?`
${s.userAgent}`:""}`:"";n=`<span class="capability-pill capability-yes" title="${ke(i)}">✓ ${s.cookieCount} cookie${s.cookieCount===1?"":"s"}${r?` · ${r}`:""}</span>`}else a?n=`<span class="capability-pill capability-soon">${f("triangle-alert")} Check pending</span>`:n='<span class="capability-pill capability-no">None</span>';return`
      <div class="capability-row">
        <span class="capability-label" title="Cookies from a browser that completed the site's human check">${f("lock-open")} Session</span>
        <span class="scraper-session-cell">
          ${n}
          ${s&&Z.isAdmin?`<button type="button" class="scraper-session-forget" data-scraper="${ke(t.name)}" title="Forget these cookies">Forget</button>`:""}
        </span>
      </div>`}bindCardEvents(){document.querySelectorAll(".scraper-search-card-btn").forEach(t=>{t.addEventListener("click",s=>{const a=s.currentTarget.dataset.scraper;this.currentTarget=a;const n=document.getElementById("scraper-query");n&&(this.currentQuery=n.value.trim()),this.updateView();const r=document.getElementById("scraper-query");r&&(r.focus(),window.scrollTo({top:0,behavior:"smooth"}),this.currentQuery&&this.performSearch())})}),document.querySelectorAll(".scraper-browse-card-btn").forEach(t=>{t.addEventListener("click",s=>{this.startBrowse(s.currentTarget.dataset.scraper),this.updateView(),this.performBrowse()})}),document.querySelectorAll(".scraper-session-card-btn").forEach(t=>{t.addEventListener("click",s=>{const a=s.currentTarget.dataset.scraper,n=this.challengeFor(a),r=this.sessionFor(a),i=!!r&&(r.stale||r.cookieCount===0);us({site:a,url:n==null?void 0:n.url,stale:i,onImported:()=>this.loadSiteStatus()})})}),document.querySelectorAll(".scraper-session-solve-btn").forEach(t=>{t.addEventListener("click",s=>{const a=s.currentTarget.dataset.scraper,n=this.challengeFor(a),r=this.sessionFor(a),i=(n==null?void 0:n.reason)||(r&&(r.stale||r.cookieCount===0)?"rejected":"check");cs({site:a,url:n==null?void 0:n.url,reason:i,onSolved:()=>this.loadSiteStatus()})})}),document.querySelectorAll(".scraper-session-forget").forEach(t=>{t.addEventListener("click",async s=>{const a=s.currentTarget.dataset.scraper;if(await re(`Forget the saved ${a} cookies? The scraper goes back to its own identity.`,{danger:!0}))try{(await v.forgetSiteSession(a)).purged===null?h(`${a}: cookies forgotten, but they may stay in the scraper browser until it restarts`,"warning"):h(`${a}: saved cookies forgotten`,"info"),await this.loadSiteStatus()}catch(n){h(`Failed: ${n.message}`,"error")}})})}updateView(){this.render(),this.renderScraperList(),(this.results.length>0||this.isSearching)&&this.renderResults(),this.bindEvents()}render(){this.container.innerHTML=`
      ${ve()}
      <div class="view-container scrapers-container" style="${this.viewMode==="main"?"":"display: none;"}">
        <div class="view-header">
          <h1>${f("plug")} Scrapers</h1>
          <p class="subtitle">All available manga scrapers and their capabilities.</p>
        </div>

        <div class="scrapers-section scrapers-search-section">
          <div class="scraper-search-box">
            <form id="scraper-search-form" class="search-form">
              ${this.currentTarget!=="all"?`
                <div class="search-target-badge">
                  <span class="search-target-pill">
                    Searching: ${this.currentTarget}
                    <button type="button" id="clear-target-btn" class="search-target-clear">×</button>
                  </span>
                </div>
              `:""}
              <div class="search-row">
                <input type="text" id="scraper-query" placeholder="Enter manga title to search${this.currentTarget!=="all"?` in ${this.currentTarget}`:" all sites"}..." value="${this.currentQuery}" required>
                <button type="submit" class="btn btn-primary" id="scraper-search-btn">Search</button>
                ${Z.canDownload?`<button type="button" class="btn btn-secondary" id="torrent-search-btn" title="Search the torrent indexers (Prowlarr) for volume releases">${f("package")} Volumes</button>`:""}
              </div>
            </form>
          </div>

          <div id="scraper-results-container" class="scraper-results${this.results.length>0||this.isSearching?"":" scraper-results--hidden"}">
             <div class="empty-state">
               <div class="empty-icon">${f("search-x")}</div>
               <p>Type a title above to search across available scrapers.</p>
             </div>
          </div>
        </div>

        <div id="scrapers-list-section" class="scrapers-section">
          <div class="scrapers-section-header">
            <h2>Available Scrapers</h2>
            <div class="scrapers-legend">
              <div class="legend-item">
                <span class="capability-pill capability-yes">✓</span>
                <span>Supported</span>
              </div>
              <div class="legend-item">
                <span class="capability-pill capability-no">✗</span>
                <span>Not available</span>
              </div>
              <div class="legend-item">
                <span class="capability-pill capability-soon">Soon</span>
                <span>Coming soon</span>
              </div>
            </div>
          </div>
          <div id="scraper-cards-list" class="scraper-cards-grid">
            <div class="loading-state"><div class="spinner"></div><p>Loading scrapers...</p></div>
          </div>
        </div>
      </div>

      <!-- BROWSE VIEW -->
      <div id="browse-container" class="view-container scrapers-container${this.viewMode==="browse"?"":" scraper-results--hidden"}">
        <div class="view-header browse-view-header">
          <button id="exit-browse-btn" class="btn btn-secondary browse-back-btn">← Back</button>
          <h1 class="browse-title">
             ${this.browseScraper?this.getDomainIcon(this.browseScraper):f("globe")} Browse: ${this.browseScraper}
          </h1>
        </div>

        <div class="browse-controls-box">
          <div class="browse-form-group" style="flex: 1; min-width: 200px;">
            <label>${ke(this.browseConfig().queryLabel)}</label>
            <input type="text" id="browse-query" class="browse-input" value="${ke(this.browseQuery)}" placeholder="${ke(this.browseConfig().queryPlaceholder)}">
          </div>
          <div class="browse-form-group" style="min-width: 150px;">
            <label>Sort By</label>
            <select id="browse-sort" class="browse-select">
              ${this.browseConfig().sorts.map(t=>`<option value="${ke(t.value)}" ${this.browseSort===t.value?"selected":""}>${ke(t.label)}</option>`).join("")}
            </select>
          </div>
          <div class="browse-actions" style="display: flex; gap: 8px;">
            <button id="browse-apply-btn" class="btn btn-primary">Apply Filters</button>
            <button id="browse-refresh-btn" class="btn btn-secondary" title="Bypass cache and reload fresh results">${f("refresh-cw")} Refresh</button>
          </div>
        </div>

        <div id="browse-results-container" class="library-grid browse-results-grid">
          <!-- Results will go here -->
        </div>

        <div id="browse-pagination" class="browse-pagination" style="display: none;">
          <button id="browse-load-more-btn" class="btn btn-secondary browse-load-more-btn">Load Next Page</button>
          <div id="browse-loading-indicator" class="browse-loading-indicator" style="display: none;">
             <div class="spinner"></div>
             <p>Loading page <span id="browse-loading-page"></span>...</p>
          </div>
        </div>
      </div>

      <!-- INFO MODAL -->
      <div id="preview-info-modal" class="modal-overlay" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 1000; align-items: center; justify-content: center;">
        <div class="modal-content" style="background: var(--card-bg); max-width: 600px; width: 90%; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; max-height: 90vh;">
           <div id="preview-info-body" style="padding: 1.5rem; overflow-y: auto;">
              <!-- Info content -->
           </div>
           <div style="padding: 1rem 1.5rem; background: var(--bg-color); display: flex; gap: 1rem; justify-content: flex-end; border-top: 1px solid var(--border-color);">
              <button id="preview-close-btn" class="btn btn-secondary">Close</button>
              <button id="preview-add-btn" class="btn btn-primary">Add to Library</button>
              <button id="preview-read-btn" class="btn btn-primary" style="background: var(--success);">${f("book-open")} Read Now</button>
           </div>
        </div>
      </div>

      <!-- TEMPORARY READER FULLSCREEN -->
      <div id="temp-reader-overlay" style="display: none; position: fixed; inset: 0; background: #000; z-index: 2000; flex-direction: column;">
        <div class="reader-toolbar" style="background: rgba(0,0,0,0.8); color: white; padding: 10px 15px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333;">
           <div style="display: flex; align-items: center; gap: 1rem;">
             <button id="temp-reader-close" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; padding: 0;">←</button>
             <h3 id="temp-reader-title" style="margin: 0; font-size: 1.1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 60vw;">Preview</h3>
           </div>
           <div id="temp-reader-counter" style="font-size: 0.9rem; color: #aaa;">0 / 0</div>
        </div>
        <div id="temp-reader-scroll" style="flex: 1; overflow-y: auto; text-align: center; padding: 20px 0; scroll-behavior: smooth;">
           <div id="temp-reader-images" style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
             <!-- Images go here -->
           </div>
        </div>
      </div>
    `,Ue()}renderScraperList(){const t=document.getElementById("scraper-cards-list");if(!t)return;if(this.scrapers.length===0){t.innerHTML=`
        <div class="empty-state">
          <div class="empty-icon">${f("plug")}</div>
          <p>No scrapers found.</p>
        </div>
      `;return}const a=this.scrapers.map(n=>({...n,canSearch:n.supportsSearch===!0,canAdd:!0,canBrowse:n.supportsBrowse===!0})).map(n=>`
        <div class="scraper-info-card">

          <div class="scraper-card-header">
            <div class="scraper-card-icon">${this.getDomainIcon(n.name)}</div>
            <div class="scraper-card-name">
              <h3>${n.name}</h3>
              <span class="scraper-card-patterns">${n.urlPatterns.join(", ")}</span>
            </div>
          </div>

          <div class="scraper-card-body">
            <div class="capability-row">
              <span class="capability-label">${f("search")} Search</span>
              ${n.canSearch?'<span class="capability-pill capability-yes">✓ Supported</span>':'<span class="capability-pill capability-no">✗ Not available</span>'}
            </div>
            <div class="capability-row">
              <span class="capability-label">${f("plus")} Adding</span>
              <span class="capability-pill capability-yes">✓ Supported</span>
            </div>
            <div class="capability-row">
              <span class="capability-label">${f("book-open")} Browsing</span>
              ${n.canBrowse?'<span class="capability-pill capability-yes">✓ Supported</span>':`<span class="capability-pill capability-soon">${f("traffic-cone")} Coming soon</span>`}
            </div>
            ${this.renderSessionRow(n)}
          </div>

          <div class="scraper-card-footer">
            <button
              class="btn btn-secondary scraper-search-card-btn"
              data-scraper="${n.name}"
              ${n.canSearch?"":"disabled"}
              title="${n.canSearch?`Search in ${n.name}`:"Search not supported"}"
            >${f("search")} Search</button>
            <button
              class="btn btn-secondary scraper-browse-card-btn"
              data-scraper="${n.name}"
              ${n.canBrowse?"":"disabled"}
              title="${n.canBrowse?`Browse ${n.name}`:"Browsing coming soon"}"
            >${f("book-open")} Browse</button>
            ${n.supportsSession&&Z.isAdmin?`
            <button
              class="btn btn-secondary scraper-session-solve-btn"
              data-scraper="${ke(n.name)}"
              title="Pass ${ke(n.name)}'s human check inside the scraper's own browser"
            >${f("lock-open")} Solve check</button>
            <button
              class="btn btn-secondary scraper-session-card-btn"
              data-scraper="${ke(n.name)}"
              title="Hand over cookies from a browser that completed ${ke(n.name)}'s human check"
            >Cookies</button>`:""}
          </div>

        </div>
      `);t.innerHTML=a.join("")}getDomainIcon(t){const s=t.toLowerCase();return s.includes("comix")?f("library"):s.includes("mangahere")?f("book-open"):s.includes("nhentai")?f("shield-alert"):s.includes("chained")?f("link"):f("globe")}bindEvents(){const t=document.getElementById("scraper-search-form");t&&t.addEventListener("submit",b=>{b.preventDefault();const g=document.getElementById("scraper-query");g&&g.value.trim()&&(this.currentQuery=g.value.trim(),this.performSearch())});const s=document.getElementById("torrent-search-btn");s&&s.addEventListener("click",async()=>{var y;const b=(((y=document.getElementById("scraper-query"))==null?void 0:y.value)||"").trim();let g=[];try{const C=await v.getBookmarks();g=(Array.isArray(C)?C:C.bookmarks||[]).map($=>({id:$.id,title:$.title,alias:$.alias})).sort(($,x)=>($.alias||$.title).localeCompare(x.alias||x.title))}catch{}mn({query:b,library:g})});const a=document.getElementById("clear-target-btn");a&&a.addEventListener("click",()=>{this.currentTarget="all",this.updateView();const b=document.getElementById("scraper-query");b&&b.focus()}),this.bindCardEvents();const n=document.getElementById("exit-browse-btn");n&&n.addEventListener("click",()=>{this.viewMode="main",this.updateView()});const r=document.getElementById("browse-apply-btn");r&&r.addEventListener("click",()=>{this.browseQuery=document.getElementById("browse-query").value.trim(),this.browseSort=document.getElementById("browse-sort").value,this.browsePage=1,this.browseResults=[],this.performBrowse()});const i=document.getElementById("browse-refresh-btn");i&&i.addEventListener("click",()=>{this.browseQuery=document.getElementById("browse-query").value.trim(),this.browseSort=document.getElementById("browse-sort").value,this.browsePage=1,this.browseResults=[],this.performBrowse(!1,!0)});const c=document.getElementById("browse-query");c&&c.addEventListener("keypress",b=>{b.key==="Enter"&&r.click()});const l=document.getElementById("browse-load-more-btn");l&&l.addEventListener("click",()=>{!this.isBrowsing&&this.browsePage<this.browseTotalPages&&(this.browsePage++,this.performBrowse(!0))});const d=document.getElementById("preview-close-btn");d&&d.addEventListener("click",()=>{this.infoAbortController&&(this.infoAbortController.abort(),this.infoAbortController=null),document.getElementById("preview-info-modal").style.display="none"});const p=document.getElementById("preview-add-btn");p&&p.addEventListener("click",()=>{this.previewInfo&&this.previewInfo.url&&this.openAddModal(this.previewInfo.url,p)});const u=document.getElementById("preview-read-btn");u&&u.addEventListener("click",()=>{u.disabled||(this.infoAbortController&&(this.infoAbortController.abort(),this.infoAbortController=null),this.openTempReader())});const m=document.getElementById("temp-reader-close");m&&m.addEventListener("click",()=>{document.getElementById("temp-reader-overlay").style.display="none"})}async performSearch(){const t=document.getElementById("scraper-results-container"),s=document.getElementById("scraper-search-btn");if(!t||!s)return;this.isSearching=!0,t.style.display="block",s.textContent="Searching...",s.disabled=!0;const a=this.currentTarget==="all"?"all sites":this.currentTarget;t.innerHTML=`
      <div class="loading-state" style="margin-top: 2rem;">
        <div class="spinner"></div>
        <p>Searching ${a} for "${this.currentQuery}"...</p>
        <p class="subtitle">This may take a minute...</p>
      </div>
    `;try{const n=await v.get(`/scrapers/search?q=${encodeURIComponent(this.currentQuery)}&scraper=${encodeURIComponent(this.currentTarget)}`);if(n.success)this.results=n.results||[],this.renderResults();else throw new Error(n.error||"Failed to search scrapers")}catch(n){console.error("Search error",n),t.innerHTML=`<div class="error-state" style="margin-top: 2rem;">Failed to perform search: ${n.message}</div>`}finally{this.isSearching=!1,s.textContent="Search",s.disabled=!1}}renderResults(){const t=document.getElementById("scraper-results-container");if(!t)return;if(this.results.length===0){t.innerHTML=`
        <div class="empty-state" style="margin-top: 2rem;">
          <div class="empty-icon">${f("search-x")}</div>
          <p>No results found for "${this.currentQuery}".</p>
        </div>
      `;return}let s='<div class="library-grid" style="margin-top: 2rem;">';this.results.forEach(a=>{const n=a.cover||"";let r="";n.startsWith("/covers/")?r=n:n&&(r=`/api/scrapers/proxy-cover?url=${encodeURIComponent(n)}`);const i=r?Me(r,"Cover",{kind:"series",self:!0}):be("series");s+=`
        <div class="manga-card scraper-result-card" data-url="${a.url}" style="cursor: pointer;">
          <div class="manga-card-cover">
            ${i}
            <div class="manga-card-badges">
              <span class="badge badge-scraper">${a.website}</span>
              ${a.chapterCount?`<span class="badge badge-chapters">${a.chapterCount} ch</span>`:""}
            </div>
          </div>
          <div class="manga-card-title" title="${a.title}">${a.title}</div>
          <div style="padding: 0 8px 8px;">
            <button class="btn btn-primary add-from-search-btn" data-url="${a.url}" style="width: 100%; font-size: 0.8rem;">+ Add to Library</button>
          </div>
        </div>
      `}),s+="</div>",t.innerHTML=s,setTimeout(()=>{document.querySelectorAll(".scraper-result-card").forEach(a=>{a.addEventListener("click",n=>{n.target.closest(".add-from-search-btn")||window.open(a.dataset.url,"_blank")})}),document.querySelectorAll(".add-from-search-btn").forEach(a=>{a.addEventListener("click",n=>{n.stopPropagation();const r=n.target.dataset.url;this.openAddModal(r,n.target)})})},100)}async _addToLibraryAndWait(t){const s=await v.addBookmark(t);if(!s.jobId)throw new Error("No job ID returned");return new Promise((a,n)=>{const r=setInterval(async()=>{try{const c=(await v.getQueueHistory(20)).find(l=>l.id===s.jobId);c&&(c.status==="completed"?(clearInterval(r),c.result&&c.result.bookmark?a(c.result.bookmark):n(new Error("Job completed but returned no bookmark"))):c.status==="failed"&&(clearInterval(r),n(new Error(c.error))))}catch{}},1e3)})}async openAddModal(t,s){const a=s?s.textContent:"+ Add to Library";s&&(s.textContent="Adding...");try{const n=await this._addToLibraryAndWait(t);document.getElementById("preview-info-modal").style.display="none",window.location.hash=`#/manga/${n.id}`}catch(n){h("Error adding manga: "+n.message,"error")}finally{s&&(s.textContent=a)}}async performBrowse(t=!1,s=!1){const a=document.getElementById("browse-results-container"),n=document.getElementById("browse-load-more-btn"),r=document.getElementById("browse-loading-indicator"),i=document.getElementById("browse-pagination");if(a){this.isBrowsing=!0,t?(n.style.display="none",r.style.display="block",document.getElementById("browse-loading-page").textContent=this.browsePage):(a.innerHTML=`
        <div class="loading-state" style="grid-column: 1/-1; margin-top: 2rem;">
          <div class="spinner"></div>
          <p>Browsing ${this.browseScraper}...</p>
        </div>
      `,i.style.display="none");try{let c=`/scrapers/browse?scraper=${encodeURIComponent(this.browseScraper)}&q=${encodeURIComponent(this.browseQuery)}&sort=${encodeURIComponent(this.browseSort)}&page=${this.browsePage}`;s&&(c+="&refresh=true");const l=await v.get(c);if(l.success)t?this.browseResults=[...this.browseResults,...l.results||[]]:this.browseResults=l.results||[],this.browseTotalPages=l.totalPages||1,this.renderBrowseResults(t);else throw new Error(l.error||"Failed to browse")}catch(c){console.error("Browse error",c),t?h("Failed to load more results: "+c.message,"error"):a.innerHTML=`<div class="error-state" style="grid-column: 1/-1; margin-top: 2rem;">Failed to load browse results: ${c.message}</div>`}finally{this.isBrowsing=!1,t&&(n.style.display="inline-block",r.style.display="none")}}}renderBrowseResults(t){const s=document.getElementById("browse-results-container"),a=document.getElementById("browse-pagination");if(this.browseResults.length===0){s.innerHTML=`
        <div class="empty-state" style="grid-column: 1/-1; margin-top: 2rem;">
          <div class="empty-icon">${f("search-x")}</div>
          <p>No results found.</p>
        </div>
      `,a.style.display="none";return}let n="";this.browseResults.forEach((r,i)=>{const c=r.cover||"";let l="";c.startsWith("/covers/")?l=c:c&&(l=`/api/scrapers/proxy-cover?url=${encodeURIComponent(c)}`);const d=l?Me(l,"Cover",{kind:"series",self:!0}):be("series");n+=`
        <div class="manga-card browse-result-card" data-index="${i}" style="cursor: pointer;">
          <div class="manga-card-cover">
            ${d}
            <div class="manga-card-badges">
              <span class="badge badge-scraper">${r.website||this.browseScraper}</span>
            </div>
          </div>
          <div class="manga-card-title" title="${r.title}">${r.title}</div>
        </div>
      `}),s.innerHTML=n,this.browsePage<this.browseTotalPages?a.style.display="block":a.style.display="none",setTimeout(()=>{document.querySelectorAll(".browse-result-card").forEach(r=>{r.addEventListener("click",()=>{const i=parseInt(r.dataset.index),c=this.browseResults[i];c&&this.openInfoModal(c)})})},100)}async openInfoModal(t){var i;this.infoAbortController&&this.infoAbortController.abort(),this.infoAbortController=new AbortController;const s=this.infoAbortController.signal,a=document.getElementById("preview-info-modal"),n=document.getElementById("preview-info-body"),r=document.getElementById("preview-read-btn");this.previewInfo=t,a.style.display="flex",n.innerHTML=`
      <div style="display: flex; gap: 1.5rem; flex-wrap: wrap;">
         <div style="flex: 0 0 200px; max-width: 100%;">
            <div class="manga-card-cover" style="height: 280px; border-radius: 8px;">
               ${t.cover?`<img src="${t.cover.startsWith("/covers/")?t.cover:"/api/scrapers/proxy-cover?url="+encodeURIComponent(t.cover)}" style="width: 100%; height: 100%; object-fit: cover;">`:be("series")}
            </div>
         </div>
         <div style="flex: 1; min-width: 250px;">
            <h2 style="margin-top: 0; margin-bottom: 0.5rem; font-size: 1.5rem;">${t.title}</h2>
            <p style="color: var(--text-muted); margin-bottom: 1rem;">${t.website||this.browseScraper}</p>
            <div id="preview-extended-info" class="loading-state" style="padding: 1rem 0; min-height: 100px; justify-content: flex-start; align-items: flex-start;">
               <div class="spinner" style="width: 24px; height: 24px; margin-bottom: 0.5rem;"></div>
               <p style="font-size: 0.9rem;">Fetching details...</p>
            </div>
         </div>
      </div>
    `,this._setReadBtnEnabled(r,!1);try{const c=await v.get(`/scrapers/info?url=${encodeURIComponent(t.url)}`,{signal:s});if(c.success&&c.info){this.previewInfo={...this.previewInfo,...c.info},Array.isArray(c.info.chapters)&&c.info.chapters.length>1&&((i=c.info.chapters[0])!=null&&i.url)&&(this.previewInfo.readUrl=c.info.chapters[0].url);let l="";c.info.tags&&c.info.tags.length>0&&(l=`
               <div style="margin-top: 1rem;">
                 <h4 style="margin-bottom: 0.5rem; font-size: 0.9rem; color: var(--text-muted);">Tags</h4>
                 <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                    ${c.info.tags.map(p=>`<span class="badge" style="background: var(--bg-color); border: 1px solid var(--border-color); color: var(--text-color); font-weight: normal; font-size: 0.75rem;">${p}</span>`).join("")}
                 </div>
               </div>
             `);let d="";c.info.artists&&c.info.artists.length>0&&(d=`
               <div style="margin-top: 1rem;">
                 <h4 style="margin-bottom: 0.5rem; font-size: 0.9rem; color: var(--text-muted);">Artists</h4>
                 <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                    ${c.info.artists.map(p=>`<span class="badge badge-chapters">${p}</span>`).join("")}
                 </div>
               </div>
             `),document.getElementById("preview-extended-info").innerHTML=`
             <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 1rem; background: var(--bg-color); padding: 1rem; border-radius: 8px;">
               <div>
                  <div style="font-size: 0.8rem; color: var(--text-muted);">Pages / Ch</div>
                  <div style="font-weight: bold;">${c.info.pageCount||c.info.totalChapters||"?"}</div>
               </div>
               ${c.info.displayId?`
                 <div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">Gallery ID</div>
                    <div style="font-weight: bold;">${c.info.displayId}</div>
                 </div>
               `:""}
             </div>
             ${d}
             ${l}
          `,this._setReadBtnEnabled(r,!0)}else document.getElementById("preview-extended-info").innerHTML='<p class="error-state" style="margin:0; padding:1rem; text-align:left;">Could not fetch extra details.</p>',(this.previewInfo.galleryId||this.previewInfo.url)&&this._setReadBtnEnabled(r,!0)}catch(c){if(c.name==="AbortError"||s.aborted){console.log("Scraper details fetch aborted successfully.");return}console.error("Info error:",c),document.getElementById("preview-extended-info").innerHTML=`<p class="error-state" style="margin:0; padding:1rem; text-align:left;">Failed to load details: ${c.message}</p>`,this._setReadBtnEnabled(r,!0)}}_setReadBtnEnabled(t,s){t&&(t.disabled=!s,t.style.opacity=s?"1":"0.5",t.style.cursor=s?"pointer":"not-allowed",t.style.pointerEvents=s?"auto":"none")}async openTempReader(){if(!this.previewInfo||!this.previewInfo.url&&!this.previewInfo.galleryId)return;const t=this.previewInfo.readUrl||this.previewInfo.url||`https://nhentai.net/g/${this.previewInfo.galleryId}/`,s=this.browseScraper||this.previewInfo.website;sessionStorage.setItem("streamPreviewUrl",t),sessionStorage.setItem("streamPreviewTitle",this.previewInfo.title||"Preview"),s?sessionStorage.setItem("streamPreviewScraper",s):sessionStorage.removeItem("streamPreviewScraper"),document.getElementById("preview-info-modal").style.display="none",window.location.hash="#/read/stream/preview"}}const Sl=new El,xa={disabledMangaIds:[],includeLists:!1,includeTrophies:!1,intervalMs:8e3,shuffle:!1};let R=null;function Cl(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function La(e,t=0){for(let s=e.length-1;s>t;s--){const a=t+Math.floor(Math.random()*(s-t+1));[e[s],e[a]]=[e[a],e[s]]}}function xl(e){let t;return typeof e=="string"?t=e:e&&typeof e=="object"&&(t=e.filename||e.path||e.name||e.url),t?(t.includes("/")&&(t=t.split("/").pop()),t.includes("\\")&&(t=t.split("\\").pop()),t):null}function Ll(e){return f(e==="gallery"?"folder":e==="trophy"?"trophy":"book-open")}function Il(e,t){const s=[];for(const a of e){if(t.has(a.id))continue;const n=a.alias||a.title;for(const r of a.volumes)r.cover&&s.push({url:r.cover,title:n,subtitle:r.name,kind:"volume"})}return s}async function Tl(){var a,n;const e=await v.getFavorites(),t=(a=e.listOrder)!=null&&a.length?e.listOrder:Object.keys(e.favorites||{}),s=[];for(const r of t)for(const i of((n=e.favorites)==null?void 0:n[r])||[])for(const c of i.imagePaths||[]){const l=xl(c);l&&s.push({url:`/api/public/chapter-images/${i.mangaId}/${i.chapterNum}/${encodeURIComponent(l)}`,title:r,subtitle:i.mangaTitle?`${i.mangaTitle} · Ch. ${i.chapterNum}`:`Ch. ${i.chapterNum}`,kind:"gallery"})}return s}async function Ml(e){const t=await v.get("/trophy-pages"),s=await $e.loadBookmarks().catch(()=>[]),a=r=>{const i=s.find(c=>c.id===r);return i?i.alias||i.title:"Trophies"},n=[];for(const[r,i]of Object.entries(t||{}))if(!e.has(r))for(const[c,l]of Object.entries(i||{})){const d=Object.keys(l||{});if(d.length===0)continue;let p;try{p=(await v.getChapterImages(r,c)).images||[]}catch{continue}for(const u of d){const m=p[u];if(!m)continue;let b=typeof m=="string"?m.split("/").pop():(m==null?void 0:m.filename)||(m==null?void 0:m.path);if(b){try{b=decodeURIComponent(b)}catch{}n.push({url:`/api/public/chapter-images/${r}/${c}/${encodeURIComponent(b)}`,title:a(r),subtitle:`Ch. ${c} · Trophy`,kind:"trophy"})}}}return n}function An(){R&&(clearTimeout(R.timer),R.playing&&R.slides.length>1&&(R.timer=setTimeout(()=>_e(R.index+1),R.config.intervalMs)))}function Fs(){if(!R)return;const e=R.slides[R.index],t=document.getElementById("ss-counter"),s=document.getElementById("ss-title"),a=document.getElementById("ss-subtitle");t&&(t.textContent=R.slides.length?`${R.index+1} / ${R.slides.length}`:""),s&&e&&(s.innerHTML=`${Ll(e.kind)} ${Cl(e.title)}`),a&&e&&(a.textContent=e.subtitle||"")}function _e(e){if(!R||R.slides.length===0)return;const t=(e%R.slides.length+R.slides.length)%R.slides.length;R.index=t;const s=R.slides[t],a=++R.loadToken,n=1-R.activeLayer,r=R.layers[n],i=R.layers[R.activeLayer];r.onload=()=>{if(!(!R||a!==R.loadToken)&&(R.activeLayer=n,r.classList.add("active"),i.classList.remove("active"),Fs(),An(),R.slides.length>1)){const c=R.slides[(t+1)%R.slides.length];c&&(new Image().src=c.url)}},r.onerror=()=>{if(!(!R||a!==R.loadToken)){if(R.slides.splice(t,1),R.slides.length===0){Us();return}_e(t)}},r.src=s.url,Fs()}function Ia(e){if(!R)return;R.playing=e;const t=document.getElementById("ss-play");t&&(t.innerHTML=f(e?"pause":"play")),An()}function Le(){if(!R)return;const e=document.getElementById("slideshow");e&&(e.classList.remove("controls-hidden"),clearTimeout(R.hideTimer),R.hideTimer=setTimeout(()=>{var t;(t=document.getElementById("slideshow"))==null||t.classList.add("controls-hidden")},3e3))}function Os(){H.go("/settings")}function Us(){var t;const e=document.getElementById("slideshow");e&&(e.innerHTML=`
        <div class="slideshow-empty">
            ${f("images",{size:48})}
            <p>Nothing to show yet — add covers to your volumes, or enable galleries and trophies in Settings.</p>
            <button id="ss-empty-back" class="btn btn-primary">Back to Settings</button>
        </div>
    `,(t=document.getElementById("ss-empty-back"))==null||t.addEventListener("click",Os))}const Al={mount:async()=>{const e=document.getElementById("app");e.innerHTML=`
            <div class="slideshow" id="slideshow">
                <div class="slideshow-stage" id="ss-stage">
                    <img class="slideshow-img" alt="">
                    <img class="slideshow-img" alt="">
                </div>
                <div class="slideshow-ui">
                    <div class="slideshow-topbar">
                        <button class="slideshow-btn" id="ss-exit" title="Exit slideshow">${f("x")}</button>
                        <div class="slideshow-counter" id="ss-counter"></div>
                        <button class="slideshow-btn" id="ss-fullscreen" title="Toggle fullscreen">${f("maximize")}</button>
                    </div>
                    <div class="slideshow-bottombar">
                        <div class="slideshow-caption">
                            <div class="slideshow-title" id="ss-title"></div>
                            <div class="slideshow-subtitle" id="ss-subtitle"></div>
                        </div>
                        <div class="slideshow-transport">
                            <button class="slideshow-btn" id="ss-prev" title="Previous">${f("chevron-left")}</button>
                            <button class="slideshow-btn" id="ss-play" title="Pause">${f("pause")}</button>
                            <button class="slideshow-btn" id="ss-next" title="Next">${f("chevron-right")}</button>
                        </div>
                    </div>
                </div>
                <div class="slideshow-loading" id="ss-loading">${f("loader",{spin:!0})} Loading covers…</div>
            </div>
        `;const t=document.getElementById("ss-stage");R={slides:[],index:0,playing:!0,timer:null,hideTimer:null,loadToken:0,activeLayer:0,layers:[...t.querySelectorAll(".slideshow-img")],config:{...xa},keyHandler:null,moveHandler:null},document.getElementById("ss-exit").addEventListener("click",Os),document.getElementById("ss-prev").addEventListener("click",()=>{_e(R.index-1),Le()}),document.getElementById("ss-next").addEventListener("click",()=>{_e(R.index+1),Le()}),document.getElementById("ss-play").addEventListener("click",()=>{Ia(!R.playing),Le()}),document.getElementById("ss-fullscreen").addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>h("Fullscreen not supported","info"))}),t.addEventListener("click",l=>{const d=l.clientX/window.innerWidth;if(d<.3)_e(R.index-1),Le();else if(d>.7)_e(R.index+1),Le();else{const p=document.getElementById("slideshow");p.classList.contains("controls-hidden")?Le():(clearTimeout(R.hideTimer),p.classList.add("controls-hidden"))}}),R.keyHandler=l=>{if(R)switch(l.key){case"ArrowLeft":_e(R.index-1),Le();break;case"ArrowRight":_e(R.index+1),Le();break;case" ":l.preventDefault(),Ia(!R.playing),Le();break;case"f":case"F":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"Escape":document.fullscreenElement||Os();break}},document.addEventListener("keydown",R.keyHandler),R.moveHandler=()=>Le(),document.addEventListener("mousemove",R.moveHandler),Le();let s={};try{s=await v.get("/settings")||{}}catch{}R.config={...xa,...s.slideshow||{}};const a=new Set(R.config.disabledMangaIds||[]);let n=[];try{n=await v.getAllVolumes()}catch(l){console.error(l)}R.slides=Il(n,a),R.config.shuffle&&La(R.slides,-1);const r=document.getElementById("ss-loading");R.slides.length>0&&(r==null||r.remove(),_e(0));const i=l=>{var p;if(!R||l.length===0)return;const d=R.slides.length===0;R.slides.push(...l),R.config.shuffle&&La(R.slides,d?-1:R.index),d?((p=document.getElementById("ss-loading"))==null||p.remove(),_e(0)):Fs()},c=[];R.config.includeLists&&c.push(Tl().then(i).catch(l=>console.warn("Slideshow: galleries unavailable",l))),R.config.includeTrophies&&c.push(Ml(a).then(i).catch(l=>console.warn("Slideshow: trophies unavailable",l))),R.slides.length===0&&(c.length===0?Us():Promise.allSettled(c).then(()=>{R&&R.slides.length===0&&Us()}))},unmount:()=>{R&&(clearTimeout(R.timer),clearTimeout(R.hideTimer),document.removeEventListener("keydown",R.keyHandler),document.removeEventListener("mousemove",R.moveHandler),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),R=null)}};class Bl{constructor(){this.routes=new Map,this.currentRoute=null,this.currentView=null}init(){window.addEventListener("hashchange",()=>this.navigate()),this.navigate()}register(t,s){this.routes.set(t,s)}async navigate(){console.log("[Router] navigate called");const s=(window.location.hash.slice(1)||"/").split("?")[0],[a,...n]=s.split("/").filter(Boolean),r=`/${a||""}`;this.currentView&&this.currentView.unmount&&(console.log("[Router] calling unmount on current view"),this.currentView.unmount());let i=this.routes.get(r);!i&&this.routes.has("/")&&(i=this.routes.get("/")),i&&(this.currentRoute=r,this.currentView=i,i.mount&&(console.log("[Router] calling mount on view module"),await i.mount(n)),Ue())}go(t){window.location.hash=t}back(){window.history.back()}reload(){this.currentView&&this.currentView.mount&&(this.currentView.mount(),Ue())}}const H=new Bl;H.register("/",Zr);H.register("/manga",bi);H.register("/read",xo);H.register("/series",Ti);H.register("/settings",Pi);H.register("/admin",Ri);H.register("/favorites",Qi);H.register("/queue",$l);H.register("/scrapers",Sl);H.register("/slideshow",Al);class _l{constructor(){this.currentView=null,this.mangaCache=new Map}async init(){console.log("[App] Initializing...");try{const{user:t}=await v.me();fs(t)}catch(t){if(t.status===401)return;console.warn("[App] Could not load the current user, using the token until the server answers:",t.message),fs(v.tokenUser()||v.lastUser()),this.retryLoadUser()}K.connect(),this.setupSocketListeners(),sl(),H.init(),this.hideLoading(),console.log("[App] Ready")}retryLoadUser(t=5e3){setTimeout(async()=>{try{const{user:s}=await v.me();fs(s)}catch(s){s.status!==401&&this.retryLoadUser(Math.min(t*2,5*60*1e3))}},t)}setupSocketListeners(){K.on(te.CHAPTER_DOWNLOADED,t=>{console.log("[Socket] Chapter downloaded:",t),this.onChapterUpdate(t)}),K.on(te.CHAPTER_HIDDEN,t=>{console.log("[Socket] Chapter hidden:",t),this.onChapterUpdate(t)}),K.on(te.CHAPTER_UNHIDDEN,t=>{console.log("[Socket] Chapter unhidden:",t),this.onChapterUpdate(t)}),K.on(te.MANGA_UPDATED,t=>{console.log("[Socket] Manga updated:",t),this.onMangaUpdate(t)}),K.on(te.DOWNLOAD_PROGRESS,t=>{this.onDownloadProgress(t)}),K.on(te.DOWNLOAD_COMPLETED,t=>{console.log("[Socket] Download completed:",t),this.showToast(`Downloaded: ${t.chapterNumber}`,"success")}),K.on(te.QUEUE_UPDATED,t=>{this.onQueueUpdate(t)}),K.on(te.ACTION_RECORDED,t=>{console.log("[Socket] Action recorded:",t),this.updateUndoButton()}),K.on(te.ACTION_UNDONE,t=>{console.log("[Socket] Action undone:",t),this.showToast("Action undone","info"),this.updateUndoButton()})}onChapterUpdate(t){window.dispatchEvent(new CustomEvent("chapter:update",{detail:t}))}onMangaUpdate(t){this.mangaCache.delete(t.mangaId),window.dispatchEvent(new CustomEvent("manga:update",{detail:t}))}onDownloadProgress(t){window.dispatchEvent(new CustomEvent("download:progress",{detail:t}))}onQueueUpdate(t){window.dispatchEvent(new CustomEvent("queue:update",{detail:t}))}async updateUndoButton(){try{const{undoableCount:t}=await v.getActions({limit:1}),s=document.getElementById("undo-btn");if(s){s.style.display=t>0?"flex":"none";const a=s.querySelector(".count");a&&(a.textContent=t)}}catch{}}showToast(t,s="info"){const a=document.createElement("div");a.className=`toast toast-${s}`,a.textContent=t,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("show")),setTimeout(()=>{a.classList.remove("show"),setTimeout(()=>a.remove(),300)},3e3)}hideLoading(){const t=document.querySelector(".loading-screen");t&&(t.classList.add("hidden"),setTimeout(()=>t.remove(),300))}}const ql=new _l;document.addEventListener("DOMContentLoaded",()=>ql.init());
