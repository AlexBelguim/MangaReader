import{a as w}from"./api-B6XGKvxq.js";const Fe=Object.create(null);Fe.open="0";Fe.close="1";Fe.ping="2";Fe.pong="3";Fe.message="4";Fe.upgrade="5";Fe.noop="6";const Ft=Object.create(null);Object.keys(Fe).forEach(e=>{Ft[Fe[e]]=e});const bs={type:"error",data:"parser error"},Ta=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Aa=typeof ArrayBuffer=="function",Ma=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e&&e.buffer instanceof ArrayBuffer,Hs=({type:e,data:t},s,a)=>Ta&&t instanceof Blob?s?a(t):ra(t,a):Aa&&(t instanceof ArrayBuffer||Ma(t))?s?a(t):ra(new Blob([t]),a):a(Fe[e]+(t||"")),ra=(e,t)=>{const s=new FileReader;return s.onload=function(){const a=s.result.split(",")[1];t("b"+(a||""))},s.readAsDataURL(e)};function oa(e){return e instanceof Uint8Array?e:e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}let hs;function _n(e,t){if(Ta&&e.data instanceof Blob)return e.data.arrayBuffer().then(oa).then(t);if(Aa&&(e.data instanceof ArrayBuffer||Ma(e.data)))return t(oa(e.data));Hs(e,!1,s=>{hs||(hs=new TextEncoder),t(hs.encode(s))})}const ia="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",yt=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let e=0;e<ia.length;e++)yt[ia.charCodeAt(e)]=e;const qn=e=>{let t=e.length*.75,s=e.length,a,n=0,r,i,l,c;e[e.length-1]==="="&&(t--,e[e.length-2]==="="&&t--);const d=new ArrayBuffer(t),p=new Uint8Array(d);for(a=0;a<s;a+=4)r=yt[e.charCodeAt(a)],i=yt[e.charCodeAt(a+1)],l=yt[e.charCodeAt(a+2)],c=yt[e.charCodeAt(a+3)],p[n++]=r<<2|i>>4,p[n++]=(i&15)<<4|l>>2,p[n++]=(l&3)<<6|c&63;return d},Pn=typeof ArrayBuffer=="function",Vs=(e,t)=>{if(typeof e!="string")return{type:"message",data:Ba(e,t)};const s=e.charAt(0);return s==="b"?{type:"message",data:Rn(e.substring(1),t)}:Ft[s]?e.length>1?{type:Ft[s],data:e.substring(1)}:{type:Ft[s]}:bs},Rn=(e,t)=>{if(Pn){const s=qn(e);return Ba(s,t)}else return{base64:!0,data:e}},Ba=(e,t)=>{switch(t){case"blob":return e instanceof Blob?e:new Blob([e]);case"arraybuffer":default:return e instanceof ArrayBuffer?e:e.buffer}},_a="",Dn=(e,t)=>{const s=e.length,a=new Array(s);let n=0;e.forEach((r,i)=>{Hs(r,!1,l=>{a[i]=l,++n===s&&t(a.join(_a))})})},Nn=(e,t)=>{const s=e.split(_a),a=[];for(let n=0;n<s.length;n++){const r=Vs(s[n],t);if(a.push(r),r.type==="error")break}return a};function Fn(){return new TransformStream({transform(e,t){_n(e,s=>{const a=s.length;let n;if(a<126)n=new Uint8Array(1),new DataView(n.buffer).setUint8(0,a);else if(a<65536){n=new Uint8Array(3);const r=new DataView(n.buffer);r.setUint8(0,126),r.setUint16(1,a)}else{n=new Uint8Array(9);const r=new DataView(n.buffer);r.setUint8(0,127),r.setBigUint64(1,BigInt(a))}e.data&&typeof e.data!="string"&&(n[0]|=128),t.enqueue(n),t.enqueue(s)})}})}let ms;function qt(e){return e.reduce((t,s)=>t+s.length,0)}function Pt(e,t){if(e[0].length===t)return e.shift();const s=new Uint8Array(t);let a=0;for(let n=0;n<t;n++)s[n]=e[0][a++],a===e[0].length&&(e.shift(),a=0);return e.length&&a<e[0].length&&(e[0]=e[0].slice(a)),s}function On(e,t){ms||(ms=new TextDecoder);const s=[];let a=0,n=-1,r=!1;return new TransformStream({transform(i,l){for(s.push(i);;){if(a===0){if(qt(s)<1)break;const c=Pt(s,1);r=(c[0]&128)===128,n=c[0]&127,n<126?a=3:n===126?a=1:a=2}else if(a===1){if(qt(s)<2)break;const c=Pt(s,2);n=new DataView(c.buffer,c.byteOffset,c.length).getUint16(0),a=3}else if(a===2){if(qt(s)<8)break;const c=Pt(s,8),d=new DataView(c.buffer,c.byteOffset,c.length),p=d.getUint32(0);if(p>Math.pow(2,21)-1){l.enqueue(bs);break}n=p*Math.pow(2,32)+d.getUint32(4),a=3}else{if(qt(s)<n)break;const c=Pt(s,n);l.enqueue(Vs(r?c:ms.decode(c),t)),a=0}if(n===0||n>e){l.enqueue(bs);break}}}})}const qa=4;function de(e){if(e)return Un(e)}function Un(e){for(var t in de.prototype)e[t]=de.prototype[t];return e}de.prototype.on=de.prototype.addEventListener=function(e,t){return this._callbacks=this._callbacks||{},(this._callbacks["$"+e]=this._callbacks["$"+e]||[]).push(t),this};de.prototype.once=function(e,t){function s(){this.off(e,s),t.apply(this,arguments)}return s.fn=t,this.on(e,s),this};de.prototype.off=de.prototype.removeListener=de.prototype.removeAllListeners=de.prototype.removeEventListener=function(e,t){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var s=this._callbacks["$"+e];if(!s)return this;if(arguments.length==1)return delete this._callbacks["$"+e],this;for(var a,n=0;n<s.length;n++)if(a=s[n],a===t||a.fn===t){s.splice(n,1);break}return s.length===0&&delete this._callbacks["$"+e],this};de.prototype.emit=function(e){this._callbacks=this._callbacks||{};for(var t=new Array(arguments.length-1),s=this._callbacks["$"+e],a=1;a<arguments.length;a++)t[a-1]=arguments[a];if(s){s=s.slice(0);for(var a=0,n=s.length;a<n;++a)s[a].apply(this,t)}return this};de.prototype.emitReserved=de.prototype.emit;de.prototype.listeners=function(e){return this._callbacks=this._callbacks||{},this._callbacks["$"+e]||[]};de.prototype.hasListeners=function(e){return!!this.listeners(e).length};const os=typeof Promise=="function"&&typeof Promise.resolve=="function"?t=>Promise.resolve().then(t):(t,s)=>s(t,0),Ce=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),Hn="arraybuffer";function Pa(e,...t){return t.reduce((s,a)=>(e.hasOwnProperty(a)&&(s[a]=e[a]),s),{})}const Vn=Ce.setTimeout,jn=Ce.clearTimeout;function is(e,t){t.useNativeTimers?(e.setTimeoutFn=Vn.bind(Ce),e.clearTimeoutFn=jn.bind(Ce)):(e.setTimeoutFn=Ce.setTimeout.bind(Ce),e.clearTimeoutFn=Ce.clearTimeout.bind(Ce))}const zn=1.33;function Qn(e){return typeof e=="string"?Wn(e):Math.ceil((e.byteLength||e.size)*zn)}function Wn(e){let t=0,s=0;for(let a=0,n=e.length;a<n;a++)t=e.charCodeAt(a),t<128?s+=1:t<2048?s+=2:t<55296||t>=57344?s+=3:(a++,s+=4);return s}function Ra(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Gn(e){let t="";for(let s in e)e.hasOwnProperty(s)&&(t.length&&(t+="&"),t+=encodeURIComponent(s)+"="+encodeURIComponent(e[s]));return t}function Kn(e){let t={},s=e.split("&");for(let a=0,n=s.length;a<n;a++){let r=s[a].split("=");t[decodeURIComponent(r[0])]=decodeURIComponent(r[1])}return t}class Jn extends Error{constructor(t,s,a){super(t),this.description=s,this.context=a,this.type="TransportError"}}class js extends de{constructor(t){super(),this.writable=!1,is(this,t),this.opts=t,this.query=t.query,this.socket=t.socket,this.supportsBinary=!t.forceBase64}onError(t,s,a){return super.emitReserved("error",new Jn(t,s,a)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(t){this.readyState==="open"&&this.write(t)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(t){const s=Vs(t,this.socket.binaryType);this.onPacket(s)}onPacket(t){super.emitReserved("packet",t)}onClose(t){this.readyState="closed",super.emitReserved("close",t)}pause(t){}createUri(t,s={}){return t+"://"+this._hostname()+this._port()+this.opts.path+this._query(s)}_hostname(){const t=this.opts.hostname;return t.indexOf(":")===-1?t:"["+t+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(t){const s=Gn(t);return s.length?"?"+s:""}}class Yn extends js{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(t){this.readyState="pausing";const s=()=>{this.readyState="paused",t()};if(this._polling||!this.writable){let a=0;this._polling&&(a++,this.once("pollComplete",function(){--a||s()})),this.writable||(a++,this.once("drain",function(){--a||s()}))}else s()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(t){const s=a=>{if(this.readyState==="opening"&&a.type==="open"&&this.onOpen(),a.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(a)};Nn(t,this.socket.binaryType).forEach(s),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const t=()=>{this.write([{type:"close"}])};this.readyState==="open"?t():this.once("open",t)}write(t){this.writable=!1,Dn(t,s=>{this.doWrite(s,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const t=this.opts.secure?"https":"http",s=this.query||{};return this.opts.timestampRequests!==!1&&(s[this.opts.timestampParam]=Ra()),!this.supportsBinary&&!s.sid&&(s.b64=1),this.createUri(t,s)}}let Da=!1;try{Da=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Xn=Da;function Zn(){}class er extends Yn{constructor(t){if(super(t),typeof location<"u"){const s=location.protocol==="https:";let a=location.port;a||(a=s?"443":"80"),this.xd=typeof location<"u"&&t.hostname!==location.hostname||a!==t.port}}doWrite(t,s){const a=this.request({method:"POST",data:t});a.on("success",s),a.on("error",(n,r)=>{this.onError("xhr post error",n,r)})}doPoll(){const t=this.request();t.on("data",this.onData.bind(this)),t.on("error",(s,a)=>{this.onError("xhr poll error",s,a)}),this.pollXhr=t}}class Ne extends de{constructor(t,s,a){super(),this.createRequest=t,is(this,a),this._opts=a,this._method=a.method||"GET",this._uri=s,this._data=a.data!==void 0?a.data:null,this._create()}_create(){var t;const s=Pa(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");s.xdomain=!!this._opts.xd;const a=this._xhr=this.createRequest(s);try{a.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){a.setDisableHeaderCheck&&a.setDisableHeaderCheck(!0);for(let n in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(n)&&a.setRequestHeader(n,this._opts.extraHeaders[n])}}catch{}if(this._method==="POST")try{a.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{a.setRequestHeader("Accept","*/*")}catch{}(t=this._opts.cookieJar)===null||t===void 0||t.addCookies(a),"withCredentials"in a&&(a.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(a.timeout=this._opts.requestTimeout),a.onreadystatechange=()=>{var n;a.readyState===3&&((n=this._opts.cookieJar)===null||n===void 0||n.parseCookies(a.getResponseHeader("set-cookie"))),a.readyState===4&&(a.status===200||a.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof a.status=="number"?a.status:0)},0))},a.send(this._data)}catch(n){this.setTimeoutFn(()=>{this._onError(n)},0);return}typeof document<"u"&&(this._index=Ne.requestsCount++,Ne.requests[this._index]=this)}_onError(t){this.emitReserved("error",t,this._xhr),this._cleanup(!0)}_cleanup(t){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Zn,t)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Ne.requests[this._index],this._xhr=null}}_onLoad(){const t=this._xhr.responseText;t!==null&&(this.emitReserved("data",t),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Ne.requestsCount=0;Ne.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",la);else if(typeof addEventListener=="function"){const e="onpagehide"in Ce?"pagehide":"unload";addEventListener(e,la,!1)}}function la(){for(let e in Ne.requests)Ne.requests.hasOwnProperty(e)&&Ne.requests[e].abort()}const tr=function(){const e=Na({xdomain:!1});return e&&e.responseType!==null}();class sr extends er{constructor(t){super(t);const s=t&&t.forceBase64;this.supportsBinary=tr&&!s}request(t={}){return Object.assign(t,{xd:this.xd},this.opts),new Ne(Na,this.uri(),t)}}function Na(e){const t=e.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!t||Xn))return new XMLHttpRequest}catch{}if(!t)try{return new Ce[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Fa=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class ar extends js{get name(){return"websocket"}doOpen(){const t=this.uri(),s=this.opts.protocols,a=Fa?{}:Pa(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(a.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(t,s,a)}catch(n){return this.emitReserved("error",n)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=t=>this.onClose({description:"websocket connection closed",context:t}),this.ws.onmessage=t=>this.onData(t.data),this.ws.onerror=t=>this.onError("websocket error",t)}write(t){this.writable=!1;for(let s=0;s<t.length;s++){const a=t[s],n=s===t.length-1;Hs(a,this.supportsBinary,r=>{try{this.doWrite(a,r)}catch{}n&&os(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const t=this.opts.secure?"wss":"ws",s=this.query||{};return this.opts.timestampRequests&&(s[this.opts.timestampParam]=Ra()),this.supportsBinary||(s.b64=1),this.createUri(t,s)}}const gs=Ce.WebSocket||Ce.MozWebSocket;class nr extends ar{createSocket(t,s,a){return Fa?new gs(t,s,a):s?new gs(t,s):new gs(t)}doWrite(t,s){this.ws.send(s)}}class rr extends js{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(t){return this.emitReserved("error",t)}this._transport.closed.then(()=>{this.onClose()}).catch(t=>{this.onError("webtransport error",t)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(t=>{const s=On(Number.MAX_SAFE_INTEGER,this.socket.binaryType),a=t.readable.pipeThrough(s).getReader(),n=Fn();n.readable.pipeTo(t.writable),this._writer=n.writable.getWriter();const r=()=>{a.read().then(({done:l,value:c})=>{l||(this.onPacket(c),r())}).catch(l=>{})};r();const i={type:"open"};this.query.sid&&(i.data=`{"sid":"${this.query.sid}"}`),this._writer.write(i).then(()=>this.onOpen())})})}write(t){this.writable=!1;for(let s=0;s<t.length;s++){const a=t[s],n=s===t.length-1;this._writer.write(a).then(()=>{n&&os(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var t;(t=this._transport)===null||t===void 0||t.close()}}const or={websocket:nr,webtransport:rr,polling:sr},ir=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,lr=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function ws(e){if(e.length>8e3)throw"URI too long";const t=e,s=e.indexOf("["),a=e.indexOf("]");s!=-1&&a!=-1&&(e=e.substring(0,s)+e.substring(s,a).replace(/:/g,";")+e.substring(a,e.length));let n=ir.exec(e||""),r={},i=14;for(;i--;)r[lr[i]]=n[i]||"";return s!=-1&&a!=-1&&(r.source=t,r.host=r.host.substring(1,r.host.length-1).replace(/;/g,":"),r.authority=r.authority.replace("[","").replace("]","").replace(/;/g,":"),r.ipv6uri=!0),r.pathNames=cr(r,r.path),r.queryKey=dr(r,r.query),r}function cr(e,t){const s=/\/{2,9}/g,a=t.replace(s,"/").split("/");return(t.slice(0,1)=="/"||t.length===0)&&a.splice(0,1),t.slice(-1)=="/"&&a.splice(a.length-1,1),a}function dr(e,t){const s={};return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(a,n,r){n&&(s[n]=r)}),s}const ks=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ot=[];ks&&addEventListener("offline",()=>{Ot.forEach(e=>e())},!1);class Ke extends de{constructor(t,s){if(super(),this.binaryType=Hn,this.writeBuffer=[],this._prevBufferLen=0,this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,t&&typeof t=="object"&&(s=t,t=null),t){const a=ws(t);s.hostname=a.host,s.secure=a.protocol==="https"||a.protocol==="wss",s.port=a.port,a.query&&(s.query=a.query)}else s.host&&(s.hostname=ws(s.host).host);is(this,s),this.secure=s.secure!=null?s.secure:typeof location<"u"&&location.protocol==="https:",s.hostname&&!s.port&&(s.port=this.secure?"443":"80"),this.hostname=s.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=s.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),this.transports=[],this._transportsByName={},s.transports.forEach(a=>{const n=a.prototype.name;this.transports.push(n),this._transportsByName[n]=a}),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},s),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Kn(this.opts.query)),ks&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ot.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(t){const s=Object.assign({},this.opts.query);s.EIO=qa,s.transport=t,this.id&&(s.sid=this.id);const a=Object.assign({},this.opts,{query:s,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[t]);return new this._transportsByName[t](a)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const t=this.opts.rememberUpgrade&&Ke.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const s=this.createTransport(t);s.open(),this.setTransport(s)}setTransport(t){this.transport&&this.transport.removeAllListeners(),this.transport=t,t.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",s=>this._onClose("transport close",s))}onOpen(){this.readyState="open",Ke.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush()}_onPacket(t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",t),this.emitReserved("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const s=new Error("server error");s.code=t.data,this._onError(s);break;case"message":this.emitReserved("data",t.data),this.emitReserved("message",t.data);break}}onHandshake(t){this.emitReserved("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this._pingInterval=t.pingInterval,this._pingTimeout=t.pingTimeout,this._maxPayload=t.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const t=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+t,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},t),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const t=this._getWritablePackets();this.transport.send(t),this._prevBufferLen=t.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let s=1;for(let a=0;a<this.writeBuffer.length;a++){const n=this.writeBuffer[a].data;if(n&&(s+=Qn(n)),a>0&&s>this._maxPayload)return this.writeBuffer.slice(0,a);s+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const t=Date.now()>this._pingTimeoutTime;return t&&(this._pingTimeoutTime=0,os(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),t}write(t,s,a){return this._sendPacket("message",t,s,a),this}send(t,s,a){return this._sendPacket("message",t,s,a),this}_sendPacket(t,s,a,n){if(typeof s=="function"&&(n=s,s=void 0),typeof a=="function"&&(n=a,a=null),this.readyState==="closing"||this.readyState==="closed")return;a=a||{},a.compress=a.compress!==!1;const r={type:t,data:s,options:a};this.emitReserved("packetCreate",r),this.writeBuffer.push(r),n&&this.once("flush",n),this.flush()}close(){const t=()=>{this._onClose("forced close"),this.transport.close()},s=()=>{this.off("upgrade",s),this.off("upgradeError",s),t()},a=()=>{this.once("upgrade",s),this.once("upgradeError",s)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?a():t()}):this.upgrading?a():t()),this}_onError(t){if(Ke.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",t),this._onClose("transport error",t)}_onClose(t,s){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),ks&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const a=Ot.indexOf(this._offlineEventListener);a!==-1&&Ot.splice(a,1)}this.readyState="closed",this.id=null,this.emitReserved("close",t,s),this.writeBuffer=[],this._prevBufferLen=0}}}Ke.protocol=qa;class ur extends Ke{constructor(){super(...arguments),this._upgrades=[]}onOpen(){if(super.onOpen(),this.readyState==="open"&&this.opts.upgrade)for(let t=0;t<this._upgrades.length;t++)this._probe(this._upgrades[t])}_probe(t){let s=this.createTransport(t),a=!1;Ke.priorWebsocketSuccess=!1;const n=()=>{a||(s.send([{type:"ping",data:"probe"}]),s.once("packet",u=>{if(!a)if(u.type==="pong"&&u.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",s),!s)return;Ke.priorWebsocketSuccess=s.name==="websocket",this.transport.pause(()=>{a||this.readyState!=="closed"&&(p(),this.setTransport(s),s.send([{type:"upgrade"}]),this.emitReserved("upgrade",s),s=null,this.upgrading=!1,this.flush())})}else{const m=new Error("probe error");m.transport=s.name,this.emitReserved("upgradeError",m)}}))};function r(){a||(a=!0,p(),s.close(),s=null)}const i=u=>{const m=new Error("probe error: "+u);m.transport=s.name,r(),this.emitReserved("upgradeError",m)};function l(){i("transport closed")}function c(){i("socket closed")}function d(u){s&&u.name!==s.name&&r()}const p=()=>{s.removeListener("open",n),s.removeListener("error",i),s.removeListener("close",l),this.off("close",c),this.off("upgrading",d)};s.once("open",n),s.once("error",i),s.once("close",l),this.once("close",c),this.once("upgrading",d),this._upgrades.indexOf("webtransport")!==-1&&t!=="webtransport"?this.setTimeoutFn(()=>{a||s.open()},200):s.open()}onHandshake(t){this._upgrades=this._filterUpgrades(t.upgrades),super.onHandshake(t)}_filterUpgrades(t){const s=[];for(let a=0;a<t.length;a++)~this.transports.indexOf(t[a])&&s.push(t[a]);return s}}let pr=class extends ur{constructor(t,s={}){const a=typeof t=="object"?t:s;(!a.transports||a.transports&&typeof a.transports[0]=="string")&&(a.transports=(a.transports||["polling","websocket","webtransport"]).map(n=>or[n]).filter(n=>!!n)),super(t,a)}};function hr(e,t="",s){let a=e;s=s||typeof location<"u"&&location,e==null&&(e=s.protocol+"//"+s.host),typeof e=="string"&&(e.charAt(0)==="/"&&(e.charAt(1)==="/"?e=s.protocol+e:e=s.host+e),/^(https?|wss?):\/\//.test(e)||(typeof s<"u"?e=s.protocol+"//"+e:e="https://"+e),a=ws(e)),a.port||(/^(http|ws)$/.test(a.protocol)?a.port="80":/^(http|ws)s$/.test(a.protocol)&&(a.port="443")),a.path=a.path||"/";const r=a.host.indexOf(":")!==-1?"["+a.host+"]":a.host;return a.id=a.protocol+"://"+r+":"+a.port+t,a.href=a.protocol+"://"+r+(s&&s.port===a.port?"":":"+a.port),a}const mr=typeof ArrayBuffer=="function",gr=e=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(e):e.buffer instanceof ArrayBuffer,Oa=Object.prototype.toString,fr=typeof Blob=="function"||typeof Blob<"u"&&Oa.call(Blob)==="[object BlobConstructor]",vr=typeof File=="function"||typeof File<"u"&&Oa.call(File)==="[object FileConstructor]";function zs(e){return mr&&(e instanceof ArrayBuffer||gr(e))||fr&&e instanceof Blob||vr&&e instanceof File}function Ut(e,t){if(!e||typeof e!="object")return!1;if(Array.isArray(e)){for(let s=0,a=e.length;s<a;s++)if(Ut(e[s]))return!0;return!1}if(zs(e))return!0;if(e.toJSON&&typeof e.toJSON=="function"&&arguments.length===1)return Ut(e.toJSON(),!0);for(const s in e)if(Object.prototype.hasOwnProperty.call(e,s)&&Ut(e[s]))return!0;return!1}function yr(e){const t=[],s=e.data,a=e;return a.data=$s(s,t),a.attachments=t.length,{packet:a,buffers:t}}function $s(e,t){if(!e)return e;if(zs(e)){const s={_placeholder:!0,num:t.length};return t.push(e),s}else if(Array.isArray(e)){const s=new Array(e.length);for(let a=0;a<e.length;a++)s[a]=$s(e[a],t);return s}else if(typeof e=="object"&&!(e instanceof Date)){const s={};for(const a in e)Object.prototype.hasOwnProperty.call(e,a)&&(s[a]=$s(e[a],t));return s}return e}function br(e,t){return e.data=Es(e.data,t),delete e.attachments,e}function Es(e,t){if(!e)return e;if(e&&e._placeholder===!0){if(typeof e.num=="number"&&e.num>=0&&e.num<t.length)return t[e.num];throw new Error("illegal attachments")}else if(Array.isArray(e))for(let s=0;s<e.length;s++)e[s]=Es(e[s],t);else if(typeof e=="object")for(const s in e)Object.prototype.hasOwnProperty.call(e,s)&&(e[s]=Es(e[s],t));return e}const wr=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var J;(function(e){e[e.CONNECT=0]="CONNECT",e[e.DISCONNECT=1]="DISCONNECT",e[e.EVENT=2]="EVENT",e[e.ACK=3]="ACK",e[e.CONNECT_ERROR=4]="CONNECT_ERROR",e[e.BINARY_EVENT=5]="BINARY_EVENT",e[e.BINARY_ACK=6]="BINARY_ACK"})(J||(J={}));class kr{constructor(t){this.replacer=t}encode(t){return(t.type===J.EVENT||t.type===J.ACK)&&Ut(t)?this.encodeAsBinary({type:t.type===J.EVENT?J.BINARY_EVENT:J.BINARY_ACK,nsp:t.nsp,data:t.data,id:t.id}):[this.encodeAsString(t)]}encodeAsString(t){let s=""+t.type;return(t.type===J.BINARY_EVENT||t.type===J.BINARY_ACK)&&(s+=t.attachments+"-"),t.nsp&&t.nsp!=="/"&&(s+=t.nsp+","),t.id!=null&&(s+=t.id),t.data!=null&&(s+=JSON.stringify(t.data,this.replacer)),s}encodeAsBinary(t){const s=yr(t),a=this.encodeAsString(s.packet),n=s.buffers;return n.unshift(a),n}}class Qs extends de{constructor(t){super(),this.reviver=t}add(t){let s;if(typeof t=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");s=this.decodeString(t);const a=s.type===J.BINARY_EVENT;a||s.type===J.BINARY_ACK?(s.type=a?J.EVENT:J.ACK,this.reconstructor=new $r(s),s.attachments===0&&super.emitReserved("decoded",s)):super.emitReserved("decoded",s)}else if(zs(t)||t.base64)if(this.reconstructor)s=this.reconstructor.takeBinaryData(t),s&&(this.reconstructor=null,super.emitReserved("decoded",s));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+t)}decodeString(t){let s=0;const a={type:Number(t.charAt(0))};if(J[a.type]===void 0)throw new Error("unknown packet type "+a.type);if(a.type===J.BINARY_EVENT||a.type===J.BINARY_ACK){const r=s+1;for(;t.charAt(++s)!=="-"&&s!=t.length;);const i=t.substring(r,s);if(i!=Number(i)||t.charAt(s)!=="-")throw new Error("Illegal attachments");a.attachments=Number(i)}if(t.charAt(s+1)==="/"){const r=s+1;for(;++s&&!(t.charAt(s)===","||s===t.length););a.nsp=t.substring(r,s)}else a.nsp="/";const n=t.charAt(s+1);if(n!==""&&Number(n)==n){const r=s+1;for(;++s;){const i=t.charAt(s);if(i==null||Number(i)!=i){--s;break}if(s===t.length)break}a.id=Number(t.substring(r,s+1))}if(t.charAt(++s)){const r=this.tryParse(t.substr(s));if(Qs.isPayloadValid(a.type,r))a.data=r;else throw new Error("invalid payload")}return a}tryParse(t){try{return JSON.parse(t,this.reviver)}catch{return!1}}static isPayloadValid(t,s){switch(t){case J.CONNECT:return ca(s);case J.DISCONNECT:return s===void 0;case J.CONNECT_ERROR:return typeof s=="string"||ca(s);case J.EVENT:case J.BINARY_EVENT:return Array.isArray(s)&&(typeof s[0]=="number"||typeof s[0]=="string"&&wr.indexOf(s[0])===-1);case J.ACK:case J.BINARY_ACK:return Array.isArray(s)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class $r{constructor(t){this.packet=t,this.buffers=[],this.reconPack=t}takeBinaryData(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){const s=br(this.reconPack,this.buffers);return this.finishedReconstruction(),s}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}function ca(e){return Object.prototype.toString.call(e)==="[object Object]"}const Er=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Qs,Encoder:kr,get PacketType(){return J}},Symbol.toStringTag,{value:"Module"}));function Te(e,t,s){return e.on(t,s),function(){e.off(t,s)}}const Sr=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Ua extends de{constructor(t,s,a){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=t,this.nsp=s,a&&a.auth&&(this.auth=a.auth),this._opts=Object.assign({},a),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const t=this.io;this.subs=[Te(t,"open",this.onopen.bind(this)),Te(t,"packet",this.onpacket.bind(this)),Te(t,"error",this.onerror.bind(this)),Te(t,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...t){return t.unshift("message"),this.emit.apply(this,t),this}emit(t,...s){var a,n,r;if(Sr.hasOwnProperty(t))throw new Error('"'+t.toString()+'" is a reserved event name');if(s.unshift(t),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(s),this;const i={type:J.EVENT,data:s};if(i.options={},i.options.compress=this.flags.compress!==!1,typeof s[s.length-1]=="function"){const p=this.ids++,u=s.pop();this._registerAckCallback(p,u),i.id=p}const l=(n=(a=this.io.engine)===null||a===void 0?void 0:a.transport)===null||n===void 0?void 0:n.writable,c=this.connected&&!(!((r=this.io.engine)===null||r===void 0)&&r._hasPingExpired());return this.flags.volatile&&!l||(c?(this.notifyOutgoingListeners(i),this.packet(i)):this.sendBuffer.push(i)),this.flags={},this}_registerAckCallback(t,s){var a;const n=(a=this.flags.timeout)!==null&&a!==void 0?a:this._opts.ackTimeout;if(n===void 0){this.acks[t]=s;return}const r=this.io.setTimeoutFn(()=>{delete this.acks[t];for(let l=0;l<this.sendBuffer.length;l++)this.sendBuffer[l].id===t&&this.sendBuffer.splice(l,1);s.call(this,new Error("operation has timed out"))},n),i=(...l)=>{this.io.clearTimeoutFn(r),s.apply(this,l)};i.withError=!0,this.acks[t]=i}emitWithAck(t,...s){return new Promise((a,n)=>{const r=(i,l)=>i?n(i):a(l);r.withError=!0,s.push(r),this.emit(t,...s)})}_addToQueue(t){let s;typeof t[t.length-1]=="function"&&(s=t.pop());const a={id:this._queueSeq++,tryCount:0,pending:!1,args:t,flags:Object.assign({fromQueue:!0},this.flags)};t.push((n,...r)=>(this._queue[0],n!==null?a.tryCount>this._opts.retries&&(this._queue.shift(),s&&s(n)):(this._queue.shift(),s&&s(null,...r)),a.pending=!1,this._drainQueue())),this._queue.push(a),this._drainQueue()}_drainQueue(t=!1){if(!this.connected||this._queue.length===0)return;const s=this._queue[0];s.pending&&!t||(s.pending=!0,s.tryCount++,this.flags=s.flags,this.emit.apply(this,s.args))}packet(t){t.nsp=this.nsp,this.io._packet(t)}onopen(){typeof this.auth=="function"?this.auth(t=>{this._sendConnectPacket(t)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(t){this.packet({type:J.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},t):t})}onerror(t){this.connected||this.emitReserved("connect_error",t)}onclose(t,s){this.connected=!1,delete this.id,this.emitReserved("disconnect",t,s),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(t=>{if(!this.sendBuffer.some(a=>String(a.id)===t)){const a=this.acks[t];delete this.acks[t],a.withError&&a.call(this,new Error("socket has been disconnected"))}})}onpacket(t){if(t.nsp===this.nsp)switch(t.type){case J.CONNECT:t.data&&t.data.sid?this.onconnect(t.data.sid,t.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case J.EVENT:case J.BINARY_EVENT:this.onevent(t);break;case J.ACK:case J.BINARY_ACK:this.onack(t);break;case J.DISCONNECT:this.ondisconnect();break;case J.CONNECT_ERROR:this.destroy();const a=new Error(t.data.message);a.data=t.data.data,this.emitReserved("connect_error",a);break}}onevent(t){const s=t.data||[];t.id!=null&&s.push(this.ack(t.id)),this.connected?this.emitEvent(s):this.receiveBuffer.push(Object.freeze(s))}emitEvent(t){if(this._anyListeners&&this._anyListeners.length){const s=this._anyListeners.slice();for(const a of s)a.apply(this,t)}super.emit.apply(this,t),this._pid&&t.length&&typeof t[t.length-1]=="string"&&(this._lastOffset=t[t.length-1])}ack(t){const s=this;let a=!1;return function(...n){a||(a=!0,s.packet({type:J.ACK,id:t,data:n}))}}onack(t){const s=this.acks[t.id];typeof s=="function"&&(delete this.acks[t.id],s.withError&&t.data.unshift(null),s.apply(this,t.data))}onconnect(t,s){this.id=t,this.recovered=s&&this._pid===s,this._pid=s,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(t=>this.emitEvent(t)),this.receiveBuffer=[],this.sendBuffer.forEach(t=>{this.notifyOutgoingListeners(t),this.packet(t)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(t=>t()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:J.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(t){return this.flags.compress=t,this}get volatile(){return this.flags.volatile=!0,this}timeout(t){return this.flags.timeout=t,this}onAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(t),this}prependAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(t),this}offAny(t){if(!this._anyListeners)return this;if(t){const s=this._anyListeners;for(let a=0;a<s.length;a++)if(t===s[a])return s.splice(a,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(t),this}prependAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(t),this}offAnyOutgoing(t){if(!this._anyOutgoingListeners)return this;if(t){const s=this._anyOutgoingListeners;for(let a=0;a<s.length;a++)if(t===s[a])return s.splice(a,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(t){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const s=this._anyOutgoingListeners.slice();for(const a of s)a.apply(this,t.data)}}}function pt(e){e=e||{},this.ms=e.min||100,this.max=e.max||1e4,this.factor=e.factor||2,this.jitter=e.jitter>0&&e.jitter<=1?e.jitter:0,this.attempts=0}pt.prototype.duration=function(){var e=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var t=Math.random(),s=Math.floor(t*this.jitter*e);e=Math.floor(t*10)&1?e+s:e-s}return Math.min(e,this.max)|0};pt.prototype.reset=function(){this.attempts=0};pt.prototype.setMin=function(e){this.ms=e};pt.prototype.setMax=function(e){this.max=e};pt.prototype.setJitter=function(e){this.jitter=e};class Ss extends de{constructor(t,s){var a;super(),this.nsps={},this.subs=[],t&&typeof t=="object"&&(s=t,t=void 0),s=s||{},s.path=s.path||"/socket.io",this.opts=s,is(this,s),this.reconnection(s.reconnection!==!1),this.reconnectionAttempts(s.reconnectionAttempts||1/0),this.reconnectionDelay(s.reconnectionDelay||1e3),this.reconnectionDelayMax(s.reconnectionDelayMax||5e3),this.randomizationFactor((a=s.randomizationFactor)!==null&&a!==void 0?a:.5),this.backoff=new pt({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(s.timeout==null?2e4:s.timeout),this._readyState="closed",this.uri=t;const n=s.parser||Er;this.encoder=new n.Encoder,this.decoder=new n.Decoder,this._autoConnect=s.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(t){return arguments.length?(this._reconnection=!!t,t||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(t){return t===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=t,this)}reconnectionDelay(t){var s;return t===void 0?this._reconnectionDelay:(this._reconnectionDelay=t,(s=this.backoff)===null||s===void 0||s.setMin(t),this)}randomizationFactor(t){var s;return t===void 0?this._randomizationFactor:(this._randomizationFactor=t,(s=this.backoff)===null||s===void 0||s.setJitter(t),this)}reconnectionDelayMax(t){var s;return t===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=t,(s=this.backoff)===null||s===void 0||s.setMax(t),this)}timeout(t){return arguments.length?(this._timeout=t,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(t){if(~this._readyState.indexOf("open"))return this;this.engine=new pr(this.uri,this.opts);const s=this.engine,a=this;this._readyState="opening",this.skipReconnect=!1;const n=Te(s,"open",function(){a.onopen(),t&&t()}),r=l=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",l),t?t(l):this.maybeReconnectOnOpen()},i=Te(s,"error",r);if(this._timeout!==!1){const l=this._timeout,c=this.setTimeoutFn(()=>{n(),r(new Error("timeout")),s.close()},l);this.opts.autoUnref&&c.unref(),this.subs.push(()=>{this.clearTimeoutFn(c)})}return this.subs.push(n),this.subs.push(i),this}connect(t){return this.open(t)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const t=this.engine;this.subs.push(Te(t,"ping",this.onping.bind(this)),Te(t,"data",this.ondata.bind(this)),Te(t,"error",this.onerror.bind(this)),Te(t,"close",this.onclose.bind(this)),Te(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(t){try{this.decoder.add(t)}catch(s){this.onclose("parse error",s)}}ondecoded(t){os(()=>{this.emitReserved("packet",t)},this.setTimeoutFn)}onerror(t){this.emitReserved("error",t)}socket(t,s){let a=this.nsps[t];return a?this._autoConnect&&!a.active&&a.connect():(a=new Ua(this,t,s),this.nsps[t]=a),a}_destroy(t){const s=Object.keys(this.nsps);for(const a of s)if(this.nsps[a].active)return;this._close()}_packet(t){const s=this.encoder.encode(t);for(let a=0;a<s.length;a++)this.engine.write(s[a],t.options)}cleanup(){this.subs.forEach(t=>t()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(t,s){var a;this.cleanup(),(a=this.engine)===null||a===void 0||a.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",t,s),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const t=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const s=this.backoff.duration();this._reconnecting=!0;const a=this.setTimeoutFn(()=>{t.skipReconnect||(this.emitReserved("reconnect_attempt",t.backoff.attempts),!t.skipReconnect&&t.open(n=>{n?(t._reconnecting=!1,t.reconnect(),this.emitReserved("reconnect_error",n)):t.onreconnect()}))},s);this.opts.autoUnref&&a.unref(),this.subs.push(()=>{this.clearTimeoutFn(a)})}}onreconnect(){const t=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",t)}}const gt={};function Ct(e,t){typeof e=="object"&&(t=e,e=void 0),t=t||{};const s=hr(e,t.path||"/socket.io"),a=s.source,n=s.id,r=s.path,i=gt[n]&&r in gt[n].nsps,l=t.forceNew||t["force new connection"]||t.multiplex===!1||i;let c;return l?c=new Ss(a,t):(gt[n]||(gt[n]=new Ss(a,t)),c=gt[n]),s.query&&!t.query&&(t.query=s.queryKey),c.socket(s.path,t)}Object.assign(Ct,{Manager:Ss,Socket:Ua,io:Ct,connect:Ct});class Cr{constructor(){this.socket=null,this.listeners=new Map,this.subscribedMangas=new Set}connect(){var t;(t=this.socket)!=null&&t.connected||(this.socket=Ct({autoConnect:!0,reconnection:!0,reconnectionDelay:1e3,reconnectionAttempts:10}),this.socket.on("connect",()=>{console.log("[Socket] Connected:",this.socket.id),this.subscribedMangas.forEach(s=>{this.socket.emit("subscribe:manga",s)}),this.socket.emit("subscribe:global")}),this.socket.on("disconnect",s=>{console.log("[Socket] Disconnected:",s)}),this.socket.on("connect_error",s=>{console.error("[Socket] Connection error:",s.message)}))}disconnect(){this.socket&&(this.socket.disconnect(),this.socket=null)}subscribeToManga(t){var s;this.subscribedMangas.add(t),(s=this.socket)!=null&&s.connected&&this.socket.emit("subscribe:manga",t)}unsubscribeFromManga(t){var s;this.subscribedMangas.delete(t),(s=this.socket)!=null&&s.connected&&this.socket.emit("unsubscribe:manga",t)}on(t,s){this.listeners.has(t)||this.listeners.set(t,new Set),this.listeners.get(t).add(s),this.socket&&this.socket.on(t,s)}off(t,s){this.listeners.has(t)&&this.listeners.get(t).delete(s),this.socket&&this.socket.off(t,s)}emit(t,s){var a;(a=this.socket)!=null&&a.connected&&this.socket.emit(t,s)}}const te={CHAPTER_DOWNLOADED:"chapter:downloaded",CHAPTER_HIDDEN:"chapter:hidden",CHAPTER_UNHIDDEN:"chapter:unhidden",MANGA_UPDATED:"manga:updated",MANGA_ADDED:"manga:added",MANGA_DELETED:"manga:deleted",DOWNLOAD_PROGRESS:"download:progress",DOWNLOAD_COMPLETED:"download:completed",QUEUE_UPDATED:"queue:updated",ACTION_RECORDED:"action:recorded",ACTION_UNDONE:"action:undone",SITE_CHALLENGE:"site:challenge",SITE_CHALLENGE_CLEARED:"site:challenge-cleared",SITE_SESSION:"site:session",TORRENT_UPDATE:"torrent:update",IMPORT_PROGRESS:"import:progress"},K=new Cr,ye={bookmarks:[],series:[],categories:[],favorites:{favorites:{},listOrder:[]}},Me=new Set,ce=new Map,bt=new Map;function xr(e){return ye[e]}function Lr(e,t){ye[e]=t,Me.add(e),At(e)}function Ir(e,t){return bt.has(e)||bt.set(e,new Set),bt.get(e).add(t),()=>{var s;return(s=bt.get(e))==null?void 0:s.delete(t)}}function At(e){const t=bt.get(e);t&&t.forEach(s=>s(ye[e]))}function wt(e){Me.delete(e),ce.delete(e)}function Tr(e){return Me.has(e)}async function kt(e=!1){if(!e&&Me.has("bookmarks"))return ye.bookmarks;if(ce.has("bookmarks"))return ce.get("bookmarks");const t=w.getBookmarks().then(s=>(ye.bookmarks=s||[],Me.add("bookmarks"),ce.delete("bookmarks"),At("bookmarks"),ye.bookmarks)).catch(s=>{throw ce.delete("bookmarks"),s});return ce.set("bookmarks",t),t}async function Ar(e=!1){if(!e&&Me.has("series"))return ye.series;if(ce.has("series"))return ce.get("series");const t=w.get("/series").then(s=>(ye.series=s||[],Me.add("series"),ce.delete("series"),At("series"),ye.series)).catch(s=>{throw ce.delete("series"),s});return ce.set("series",t),t}async function Mr(e=!1){if(!e&&Me.has("categories"))return ye.categories;if(ce.has("categories"))return ce.get("categories");const t=w.get("/categories").then(s=>(ye.categories=s.categories||[],Me.add("categories"),ce.delete("categories"),At("categories"),ye.categories)).catch(s=>{throw ce.delete("categories"),s});return ce.set("categories",t),t}async function Br(e=!1){if(!e&&Me.has("favorites"))return ye.favorites;if(ce.has("favorites"))return ce.get("favorites");const t=w.getFavorites().then(s=>(ye.favorites=s||{favorites:{},listOrder:[]},Me.add("favorites"),ce.delete("favorites"),At("favorites"),ye.favorites)).catch(s=>{throw ce.delete("favorites"),s});return ce.set("favorites",t),t}function _r(){K.on(te.MANGA_UPDATED,()=>{wt("bookmarks"),kt(!0)}),K.on(te.MANGA_ADDED,()=>{wt("bookmarks"),kt(!0)}),K.on(te.MANGA_DELETED,()=>{wt("bookmarks"),kt(!0)}),K.on(te.DOWNLOAD_COMPLETED,()=>{wt("bookmarks"),kt(!0)})}_r();const ke={get:xr,set:Lr,subscribe:Ir,invalidate:wt,isLoaded:Tr,loadBookmarks:kt,loadSeries:Ar,loadCategories:Mr,loadFavorites:Br};function g(e,t="info"){document.querySelectorAll(".toast").forEach(n=>{n.classList.contains("show")&&n.classList.remove("show")});const a=document.createElement("div");a.className=`toast toast-${t}`,a.textContent=e,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("show")),setTimeout(()=>{a.classList.remove("show"),setTimeout(()=>a.remove(),300)},3e3)}const qr={library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',"book-open":'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',"book-marked":'<path d="M10 2v8l3-3 3 3V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',"layout-grid":'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',"circle-plus":'<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',check:'<path d="M20 6 9 17l-5-5"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',"trash-2":'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',"undo-2":'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',scissors:'<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',palette:'<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',save:'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"eye-off":'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',circle:'<circle cx="12" cy="12" r="10"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',"lock-open":'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',"shield-alert":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',"circle-help":'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',"traffic-cone":'<path d="M9.3 6.2a4.55 4.55 0 0 0 5.4 0"/><path d="M7.9 10.7c.9.8 2.4 1.3 4.1 1.3s3.2-.5 4.1-1.3"/><path d="M13.9 3.5a1.93 1.93 0 0 0-3.8 0L6.1 19.5a1.93 1.93 0 0 0 1.9 2.5h8a1.93 1.93 0 0 0 1.9-2.5z"/><path d="M2 21h20"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',"alarm-clock":'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/>',loader:'<path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',"search-x":'<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',list:'<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',"list-checks":'<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',"log-out":'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',sliders:'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',images:'<path d="M18 22H4a2 2 0 0 1-2-2V6"/><path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"/><circle cx="12" cy="8" r="2"/><rect width="16" height="16" x="6" y="2" rx="2"/>',"columns-2":'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>',"rectangle-vertical":'<rect width="12" height="20" x="6" y="2" rx="2"/>',maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',"arrow-left-right":'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M3 21v-5h5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>',"rotate-cw":'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',"wifi-off":'<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',plug:'<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"message-circle":'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'};function f(e,t={}){const s=qr[e];if(!s)return console.warn("[icons] unknown icon:",e),"";const{size:a,cls:n="",title:r,spin:i=!1}=t,l=["icon",i?"icon-spin":"",n].filter(Boolean).join(" "),c=a?` width="${a}" height="${a}"`:"",d=r?` role="img" aria-label="${String(r).replace(/"/g,"&quot;")}"`:' aria-hidden="true"';return`<svg class="${l}"${c} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${d}>${s}</svg>`}function be(e="book"){return`<div class="placeholder" data-icon="${e}"></div>`}function Be(e,t,s={}){const{kind:a="book",self:n=!1,attrs:r=""}=s,i=String(t??"").replace(/"/g,"&quot;"),l=`<div class=&quot;placeholder&quot; data-icon=&quot;${a}&quot;></div>`,c=n?"this.outerHTML":"this.parentElement.innerHTML";return`<img src="${e}" alt="${i}" loading="lazy"${r?" "+r:""} onerror="${c}='${l}'">`}const da=`${f("folder")} Scan Folder`,ua=`${f("loader",{spin:!0})} Scanning...`;async function Pr(e,t,s){try{e&&(e.disabled=!0,e.innerHTML=ua),t&&(t.innerHTML=ua),g("Scanning downloads folder...","info");const n=(await w.scanLibrary()).found||[];if(n.length===0){g("Scan complete: No new manga found","info"),s&&s();return}Rr(n,s)}catch(a){g("Scan failed: "+a.message,"error")}finally{e&&(e.disabled=!1,e.innerHTML=da),t&&(t.innerHTML=da)}}async function Rr(e,t){const s=document.createElement("div");s.id="import-modal-overlay",s.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;";const a=document.createElement("div");a.style.cssText="background:var(--bg-primary);border-radius:8px;padding:24px;max-width:500px;width:90%;max-height:80vh;overflow-y:auto;",a.innerHTML=`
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
  `,s.appendChild(a),document.body.appendChild(s),document.getElementById("import-cancel-btn").addEventListener("click",()=>{s.remove()}),document.getElementById("import-all-btn").addEventListener("click",async()=>{const n=document.querySelectorAll(".import-checkbox:checked"),r=Array.from(n).map(c=>c.dataset.folder);if(r.length===0){g("No folders selected","warning");return}const i=document.getElementById("import-all-btn");i.disabled=!0,i.textContent="Importing...";let l=0;for(const c of r)try{await w.importLocalManga(c),l++}catch(d){console.error("Failed to import",c,d)}s.remove(),g(`Imported ${l} manga`,"success"),t&&t()}),s.addEventListener("click",n=>{n.target===s&&s.remove()})}function Dr(e={}){const{size:t,stroke:s="currentColor",accent:a="var(--accent-primary, #E03A2F)",strokeWidth:n=2,cls:r=""}=e,i=t?` width="${t}" height="${t}"`:"";return`<svg class="${`logo-mark ${r}`.trim()}"${i} viewBox="0 0 24 24" fill="none" stroke="${s}" stroke-width="${n}" stroke-linejoin="round" aria-hidden="true"><polygon points="3,3 10.5,3 8.5,21 3,21"/><polygon points="13,3 21,3 21,10.5 12.17,10.5" fill="${a}" stroke="${a}"/><polygon points="11.89,13 21,13 21,21 11,21"/></svg>`}function pa(){return`${Dr()}<span class="logo-text">Manga<span>Reader</span></span>`}const ee={user:null,get isAdmin(){var e;return((e=this.user)==null?void 0:e.role)==="admin"},get isDemo(){var e;return((e=this.user)==null?void 0:e.role)==="demo"},get canDownload(){var e;return this.isAdmin||!this.isDemo&&!!((e=this.user)!=null&&e.canDownload)},get canEdit(){var e;return this.isAdmin||!this.isDemo&&!!((e=this.user)!=null&&e.canEdit)}};function fs(e){ee.user=e||null}function ve(e="manga"){if(ee.isDemo)return`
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
  `;const t=ee.isAdmin?`<a href="#/admin" class="btn btn-secondary" title="Admin">${f("wrench",{title:"Admin"})}</a>`:"",s=ee.isAdmin?`<a href="#/admin" class="mobile-menu-item">${f("wrench")} Admin</a>`:"",a=ee.canDownload?`<button class="btn btn-secondary" id="scan-btn">${f("folder")} Scan Folder</button>`:"",n=ee.canDownload?`<button class="mobile-menu-item" id="mobile-scan-btn">${f("folder")} Scan Folder</button>`:"",r=ee.canEdit?e==="series"?`<button class="btn btn-primary" id="add-series-btn">${f("plus")} Add Series</button>`:`<button class="btn btn-primary" id="add-manga-btn">${f("plus")} Add Manga</button>`:"",i=ee.canEdit?e==="series"?`<button class="mobile-menu-item primary" id="mobile-add-series-btn">${f("plus")} Add Series</button>`:`<button class="mobile-menu-item primary" id="mobile-add-btn">${f("plus")} Add Manga</button>`:"";return`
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
  `}function je(){const e=document.querySelector("header");if(e&&e.dataset.listenersBound)return;e&&(e.dataset.listenersBound="true");const t=document.getElementById("hamburger-btn"),s=document.getElementById("mobile-menu");t&&s&&t.addEventListener("click",()=>{s.classList.toggle("hidden")});const a=document.getElementById("logout-btn"),n=document.getElementById("mobile-logout-btn"),r=()=>{var C;localStorage.removeItem("manga_auth_token");let $=!1;try{$=!!((C=JSON.parse(localStorage.getItem("manga_user")||"null"))!=null&&C.homeLogin)}catch{}localStorage.removeItem("manga_user"),window.location.href=$?"/_home/logout":"/login.html"};a&&a.addEventListener("click",r),n&&n.addEventListener("click",r);const i=document.getElementById("demo-exit-btn");i&&i.addEventListener("click",$=>{$.preventDefault(),localStorage.removeItem("manga_auth_token"),window.location.href="/login.html"}),document.querySelectorAll("[data-view]").forEach($=>{$.addEventListener("click",()=>{const C=$.dataset.view;localStorage.setItem("library_view_mode",C),document.querySelectorAll("[data-view]").forEach(I=>{I.classList.toggle("active",I.dataset.view===C)}),window.dispatchEvent(new CustomEvent("viewModeChange",{detail:{mode:C}}))})});const l=document.querySelector(".logo");l&&l.addEventListener("click",$=>{localStorage.removeItem("library_active_category"),localStorage.removeItem("library_artist_filter"),localStorage.removeItem("library_search"),ke.loadBookmarks(!0).catch(()=>{}),window.dispatchEvent(new CustomEvent("clearFilters"))});const c=document.getElementById("favorites-btn"),d=document.getElementById("mobile-favorites-btn"),p=$=>{$.preventDefault(),V.go("/favorites")};c&&c.addEventListener("click",p),d&&d.addEventListener("click",p);const u=document.getElementById("queue-nav-btn");u&&u.addEventListener("click",$=>{$.preventDefault(),V.go("/queue")});const m=document.getElementById("add-manga-btn"),k=document.getElementById("mobile-add-btn"),v=()=>{document.getElementById("add-modal")||(sessionStorage.setItem("open_add_modal","1"),V.go("/"))};m&&m.addEventListener("click",v),k&&k.addEventListener("click",v);const b=document.getElementById("scan-btn"),E=document.getElementById("mobile-scan-btn");if(b||E){const $=()=>{Pr(b,E,async()=>{await ke.loadBookmarks(!0),V.reload()})};b&&b.addEventListener("click",$),E&&E.addEventListener("click",$)}}const Ha="app-dialog-modal";function Ue(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ws(){var e;(e=document.getElementById(Ha))==null||e.remove()}function Va({title:e,message:t,body:s="",confirmText:a="OK",cancelText:n="Cancel",danger:r=!1}){Ws();const i=document.createElement("div");return i.id=Ha,i.className="modal open app-dialog",i.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content app-dialog-content" role="dialog" aria-modal="true" ${e?`aria-label="${Ue(e)}"`:""}>
            ${e?`<div class="modal-header"><h2>${Ue(e)}</h2></div>`:""}
            <div class="app-dialog-body">
                ${t?`<p class="app-dialog-message">${Ue(t)}</p>`:""}
                ${s}
            </div>
            <div class="app-dialog-footer">
                <button type="button" class="btn btn-secondary" data-act="cancel">${Ue(n)}</button>
                <button type="button" class="btn ${r?"btn-danger":"btn-primary"}" data-act="ok">${Ue(a)}</button>
            </div>
        </div>
    `,document.body.appendChild(i),i}function re(e,t={}){const{option:s=null,...a}=t,n=s?`<label class="app-dialog-option"><input type="checkbox" id="app-dialog-option"> ${Ue(s)}</label>`:"";return new Promise(r=>{const i=Va({message:e,body:n,confirmText:a.confirmText||(a.danger?"Delete":"OK"),...a}),l=d=>{var u;const p=s?!!((u=i.querySelector("#app-dialog-option"))!=null&&u.checked):void 0;document.removeEventListener("keydown",c,!0),Ws(),r(s?{ok:d,option:p}:d)},c=d=>{var p;d.key==="Escape"?(d.stopImmediatePropagation(),d.preventDefault(),l(!1)):d.key==="Enter"&&((p=document.activeElement)==null?void 0:p.tagName)!=="BUTTON"&&(d.stopImmediatePropagation(),d.preventDefault(),l(!0))};document.addEventListener("keydown",c,!0),i.querySelector(".modal-overlay").addEventListener("click",()=>l(!1)),i.querySelector('[data-act="cancel"]').addEventListener("click",()=>l(!1)),i.querySelector('[data-act="ok"]').addEventListener("click",()=>l(!0)),i.querySelector('[data-act="ok"]').focus()})}function ja(e,t={}){const{value:s="",placeholder:a="",type:n="text",...r}=t,i=`<input class="app-dialog-input" id="app-dialog-input" type="${Ue(n)}" value="${Ue(s)}" placeholder="${Ue(a)}" autocomplete="off">`;return new Promise(l=>{const c=Va({message:e,body:i,confirmText:r.confirmText||"OK",...r}),d=c.querySelector("#app-dialog-input"),p=m=>{const k=d.value;document.removeEventListener("keydown",u,!0),Ws(),l(m?k:null)},u=m=>{m.key==="Escape"?(m.stopImmediatePropagation(),m.preventDefault(),p(!1)):m.key==="Enter"&&(m.stopImmediatePropagation(),m.preventDefault(),p(!0))};document.addEventListener("keydown",u,!0),c.querySelector(".modal-overlay").addEventListener("click",()=>p(!1)),c.querySelector('[data-act="cancel"]').addEventListener("click",()=>p(!1)),c.querySelector('[data-act="ok"]').addEventListener("click",()=>p(!0)),d.focus(),d.select()})}const Kt={series:"any",downloads:"any",reading:"any",source:"any",monitor:"any"};function Nr(){try{const e=JSON.parse(localStorage.getItem("library_filters")||"{}");return{...Kt,...e&&typeof e=="object"?e:{}}}catch{return{...Kt}}}let M={bookmarks:[],series:[],favorites:{favorites:{},listOrder:[]},activeCategory:localStorage.getItem("library_active_category")||null,artistFilter:null,searchQuery:localStorage.getItem("library_search")||"",searchAuthor:localStorage.getItem("library_search_author")||null,searchAuthorSource:localStorage.getItem("library_search_author_source")||null,sortBy:localStorage.getItem("library_sort")||"updated",filters:Nr(),viewMode:"manga",loading:!0},Jt=[],Xe=null;function Fr(){localStorage.setItem("library_filters",JSON.stringify(M.filters))}function Or(e){var i,l,c;const t=new Set(e.excludedChapters||[]),s=new Set((e.chapters||[]).filter(d=>!t.has(d.number)).map(d=>d.number)).size||e.uniqueChapters||0,a=e.downloadedCount??((i=e.downloadedChapters)==null?void 0:i.length)??0,n=e.readCount??((l=e.readChapters)==null?void 0:l.length)??0,r=(e.updatedCount??((c=e.updatedChapters)==null?void 0:c.length)??0)>0;return{total:s,downloaded:a,read:n,updates:r}}const Ur=[{key:"series",label:"Series",options:[{value:"none",label:"Not in a series",test:e=>!e.series},{value:"in",label:"In a series",test:e=>!!e.series}]},{key:"downloads",label:"Downloads",options:[{value:"none",label:"Nothing downloaded",test:(e,t)=>t.downloaded===0},{value:"partial",label:"Partly downloaded",test:(e,t)=>t.downloaded>0&&t.downloaded<t.total},{value:"complete",label:"Fully downloaded",test:(e,t)=>t.total>0&&t.downloaded>=t.total}]},{key:"reading",label:"Reading",options:[{value:"unread",label:"Not started",test:(e,t)=>t.read===0},{value:"progress",label:"In progress",test:(e,t)=>t.read>0&&t.read<t.total},{value:"finished",label:"Finished",test:(e,t)=>t.total>0&&t.read>=t.total},{value:"updates",label:"New chapters",test:(e,t)=>t.updates}]},{key:"source",label:"Source",options:[]},{key:"monitor",label:"Auto-check",options:[{value:"on",label:"On",test:e=>!!e.autoCheck},{value:"off",label:"Off",test:e=>!e.autoCheck}]}];function Hr(){const t=[...new Set(M.bookmarks.filter(s=>s.source!=="local"&&s.website).map(s=>s.website))].sort().map(s=>({value:`site:${s}`,label:s,test:a=>a.source!=="local"&&a.website===s}));return M.bookmarks.some(s=>s.source==="local")&&t.unshift({value:"local",label:"Local files",test:s=>s.source==="local"}),t}function za(){return Ur.map(e=>e.key==="source"?{...e,options:Hr()}:e)}function Qa(){return Object.values(M.filters).filter(e=>e&&e!=="any").length}function Vr(e){const s=za().map(a=>({g:a,option:a.options.find(n=>n.value===M.filters[a.key])})).filter(a=>a.option);return s.length===0?e:e.filter(a=>{const n=Or(a);return s.every(({option:r})=>r.test(a,n))})}function Yt(e){return String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}function jr(e){return[...e].sort((t,s)=>{var a,n;switch(M.sortBy){case"az":return(t.alias||t.title).localeCompare(s.alias||s.title);case"za":return(s.alias||s.title).localeCompare(t.alias||t.title);case"lastread":return(s.lastReadAt||"").localeCompare(t.lastReadAt||"");case"chapters":{const r=((a=t.chapters)==null?void 0:a.length)||t.uniqueChapters||0;return(((n=s.chapters)==null?void 0:n.length)||s.uniqueChapters||0)-r}case"updated":default:return(s.updatedAt||"").localeCompare(t.updatedAt||"")}})}function ls(){let e=M.bookmarks;const t=(Array.isArray(M.categories)?M.categories:[]).filter(s=>typeof s=="object"?s.isNsfw:!1).map(s=>s.name);if(M.activeCategory==="__nsfw__"?e=e.filter(s=>(s.categories||[]).some(a=>t.includes(a))):M.activeCategory?e=e.filter(s=>(s.categories||[]).includes(M.activeCategory)):t.length>0&&(e=e.filter(s=>!(s.categories||[]).some(a=>t.includes(a)))),M.artistFilter&&(e=e.filter(s=>(s.artists||[]).includes(M.artistFilter))),M.searchQuery){const s=M.searchQuery.toLowerCase();e=e.filter(a=>(a.title||"").toLowerCase().includes(s)||(a.alias||"").toLowerCase().includes(s)||(a.artists||[]).some(n=>n.toLowerCase().includes(s)))}return e=Vr(e),jr(e)}function zr(e){const t=Qa(),s=za().filter(a=>a.options.length>0);return`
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
              <button type="button" class="filter-chip ${M.filters[a.key]==="any"||!M.filters[a.key]?"active":""}" data-group="${a.key}" data-value="any">Any</button>
              ${a.options.map(n=>`<button type="button" class="filter-chip ${M.filters[a.key]===n.value?"active":""}" data-group="${a.key}" data-value="${Yt(n.value)}">${Yt(n.label)}</button>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
    <span class="library-count" id="library-count" title="Shown / in library">${e} / ${M.bookmarks.length}</span>
  `}function ha(){const e=document.getElementById("library-grid");if(!e)return;const t=ls();e.innerHTML=t.map(cs).join("")||ds();const s=document.getElementById("library-count");s&&(s.textContent=`${t.length} / ${M.bookmarks.length}`);const a=Qa(),n=document.getElementById("library-filter-btn");n&&(n.classList.toggle("has-filter",a>0),n.innerHTML=`${f("sliders")} Filter${a?` · ${a}`:""}`);const r=document.getElementById("library-filter-reset");r&&(r.hidden=a===0),document.querySelectorAll("#library-filter-menu .filter-chip").forEach(i=>{const l=M.filters[i.dataset.group]||"any";i.classList.toggle("active",i.dataset.value===l)})}function cs(e){var p,u,m;const t=e.alias||e.title,s=e.downloadedCount??((p=e.downloadedChapters)==null?void 0:p.length)??0,a=new Set(e.excludedChapters||[]),n=(e.chapters||[]).filter(k=>!a.has(k.number)),r=new Set(n.map(k=>k.number)).size||e.uniqueChapters||0,i=e.readCount??((u=e.readChapters)==null?void 0:u.length)??0,l=(e.updatedCount??((m=e.updatedChapters)==null?void 0:m.length)??0)>0,c=e.localCover?`/api/public/covers/${e.id}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover,d=e.source==="local";return`
    <div class="manga-card" data-id="${e.id}">
      <div class="manga-card-cover">
        ${c?Be(c,t,{kind:d?"local":"book"}):be(d?"local":"book")}
        <div class="manga-card-badges">
          ${i>0?`<span class="badge badge-read" title="Read">${i}</span>`:""}
          <span class="badge badge-chapters" title="Total">${r}</span>
          ${s>0?`<span class="badge badge-downloaded" title="Downloaded">${s}</span>`:""}
          ${l?'<span class="badge badge-warning" title="Updates available">!</span>':""}
          ${e.autoCheck?`<span class="badge badge-monitored" title="Auto-check enabled">${f("alarm-clock",{title:"Auto-check enabled"})}</span>`:""}
          ${M.activeCategory==="Favorites"?`<span class="badge badge-play" title="Click to Read">${f("play",{title:"Click to Read"})}</span>`:""}
        </div>
      </div>
      <div class="manga-card-title">${t}</div>
    </div>
  `}function ds(){return`
    <div class="empty-state">
      <h2>No manga in your library</h2>
      <p>Click "Add Manga" to get started!</p>
      <button class="btn btn-primary" id="empty-add-btn">+ Add Manga</button>
    </div>
  `}function Qr(e){var n;const t=e.alias||e.title,s=((n=e.entries)==null?void 0:n.length)||e.entry_count||0;let a=null;return e.localCover&&e.coverBookmarkId?a=`/api/public/covers/${e.coverBookmarkId}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover&&(a=e.cover),`
    <div class="manga-card series-card" data-series-id="${e.id}">
      <div class="manga-card-cover">
        ${a?Be(a,t,{kind:"series"}):be("series")}
        <div class="manga-card-badges">
          <span class="badge badge-series">Series</span>
          <span class="badge badge-chapters">${s} entries</span>
        </div>
      </div>
      <div class="manga-card-title">${t}</div>
    </div>
  `}function Xt(){const e=localStorage.getItem("library_view_mode");if(e&&e!==M.viewMode&&(M.viewMode=e),M.activeCategory==="Favorites")return V.go("/favorites"),"";let t="";if(M.viewMode==="series"){const s=M.series.map(Qr).join("");t=`
      <div class="library-grid" id="library-grid">
        ${M.loading?'<div class="loading-spinner"></div>':s||'<div class="empty-state"><h2>No series yet</h2><p>Create a series to group related manga together.</p><button class="btn btn-primary" id="empty-add-series-btn">+ Create Series</button></div>'}
      </div>
    `}else{const s=ls(),n=M.searchAuthor&&M.searchQuery===M.searchAuthor?`
      <div class="manga-card search-sources-card" id="search-sources-card" title="Search online sources for ${Yt(M.searchAuthor)}"
           style="display:flex;align-items:center;justify-content:center;cursor:pointer;border:2px dashed var(--border-color, #3a3a4a);background:transparent;min-height:220px;text-align:center;">
        <div style="padding:1rem;color:var(--text-muted, #9aa);">
          <div style="font-size:2.5rem;line-height:1;margin-bottom:.5rem;">＋</div>
          <div style="font-size:.85rem;">Search sources for<br><strong style="color:var(--text-color, #fff);">${Yt(M.searchAuthor)}</strong></div>
        </div>
      </div>`:"",r=s.map(cs).join("")+n;t=`
      <div class="library-controls">
        <div class="search-bar">
          <span class="search-icon">${f("search")}</span>
          <input type="text" id="library-search" placeholder="Search manga or author..." value="${M.searchQuery}" autocomplete="off">
          ${M.searchQuery?'<button class="search-clear" id="search-clear">×</button>':""}
        </div>
        <select class="sort-select" id="library-sort">
          <option value="updated" ${M.sortBy==="updated"?"selected":""}>Recently Updated</option>
          <option value="az" ${M.sortBy==="az"?"selected":""}>A → Z</option>
          <option value="za" ${M.sortBy==="za"?"selected":""}>Z → A</option>
          <option value="lastread" ${M.sortBy==="lastread"?"selected":""}>Last Read</option>
          <option value="chapters" ${M.sortBy==="chapters"?"selected":""}>Most Chapters</option>
        </select>
        ${zr(s.length)}
      </div>
      ${M.artistFilter?`
        <div class="artist-filter-badge" id="artist-filter-badge">
          <span class="artist-filter-icon">${f("palette")}</span>
          <span class="artist-filter-name">${M.artistFilter}</span>
          <span class="artist-filter-clear">×</span>
        </div>
      `:""}
      <div class="library-grid" id="library-grid">
        ${M.loading?'<div class="loading-spinner"></div>':r||ds()}
      </div>
    `}return`
    ${ve(M.viewMode)}
    <div class="container">
      ${t}
    </div>
    ${Wr()}
    ${Kr()}
    ${Jr()}
  `}function Wr(){const{activeCategory:e}=M,s=(Array.isArray(M.categories)?M.categories:[]).map(n=>typeof n=="object"?n:{name:n,isNsfw:!1}),a=s.some(n=>n.isNsfw);return`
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
    ${Gr()}
      `}function Gr(){const t=(Array.isArray(M.categories)?M.categories:[]).map(s=>typeof s=="object"?s:{name:s,isNsfw:!1});return`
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
  `}function Kr(){return`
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
      `}function Jr(){return`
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
      `}function Cs(){M.activeCategory=null,M.artistFilter=null,M.searchQuery="",M.searchAuthor=null,M.searchAuthorSource=null,M.filters={...Kt},localStorage.removeItem("library_active_category"),localStorage.removeItem("library_artist_filter"),localStorage.removeItem("library_search"),localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source"),localStorage.removeItem("library_filters"),Se()}function Yr(){const e=document.getElementById("library-filter-btn"),t=document.getElementById("library-filter-menu");!e||!t||(e.addEventListener("click",s=>{s.stopPropagation();const a=t.classList.toggle("hidden")===!1;e.setAttribute("aria-expanded",String(a))}),t.addEventListener("click",s=>{s.stopPropagation();const a=s.target.closest(".filter-chip");if(a){M.filters[a.dataset.group]=a.dataset.value,Fr(),ha();return}s.target.closest("#library-filter-reset")&&(M.filters={...Kt},localStorage.removeItem("library_filters"),ha())}),Xe&&document.removeEventListener("click",Xe),Xe=s=>{!t.classList.contains("hidden")&&!s.target.closest("#library-filter")&&(t.classList.add("hidden"),e.setAttribute("aria-expanded","false"))},document.addEventListener("click",Xe))}async function xs(e){const t=e.target.closest(".manga-card");if(t){if(t.classList.contains("gallery-card")){const n=t.dataset.gallery;V.go(`/read/gallery/${encodeURIComponent(n)}`);return}const s=t.dataset.id,a=t.dataset.seriesId;if(a){V.go(`/series/${a}`);return}if(s){if(M.activeCategory==="Favorites"){const n=M.bookmarks.find(r=>r.id===s);if(n){let r=n.last_read_chapter;if(!r&&n.chapters&&n.chapters.length>0&&(r=[...n.chapters].sort((l,c)=>l.number-c.number)[0].number),r){V.go(`/read/${s}/${r}`);return}else g("No chapters available to read","warning")}}V.go(`/manga/${s}`)}}}function Wa(){var O,N,Y,z,ae;const e=document.getElementById("app");e.removeEventListener("click",xs),e.addEventListener("click",xs),window._libraryViewModeListenerSet||(window._libraryViewModeListenerSet=!0,window.addEventListener("viewModeChange",U=>{M.viewMode=U.detail.mode;const S=document.getElementById("app");S.innerHTML=Xt(),Wa(),je()}));const t=document.getElementById("category-fab-btn"),s=document.getElementById("category-fab-menu");t&&s&&(t.addEventListener("click",()=>{s.classList.toggle("hidden")}),s.addEventListener("click",U=>{const S=U.target.closest(".category-menu-item");if(S){const A=S.dataset.category||null;Xr(A),s.classList.add("hidden")}})),(O=document.getElementById("manage-categories-btn"))==null||O.addEventListener("click",U=>{U.stopPropagation();const S=document.getElementById("manage-categories-modal");S&&S.classList.add("open")}),(N=document.getElementById("close-manage-categories-btn"))==null||N.addEventListener("click",()=>{var U;(U=document.getElementById("manage-categories-modal"))==null||U.classList.remove("open")}),(Y=document.querySelector("#manage-categories-modal .modal-overlay"))==null||Y.addEventListener("click",()=>{var U;(U=document.getElementById("manage-categories-modal"))==null||U.classList.remove("open")}),(z=document.querySelector("#manage-categories-modal .modal-close"))==null||z.addEventListener("click",()=>{var U;(U=document.getElementById("manage-categories-modal"))==null||U.classList.remove("open")}),(ae=document.getElementById("add-category-btn"))==null||ae.addEventListener("click",async()=>{var A;const U=document.getElementById("new-category-input"),S=(A=U==null?void 0:U.value)==null?void 0:A.trim();if(S)try{await w.post("/categories",{name:S}),U.value="",g("Category added","success"),await rt(!0),Se()}catch(R){g("Failed: "+R.message,"error")}}),document.querySelectorAll(".nsfw-toggle").forEach(U=>{U.addEventListener("change",async S=>{const A=U.dataset.category;try{await w.put(`/categories/${encodeURIComponent(A)}/nsfw`,{isNsfw:U.checked}),g(`${A} ${U.checked?"marked as 18+":"unmarked"}`,"success"),await rt(!0),Se()}catch(R){g("Failed: "+R.message,"error"),U.checked=!U.checked}})}),document.querySelectorAll(".delete-category-btn").forEach(U=>{U.addEventListener("click",async()=>{const S=U.dataset.category;if(await re(`Delete category "${S}"?`,{danger:!0}))try{await w.delete(`/categories/${encodeURIComponent(S)}`),g("Category deleted","success"),M.activeCategory===S&&(M.activeCategory=null,localStorage.removeItem("library_active_category")),await rt(!0),Se()}catch(A){g("Failed: "+A.message,"error")}})});const a=document.getElementById("artist-filter-badge");a&&a.addEventListener("click",()=>{M.artistFilter=null,localStorage.removeItem("library_artist_filter"),Se()});const n=document.getElementById("library-search");n&&(n.addEventListener("input",U=>{var A;M.searchQuery=U.target.value,localStorage.setItem("library_search",U.target.value),M.searchAuthor=null,M.searchAuthorSource=null,localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source");const S=document.getElementById("library-grid");if(S){const R=ls();S.innerHTML=R.map(cs).join("")||ds();const D=document.getElementById("search-clear");!D&&M.searchQuery?(n.parentElement.insertAdjacentHTML("beforeend",'<button class="search-clear" id="search-clear">×</button>'),(A=document.getElementById("search-clear"))==null||A.addEventListener("click",()=>{M.searchQuery="",M.searchAuthor=null,M.searchAuthorSource=null,localStorage.removeItem("library_search"),localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source"),n.value="",Se()})):D&&!M.searchQuery&&D.remove()}}),M.searchQuery&&n.focus());const r=document.getElementById("search-clear");r&&r.addEventListener("click",()=>{M.searchQuery="",M.searchAuthor=null,M.searchAuthorSource=null,localStorage.removeItem("library_search"),localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source"),Se()});const i=document.getElementById("search-sources-card");i&&i.addEventListener("click",()=>{const U=M.searchAuthor||M.searchQuery,S=M.searchAuthorSource||"nhentai.net";U&&(window.location.hash=`#/scrapers?browse=${encodeURIComponent(S)}&q=${encodeURIComponent(U)}`)});const l=document.getElementById("library-sort");l&&l.addEventListener("change",U=>{M.sortBy=U.target.value,localStorage.setItem("library_sort",M.sortBy),Se()}),Yr(),window.removeEventListener("clearFilters",Cs),window.addEventListener("clearFilters",Cs);const c=document.getElementById("add-manga-btn"),d=document.getElementById("mobile-add-btn"),p=document.getElementById("add-modal"),u=document.getElementById("add-modal-close"),m=document.getElementById("add-modal-cancel"),k=document.getElementById("add-modal-submit"),v=document.getElementById("mobile-menu"),b=()=>{v&&v.classList.add("hidden"),p&&p.classList.add("open")};c&&c.addEventListener("click",b),d&&d.addEventListener("click",b),u&&u.addEventListener("click",()=>p.classList.remove("open")),m&&m.addEventListener("click",()=>p.classList.remove("open")),k&&k.addEventListener("click",async()=>{const U=document.getElementById("manga-url"),S=U.value.trim();if(!S){g("Please enter a URL","error");return}try{k.disabled=!0,k.textContent="Adding...",await w.addBookmark(S),g("Manga added successfully!","success"),p.classList.remove("open"),U.value="",await rt(),Se()}catch(A){g("Failed to add manga: "+A.message,"error")}finally{k.disabled=!1,k.textContent="Add"}});const E=document.getElementById("add-series-btn"),$=document.getElementById("mobile-add-series-btn"),C=document.getElementById("add-series-modal"),I=document.getElementById("add-series-modal-close"),q=document.getElementById("add-series-modal-cancel"),T=document.getElementById("add-series-modal-submit"),F=document.getElementById("mobile-menu");if((E||$)&&C){const U=()=>{F&&F.classList.add("hidden"),C.classList.add("open")};E&&E.addEventListener("click",U),$&&$.addEventListener("click",U)}I&&I.addEventListener("click",()=>C.classList.remove("open")),q&&q.addEventListener("click",()=>C.classList.remove("open")),T&&T.addEventListener("click",async()=>{const U=document.getElementById("series-title"),S=document.getElementById("series-alias"),A=U.value.trim(),R=S.value.trim();if(!A){g("Please enter a title","error");return}try{T.disabled=!0,T.textContent="Creating...",await w.createSeries(A,R),g("Series created successfully!","success"),C.classList.remove("open"),U.value="",S.value="",await rt(!0),Se()}catch(D){g("Failed to create series: "+D.message,"error")}finally{T.disabled=!1,T.textContent="Create"}});const h=C==null?void 0:C.querySelector(".modal-overlay");h&&h.addEventListener("click",()=>C.classList.remove("open"));const y=document.getElementById("empty-add-btn");y&&p&&y.addEventListener("click",()=>p.classList.add("open"));const L=document.getElementById("empty-add-series-btn");L&&C&&L.addEventListener("click",()=>C.classList.add("open"));const B=p==null?void 0:p.querySelector(".modal-overlay");B&&B.addEventListener("click",()=>p.classList.remove("open")),je()}function Xr(e){M.activeCategory=e,e?localStorage.setItem("library_active_category",e):localStorage.removeItem("library_active_category"),Se()}async function rt(e=!1){try{if(ee.isDemo){const[r,i]=await Promise.all([ke.loadBookmarks(e),ke.loadSeries(e)]);M.bookmarks=r,M.categories=[],M.series=i,M.favorites={favorites:{},listOrder:[]},M.loading=!1;return}const[t,s,a,n]=await Promise.all([ke.loadBookmarks(e),ke.loadCategories(e),ke.loadSeries(e),ke.loadFavorites(e)]);M.bookmarks=t,M.categories=s,M.series=a,M.favorites=n,M.loading=!1}catch{g("Failed to load library","error"),M.loading=!1}}async function Se(){var t;const e=document.getElementById("app");if(ee.isDemo)M.activeCategory=null,M.artistFilter=null,M.searchQuery="",M.searchAuthor=null,M.searchAuthorSource=null;else{const s=localStorage.getItem("library_active_category");M.activeCategory!==s&&(M.activeCategory=s);const a=localStorage.getItem("library_artist_filter")||null;M.artistFilter!==a&&(M.artistFilter=a);const n=localStorage.getItem("library_search")||"";M.searchQuery!==n&&(M.searchQuery=n),M.searchAuthor=localStorage.getItem("library_search_author")||null,M.searchAuthorSource=localStorage.getItem("library_search_author_source")||null}M.loading&&(e.innerHTML=Xt()),M.bookmarks.length===0&&M.loading&&await rt(),e.innerHTML=Xt(),Wa(),sessionStorage.getItem("open_add_modal")&&(sessionStorage.removeItem("open_add_modal"),(t=document.getElementById("add-modal"))==null||t.classList.add("open")),Jt.forEach(s=>s()),Jt=[ke.subscribe("bookmarks",s=>{M.bookmarks=s;const a=document.getElementById("library-grid");if(a){const n=ls();a.innerHTML=n.map(cs).join("")||ds()}})]}function Zr(){const e=document.getElementById("app");e&&e.removeEventListener("click",xs),window.removeEventListener("clearFilters",Cs),Xe&&(document.removeEventListener("click",Xe),Xe=null),Jt.forEach(t=>t()),Jt=[]}const eo={mount:Se,unmount:Zr,render:Xt},to="manga-offline",so=1,st="images",he="chapters";let Rt=null;function Mt(){return new Promise((e,t)=>{if(Rt)return e(Rt);const s=indexedDB.open(to,so);s.onupgradeneeded=a=>{const n=a.target.result;n.objectStoreNames.contains(st)||n.createObjectStore(st),n.objectStoreNames.contains(he)||n.createObjectStore(he)},s.onsuccess=()=>{Rt=s.result,e(Rt)},s.onerror=()=>t(s.error)})}function at(e,t){return Mt().then(s=>new Promise((a,n)=>{const l=s.transaction(e,"readonly").objectStore(e).get(t);l.onsuccess=()=>a(l.result),l.onerror=()=>n(l.error)}))}function Ls(e,t,s){return Mt().then(a=>new Promise((n,r)=>{const c=a.transaction(e,"readwrite").objectStore(e).put(s,t);c.onsuccess=()=>n(),c.onerror=()=>r(c.error)}))}function Is(e,t){return Mt().then(s=>new Promise((a,n)=>{const l=s.transaction(e,"readwrite").objectStore(e).delete(t);l.onsuccess=()=>a(),l.onerror=()=>n(l.error)}))}function Gs(e){return Mt().then(t=>new Promise((s,a)=>{const i=t.transaction(e,"readonly").objectStore(e).getAllKeys();i.onsuccess=()=>s(i.result),i.onerror=()=>a(i.error)}))}function ct(e,t){return`${e}:${t}`}function Ks(e,t,s){return`${e}:${t}:${s}`}function ao(e){const t=e.split(":");return{mangaId:t[0],chapterNum:parseFloat(t[1])}}async function Js(e,t,s=null){const a=await w.get(`/bookmarks/${e}/chapters/${t}/reader-images`);if(!a||!a.images||a.images.length===0)throw new Error("No images found for this chapter");const n=a.images,r=n.length;let i=0;const l=w.getToken();for(let d=0;d<n.length;d++){const p=typeof n[d]=="string"?n[d]:n[d].url,u=p.startsWith("http")?p:`${window.location.origin}${p}`;try{const m=await fetch(u,{headers:l?{Authorization:`Bearer ${l}`}:{}});if(!m.ok)throw new Error(`HTTP ${m.status}`);const k=await m.blob();await Ls(st,Ks(e,t,p),k),i++,s&&s(i,r)}catch(m){console.error(`[Offline] Failed to cache image ${d+1}/${r}:`,m)}}const c={mangaId:e,chapterNum:t,imageUrls:n.map(d=>typeof d=="string"?d:d.url),savedAt:Date.now(),imageCount:i};return await Ls(he,ct(e,t),c),{success:!0,imageCount:i}}async function no(e,t){const s=await at(he,ct(e,t));if(!s)return null;const a=[];for(const n of s.imageUrls){const r=await at(st,Ks(e,t,n));if(r)a.push(URL.createObjectURL(r));else return a.forEach(i=>URL.revokeObjectURL(i)),null}return a}async function Ga(e,t){const s=await at(he,ct(e,t));if(s&&s.imageUrls)for(const a of s.imageUrls)await Is(st,Ks(e,t,a));await Is(he,ct(e,t))}async function ro(e,t){if(!await at(he,ct(e,t)))return!1;await Ga(e,t);try{return await Js(e,t),!0}catch(a){return console.warn("[Offline] Could not re-save chapter after edit:",a),!1}}async function oo(e,t){return!!await at(he,ct(e,t))}async function io(){const e=await Gs(he),t=[];for(const s of e){if(s.startsWith("auto-offline-"))continue;const a=await at(he,s);a&&t.push(a)}return t}async function Ka(e){const t=await Gs(he),s=[];for(const a of t)if(!a.startsWith("auto-offline-")&&a.startsWith(`${e}:`)){const{chapterNum:n}=ao(a);s.push(n)}return s}async function lo(){if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate();return{used:e.usage||0,quota:e.quota||0,usedMB:((e.usage||0)/(1024*1024)).toFixed(1),quotaMB:((e.quota||0)/(1024*1024)).toFixed(0)}}return{used:0,quota:0,usedMB:"0",quotaMB:"Unknown"}}async function co(){const e=await Mt();await new Promise((t,s)=>{const r=e.transaction(st,"readwrite").objectStore(st).clear();r.onsuccess=t,r.onerror=s}),await new Promise((t,s)=>{const r=e.transaction(he,"readwrite").objectStore(he).clear();r.onsuccess=t,r.onerror=s})}async function uo(e,t){t?await Ls(he,`auto-offline-${e}`,{enabled:!0,mangaId:e}):await Is(he,`auto-offline-${e}`)}async function po(e){const t=await at(he,`auto-offline-${e}`);return!!(t!=null&&t.enabled)}async function ho(){return(await Gs(he)).filter(t=>t.startsWith("auto-offline-")).map(t=>t.replace("auto-offline-",""))}"serviceWorker"in navigator&&navigator.serviceWorker.addEventListener("message",async e=>{var t;if(((t=e.data)==null?void 0:t.type)==="sync-offline"){const s=e.data.mangaId;console.log(`[Offline] Auto-sync triggered for manga ${s}`);try{await Ja(s)}catch(a){console.error("[Offline] Auto-sync failed:",a)}}});async function Ja(e){try{const t=await w.getBookmark(e);if(!t)return;const s=t.downloadedChapters||[],a=await Ka(e),n=s.filter(r=>!a.includes(r));console.log(`[Offline] ${n.length} new chapters to sync for ${t.alias||t.title}`);for(const r of n)await Js(e,r),console.log(`[Offline] Auto-synced chapter ${r}`)}catch(t){console.error("[Offline] Sync error:",t)}}const mo={saveChapterOffline:Js,getOfflineChapter:no,deleteOfflineChapter:Ga,refreshOfflineChapter:ro,isChapterOffline:oo,getOfflineChapters:io,getOfflineChaptersForManga:Ka,getStorageUsage:lo,clearAllOfflineData:co,setAutoOffline:uo,isAutoOffline:po,getAutoOfflineManga:ho,syncNewChaptersForManga:Ja},go=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");let o={manga:null,chapter:null,versionUrl:null,images:[],trophyPages:{},mode:"manga",direction:"rtl",firstPageSingle:!0,lastPageSingle:!1,singlePageMode:!0,currentPage:0,zoom:100,loading:!0,showControls:!0,isGalleryMode:!1,isCollectionMode:!1,favoriteLists:[],allFavorites:null,navigationDirection:null,nextChapterImage:null,nextChapterNum:null,_preloadCache:null,isStreamingMode:!1,_streamAbortController:null,isVolumeMode:!1,volume:null};function Ys(e,t=o.manga){if(!e||!t)return"";const s=(t.chapters||[]).find(n=>n.url===e),a=[];return s&&(s.releaseGroup?a.push(s.releaseGroup):s.title&&s.title!==`Chapter ${s.number}`&&a.push(s.title)),e.startsWith("local://")&&a.push("Local"),a.join(" · ")}function Xs(e){var s,a;const t=(a=(s=o.manga)==null?void 0:s.downloadedVersions)==null?void 0:a[e];return Array.isArray(t)?t:t?[t]:[]}function fo(){var t;const e=Xs((t=o.chapter)==null?void 0:t.number);return e.length<2||!o.versionUrl?"":Ys(o.versionUrl)||`Version ${e.indexOf(o.versionUrl)+1}`}function Ya(){if(!o.manga||!o.chapter||!o.allFavorites||!o.allFavorites.favorites)return!1;if(o.isCollectionMode)return!0;let t=[Ms()];if(o.mode==="manga"&&!o.singlePageMode){const n=ue()[o.currentPage];n&&Array.isArray(n)?t=n:n&&n.pages&&(t=n.pages)}const s=t.map(a=>{const n=It(o.images[a]);return n?{filename:n}:null}).filter(Boolean);for(const a in o.allFavorites.favorites){const n=o.allFavorites.favorites[a];if(Array.isArray(n)){for(const r of n)if(r.mangaId===o.manga.id&&r.chapterNum===o.chapter.number&&r.imagePaths)for(const i of r.imagePaths){const l=typeof i=="string"?i:(i==null?void 0:i.filename)||(i==null?void 0:i.path);for(const c of s)if(c&&c.filename===l)return!0}}}return!1}function Ts(){const e=document.getElementById("favorites-btn");e&&(Ya()?e.classList.add("active"):e.classList.remove("active"))}function et(){var u,m;if(o.loading)return`
      <div class="reader-loading">
        <div class="loading-spinner"></div>
        <p>Loading chapter...</p>
      </div>
    `;if(!o.manga||!o.images.length&&!o.isStreamingMode)return`
      <div class="reader-error">
        <h2>Failed to load chapter</h2>
        <button class="btn btn-primary" id="reader-back-btn">← Back</button>
      </div>
    `;const e=o.manga.alias||o.manga.title,t=(u=o.chapter)==null?void 0:u.number,s=o.isCollectionMode||o.isStreamingMode?"":fo(),a=!o.isCollectionMode&&!o.isStreamingMode&&Xs(t).length>1,r=ue().length,i=o.images.length;let l,c;o.mode==="webtoon"?(l=i-1,c=`${i} pages`):o.singlePageMode?(l=i-1,c=`${o.currentPage+1} / ${i}`):(l=r-1,c=`${o.currentPage+1} / ${r}`);const d=Ya(),p=tn();return`
    <div class="reader ${o.mode}-mode ${o.showControls?"":"controls-hidden"}">
      <!-- Unified Top Bar -->
      <div class="reader-bar">
        <button class="reader-bar-btn close-btn" id="reader-close-btn" title="Back">×</button>
        <div class="reader-title">
          <span class="manga-name">${e}</span>
          ${o.isStreamingMode?"":o.isVolumeMode?`<span class="chapter-name" title="Volume release">${go(((m=o.volume)==null?void 0:m.name)||"Volume")}</span>`:`<span class="chapter-name">Ch. ${t}${s?` · <span class="version-label" title="Version being read">${s}</span>`:""}</span>`}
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
            min="0" max="${l}" value="${o.currentPage}"
          >
          `:""}
          <span class="page-indicator" id="page-indicator">${c}</span>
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
  `}function en(){if(o.singlePageMode)return vo();const t=ue()[o.currentPage];if(!t)return"";if(t.type==="link"){const s=t.pages[0],a=o.images[s],n=typeof a=="string"?a:a.url,r=o.trophyPages[s];return`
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
  `}function vo(){const e=o.currentPage,t=o.trophyPages[e];if(t&&!t.isSingle&&t.pages&&t.pages.length===2){const[r,i]=t.pages,l=o.images[r],c=o.images[i],d=typeof l=="string"?l:l==null?void 0:l.url,p=typeof c=="string"?c:c==null?void 0:c.url;if(d&&p)return`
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
  `}function ue(){const e=[],t=o.images.length;let s=0;if(o.isCollectionMode){for(let n=0;n<t;n++)e.push([n]);return e}let a=!o.firstPageSingle;for(;s<t;){const n=o.trophyPages[s];if(n){if(!n.isSingle&&n.pages&&n.pages.length===2){const[r,i]=n.pages;e.push([r,i]),s=Math.max(r,i)+1}else e.push([s]),s++;continue}if(!a){a=!0,e.push([s]),s++;continue}if(o.lastPageSingle&&s===t-1){o.nextChapterImage?e.push({type:"link",pages:[s],nextImage:o.nextChapterImage,nextChapter:o.nextChapterNum}):e.push([s]),s++;break}s+1<t?o.trophyPages[s+1]?(e.push([s]),s++):o.lastPageSingle&&s+1===t-1?(e.push([s]),o.nextChapterImage?e.push({type:"link",pages:[s+1],nextImage:o.nextChapterImage,nextChapter:o.nextChapterNum}):e.push([s+1]),s+=2):(e.push([s,s+1]),s+=2):(e.push([s]),s++)}return e}function tn(){if(o.singlePageMode)return!!o.trophyPages[o.currentPage];const t=ue()[o.currentPage];return t?(Array.isArray(t)?t:t.pages||[]).some(a=>!!o.trophyPages[a]):!1}function Zs(){if(o.singlePageMode)return[o.currentPage];const t=ue()[o.currentPage];return t?Array.isArray(t)?t:t.pages||[]:[]}async function yo(){if(!o.manga||!o.chapter||o.isCollectionMode)return;const e=Zs();if(e.length===0)return;if(e.some(s=>!!o.trophyPages[s])){const s=[...e];if(o.singlePageMode){const a=o.trophyPages[o.currentPage];a&&!a.isSingle&&a.pages&&a.pages.length>1&&(s.length=0,s.push(...a.pages))}s.forEach(a=>delete o.trophyPages[a]),g(`Page${s.length>1?"s":""} unmarked as trophy`,"info")}else{let s=e,a=o.singlePageMode||e.length===1;if(!o.singlePageMode&&e.length===2){const r=await ln(e,"Mark as trophy");if(!r)return;s=r.pages,a=r.pages.length===1}s.forEach(r=>{o.trophyPages[r]={isSingle:a,pages:[...s]}});const n=a?"single":"double";g(`Page${s.length>1?"s":""} marked as trophy (${n})`,"success")}try{await w.saveTrophyPages(o.manga.id,o.chapter.number,o.trophyPages)}catch(s){console.error("Failed to save trophy pages:",s)}He(),sn()}function sn(){const e=document.getElementById("trophy-btn");if(e){const t=tn();e.classList.toggle("active",t),e.title=t?"Unmark trophy":"Mark as trophy"}}function an(){var a;if(!o.manga||!o.chapter||o.isCollectionMode||o.isStreamingMode||!o.images.length)return null;const e=o.images.length;let t=1,s=!1;if(o.mode==="manga"){const n=Zs();n.length>0&&(t=Math.min(...n)+1),s=n.includes(e-1)}else{const n=document.getElementById("reader-content");if(n){const r=[...n.querySelectorAll("img")],i=n.scrollTop;let l=0;r.forEach((p,u)=>{i>=l&&(t=u+1),l+=p.offsetHeight});const c=n.scrollHeight>n.clientHeight+10,d=r.length>0&&r.every(p=>p.complete&&p.naturalHeight>0);s=c?i+n.clientHeight>=n.scrollHeight-4:d}}return s&&(t=e),{mangaId:o.manga.id,chapterNumber:o.chapter.number,volumeId:o.isVolumeMode?(a=o.volume)==null?void 0:a.id:null,currentPage:t,totalPages:e}}async function nt(e=an()){var t,s;if(!(!e||ee.isDemo)){if(e.volumeId){try{if(await w.saveVolumeProgress(e.mangaId,e.volumeId,e.currentPage,e.totalPages),e.currentPage>=e.totalPages&&((t=o.manga)==null?void 0:t.id)===e.mangaId&&o.volume){const a=new Set(o.manga.readChapters||[]);for(const n of o.volume.chapters||[])a.add(n);o.manga.readChapters=[...a]}}catch(a){console.error("Failed to save volume progress:",a)}return}try{if(await w.updateReadingProgress(e.mangaId,e.chapterNumber,e.currentPage,e.totalPages),e.currentPage>=e.totalPages&&((s=o.manga)==null?void 0:s.id)===e.mangaId){const a=new Set(o.manga.readChapters||[]);a.add(e.chapterNumber),o.manga.readChapters=[...a]}}catch(a){console.error("Failed to save progress:",a)}}}let Ze=null;function nn(){Ze&&clearTimeout(Ze),Ze=setTimeout(()=>{Ze=null,nt()},1500)}function Zt(){var s,a,n,r,i,l,c,d,p,u,m,k,v,b,E,$,C,I,q,T,F;const e=document.getElementById("app");(s=document.getElementById("reader-close-btn"))==null||s.addEventListener("click",async()=>{o.isStreamingMode||(await nt(),await Ge()),o.isStreamingMode?V.go("/scrapers"):o.manga&&o.manga.id!=="gallery"?V.go(`/manga/${o.manga.id}`):V.go("/")}),(a=document.getElementById("reader-back-btn"))==null||a.addEventListener("click",()=>{V.go(o.isStreamingMode?"/scrapers":"/")}),(n=document.getElementById("reader-settings-btn"))==null||n.addEventListener("click",()=>{var h;(h=document.getElementById("reader-settings"))==null||h.classList.toggle("hidden")}),(r=document.getElementById("close-settings-btn"))==null||r.addEventListener("click",()=>{var h;(h=document.getElementById("reader-settings"))==null||h.classList.add("hidden")}),(i=document.getElementById("single-page-btn"))==null||i.addEventListener("click",()=>{if(o.singlePageMode){const h=ue();let y=0;for(let L=0;L<h.length;L++)if(h[L].includes(o.currentPage)){y=L;break}o.singlePageMode=!1,o.currentPage=y}else{const y=ue()[o.currentPage];o.singlePageMode=!0,o.currentPage=y?y[0]:0}localStorage.setItem("reader_single_page",o.singlePageMode?"1":"0"),it()}),(l=document.getElementById("trophy-btn"))==null||l.addEventListener("click",()=>{yo()}),e.querySelectorAll("[data-mode]").forEach(h=>{h.addEventListener("click",()=>{var B,O;const y=h.dataset.mode;let L=Ms();if(o.mode=y,localStorage.setItem("reader_mode",o.mode),y==="webtoon")o.currentPage=L;else if(o.singlePageMode)o.currentPage=L;else{const N=ue();let Y=0;for(let z=0;z<N.length;z++)if(N[z].includes(L)){Y=z;break}o.currentPage=Y}(B=o.manga)!=null&&B.id&&((O=o.chapter)!=null&&O.number)&&Ge(),it(),y==="webtoon"&&setTimeout(()=>{const N=document.getElementById("reader-content");if(N){const Y=N.querySelectorAll("img");Y[L]&&Y[L].scrollIntoView({behavior:"auto",block:"start"})}},100)})}),e.querySelectorAll("[data-direction]").forEach(h=>{h.addEventListener("click",async()=>{var y,L;o.direction=h.dataset.direction,localStorage.setItem("reader_direction",o.direction),(y=o.manga)!=null&&y.id&&((L=o.chapter)!=null&&L.number)&&await Ge(),it()})}),(c=document.getElementById("first-page-single"))==null||c.addEventListener("change",async h=>{o.firstPageSingle=h.target.checked,await Ge(),He()}),(d=document.getElementById("last-page-single"))==null||d.addEventListener("change",async h=>{var y,L;o.lastPageSingle=h.target.checked,await Ge(),o.lastPageSingle&&((y=o.manga)!=null&&y.id)&&((L=o.chapter)!=null&&L.number)?await rn():(o.nextChapterImage=null,o.nextChapterNum=null),He()}),(p=document.getElementById("zoom-slider"))==null||p.addEventListener("input",h=>{o.zoom=parseInt(h.target.value);const y=document.getElementById("reader-content");y&&(y.style.zoom=`${o.zoom}%`)});const t=document.getElementById("page-slider");if(t&&(t.addEventListener("input",h=>{const y=parseInt(h.target.value),L=document.getElementById("page-indicator");L&&(o.singlePageMode?L.textContent=`${y+1} / ${o.images.length}`:L.textContent=`${y+1} / ${ue().length}`)}),t.addEventListener("change",h=>{o.currentPage=parseInt(h.target.value),He()})),o.mode==="manga"){const h=document.getElementById("reader-content");h==null||h.addEventListener("click",y=>{var N;if(y.target.closest("button, a, .link-overlay"))return;const L=h.getBoundingClientRect(),O=(y.clientX-L.left)/L.width;O<.3?Bs():O>.7?Ht():(o.showControls=!o.showControls,(N=document.querySelector(".reader"))==null||N.classList.toggle("controls-hidden",!o.showControls))})}document.addEventListener("keydown",cn),(u=document.getElementById("prev-chapter-btn"))==null||u.addEventListener("click",()=>es(-1)),(m=document.getElementById("next-chapter-btn"))==null||m.addEventListener("click",()=>es(1)),o.mode==="webtoon"&&((k=document.getElementById("reader-content"))==null||k.addEventListener("click",()=>{var h;o.showControls=!o.showControls,(h=document.querySelector(".reader"))==null||h.classList.toggle("controls-hidden",!o.showControls)}),(v=document.getElementById("reader-content"))==null||v.addEventListener("scroll",nn,{passive:!0})),(b=document.getElementById("rotate-btn"))==null||b.addEventListener("click",async()=>{const h=vs();if(!(!h||!o.manga||!o.chapter))try{g("Rotating...","info");const y=await Dt().rotate(h);y.images&&(await ys(y.images),g("Page rotated","success"))}catch(y){g("Rotate failed: "+y.message,"error")}}),(E=document.getElementById("swap-btn"))==null||E.addEventListener("click",async()=>{const y=ue()[o.currentPage];if(!y||y.length!==2||!o.manga||!o.chapter){g("Select a spread with 2 pages to swap","info");return}const L=It(o.images[y[0]]),B=It(o.images[y[1]]);if(!(!L||!B))try{g("Swapping...","info");const O=await Dt().swap(L,B);O.images&&(await ys(O.images),g("Pages swapped","success"))}catch(O){g("Swap failed: "+O.message,"error")}}),($=document.getElementById("split-btn"))==null||$.addEventListener("click",async()=>{const h=vs();if(!h||!o.manga||!o.chapter||!await re("Split this page into halves? This is permanent.",{danger:!0}))return;const y=document.getElementById("split-btn");try{g("Preparing to split...","info"),y&&(y.disabled=!0),o.images=[],o.loading=!0,e.innerHTML=et(),await new Promise(B=>setTimeout(B,2e3)),g("Splitting page...","info");const L=await Dt().split(h);y&&(y.disabled=!1),await We(o.manga.id,ma(),o.versionUrl),e.innerHTML=et(),Zt(),He(),L.warning?g(L.warning,"warning"):g("Page split into halves","success")}catch(L){y&&(y.disabled=!1),g("Split failed: "+L.message,"error"),await We(o.manga.id,ma(),o.versionUrl),e.innerHTML=et(),Zt()}}),(C=document.getElementById("delete-page-btn"))==null||C.addEventListener("click",async()=>{const h=vs();if(!(!h||!o.manga||!o.chapter)&&await re(`Delete page "${h}" permanently? This cannot be undone.`,{danger:!0}))try{g("Deleting...","info");const y=await Dt().remove(h);y.images&&(await ys(y.images),g("Page deleted","success"))}catch(y){g("Delete failed: "+y.message,"error")}}),(I=document.getElementById("favorites-btn"))==null||I.addEventListener("click",async()=>{try{const L=await w.getFavorites();o.allFavorites=L,o.favoriteLists=Object.keys(L.favorites||L||{})}catch(L){console.error("Failed to load favorites",L),g("Failed to load favorites","error");return}let y=[Ms()];if(o.mode==="manga"&&!o.singlePageMode){const B=ue()[o.currentPage];B&&Array.isArray(B)?y=B:B&&B.pages&&(y=B.pages)}if(y.length>1){const L=await ln(y,"Select Page for Favorites");if(!L)return;y=L.pages}Eo(y)}),(q=document.getElementById("version-btn"))==null||q.addEventListener("click",()=>{ko()}),(T=document.getElementById("fullscreen-btn"))==null||T.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{g("Fullscreen not supported","info")})}),(F=document.getElementById("stream-add-lib-btn"))==null||F.addEventListener("click",async()=>{var L;const h=document.getElementById("stream-add-lib-btn");if(!((L=o.manga)!=null&&L._streamUrl)){g("No URL to add","error");return}const y=h.innerHTML;h.innerHTML=f("loader",{spin:!0}),h.disabled=!0;try{const B=await w.addBookmark(o.manga._streamUrl);if(!B.jobId)throw new Error("No job ID returned");g("Adding to library...","info");const O=setInterval(async()=>{var N;try{const z=(await w.getQueueHistory(20)).find(ae=>ae.id===B.jobId);z&&(z.status==="completed"?(clearInterval(O),(N=z.result)!=null&&N.bookmark&&(g("Added to library!","success"),h.innerHTML=f("check"),h.title="Added! Click to view",h.disabled=!1,h.onclick=()=>{V.go(`/manga/${z.result.bookmark.id}`)})):z.status==="failed"&&(clearInterval(O),g("Failed to add: "+(z.error||"Unknown error"),"error"),h.innerHTML=y,h.disabled=!1))}catch{}},1500)}catch(B){g("Failed to add: "+B.message,"error"),h.innerHTML=y,h.disabled=!1}}),document.body.classList.add("reader-active")}function As(e){return-(1e3+(Number(e==null?void 0:e.number)||0))}async function bo(e,t){const s=As(t.volume);try{let a=await w.getChapterSettings(e,s);!ts(a)&&t.prev&&(a=await w.getChapterSettings(e,As(t.prev))),ts(a)&&_s(a)}catch(a){console.warn("Failed to load volume settings",a)}try{o.trophyPages=await w.getTrophyPages(e,s)||{}}catch{o.trophyPages={}}}function Dt(){const e=o.manga.id;if(o.isVolumeMode){const s=o.volume.id;return{rotate:a=>w.rotateVolumePage(e,s,a,90),swap:(a,n)=>w.swapVolumePages(e,s,a,n),split:a=>w.splitVolumePage(e,s,a),remove:a=>w.deleteVolumePage(e,s,a)}}const t=o.chapter.number;return{rotate:s=>w.rotatePage(e,t,s,90,o.versionUrl),swap:(s,a)=>w.swapPages(e,t,s,a,o.versionUrl),split:s=>w.splitPage(e,t,s,o.versionUrl),remove:s=>w.deletePage(e,t,s,o.versionUrl)}}function ma(){return o.isVolumeMode?`volume:${o.volume.id}`:o.chapter.number}function It(e){var n;const t=typeof e=="string"?e:(e==null?void 0:e.url)||((n=e==null?void 0:e.urls)==null?void 0:n[0]);if(!t)return null;const a=t.split("?")[0].split("/");return decodeURIComponent(a[a.length-1])}function vs(){const e=Zs();return e.length===0?null:It(o.images[e[0]])}async function ys(e){var s,a;(s=o.manga)!=null&&s.id&&((a=o.chapter)!=null&&a.number)&&!o.isStreamingMode&&!o.isVolumeMode&&mo.refreshOfflineChapter(o.manga.id,o.chapter.number).then(n=>{n&&console.log("[Reader] Refreshed offline copy after page edit")}).catch(n=>console.warn("[Reader] Offline refresh failed:",n));const t=Date.now();if(o.images=e.map(n=>{const r=typeof n=="string"?n:n==null?void 0:n.url;if(!r)return n;const i=r+(r.includes("?")?"&":"?")+`_t=${t}`;return typeof n=="string"?i:{...n,url:i}}),o.mode==="manga")if(o.singlePageMode)o.currentPage=Math.min(o.currentPage,o.images.length-1);else{const n=ue();o.currentPage=Math.min(o.currentPage,n.length-1)}o.currentPage=Math.max(0,o.currentPage),He()}async function rn(){var e,t;if(!(!((e=o.manga)!=null&&e.id)||!((t=o.chapter)!=null&&t.number)||o.isVolumeMode))try{const s=await w.getNextChapterPreview(o.manga.id,o.chapter.number);o.nextChapterImage=s.firstImage||null,o.nextChapterNum=s.nextChapter||null}catch{o.nextChapterImage=null,o.nextChapterNum=null}}async function wo(){var r,i;if(!((r=o.manga)!=null&&r.id)||!((i=o.chapter)!=null&&i.number)||o.isCollectionMode||o.isVolumeMode)return;const t=[...o.manga.downloadedChapters||[]].sort((l,c)=>l-c),s=t.indexOf(o.chapter.number);if(s<0||s>=t.length-1)return;const a=t[s+1],n=o.manga.id;if(!(o._preloadCache&&o._preloadCache.chapterNum===a&&o._preloadCache.mangaId===n))try{const c=(o.manga.downloadedVersions||{})[a]||[],d=Array.isArray(c)?c[0]:c,p=d?`/bookmarks/${n}/chapters/${a}/reader-images?version=${encodeURIComponent(d)}`:`/bookmarks/${n}/chapters/${a}/reader-images`,m=(await w.get(p)).images||[];if(m.length===0)return;const k=m.map(v=>{const b=new Image,E=typeof v=="string"?v:v.url;return E&&(b.src=E),b});o._preloadCache={chapterNum:a,mangaId:n,images:m,imageObjects:k,versionUrl:d},console.log(`[Reader] Preloaded ${m.length} images for chapter ${a}`)}catch(l){console.warn("[Reader] Failed to preload next chapter:",l)}}function on(e,t,s=o.manga,a=[],n={}){return new Promise(r=>{const i=document.createElement("div");i.className="version-modal-overlay",i.innerHTML=`
            <div class="version-modal">
                <h3>Chapter ${t} has ${e.length} versions</h3>
                <p>${n.allowKeep?"Switch version, or keep one and delete the rest:":"Select which version to read:"}</p>
                <div class="version-list"></div>
                <button class="version-cancel">Cancel</button>
            </div>
        `;const l=i.querySelector(".version-list");e.forEach((c,d)=>{const p=document.createElement("button");p.className="version-item";const u=n.current&&n.current===c;u&&p.classList.add("current");const m=(Ys(c,s)||`Version ${d+1}`)+(u?" (reading)":""),k=a.find($=>$.url===c),v=[];if(k!=null&&k.imageCount&&v.push(`${k.imageCount} pages`),k!=null&&k.folder&&v.push(k.folder),p.innerHTML=`<span class="version-item-title"></span>${v.length?'<span class="version-item-meta"></span>':""}`,p.querySelector(".version-item-title").textContent=m,v.length&&(p.querySelector(".version-item-meta").textContent=v.join(" · ")),p.title=c,p.addEventListener("click",()=>{i.remove(),r(c)}),!n.allowKeep){l.appendChild(p);return}const b=document.createElement("div");b.className="version-item-row",b.appendChild(p);const E=document.createElement("button");E.className="version-item-keep",E.textContent="Keep only",E.title="Delete every other downloaded version of this chapter",E.addEventListener("click",()=>{i.remove(),r({keep:c})}),b.appendChild(E),l.appendChild(b)}),i.querySelector(".version-cancel").addEventListener("click",()=>{i.remove(),r(null)}),i.addEventListener("click",c=>{c.target===i&&(i.remove(),r(null))}),document.body.appendChild(i)})}async function ko(){if(!o.manga||!o.chapter||o.isCollectionMode||o.isStreamingMode)return;const e=o.chapter.number,t=Xs(e);if(t.length<2)return;let s=[];try{s=(await w.getChapterVersions(o.manga.id,e)).versions||[]}catch{}const a=await on(t,e,o.manga,s,{current:o.versionUrl,allowKeep:!0});if(a){if(typeof a=="string"){a!==o.versionUrl&&(await nt(),V.go(`/read/${o.manga.id}/${e}?version=${encodeURIComponent(a)}`));return}a.keep&&await $o(e,a.keep,t)}}async function $o(e,t,s){var l;const a=s.filter(c=>c!==t),n=Ys(t)||"this version";if(!await re(`Keep only "${n}" and delete the other ${a.length} downloaded version${a.length>1?"s":""} of chapter ${e}?`,{danger:!0}))return;const r=o.manga.id;let i=0;for(const c of a)try{await w.deleteChapterVersion(r,e,c)}catch(d){i++,g("Failed to delete a version: "+d.message,"error")}i===0&&g("Other versions deleted","success");try{const c=await w.getBookmark(r);((l=o.manga)==null?void 0:l.id)===r&&(o.manga=c)}catch{}t!==o.versionUrl?V.go(`/read/${r}/${e}?version=${encodeURIComponent(t)}`):it()}function Eo(e){if(!o.manga||!o.chapter)return;const t=e.map(c=>{const d=It(o.images[c]);return d?{filename:d}:null}).filter(Boolean),s=c=>{if(!o.allFavorites||!o.allFavorites.favorites)return-1;const d=o.allFavorites.favorites[c];if(!Array.isArray(d))return-1;for(let p=0;p<d.length;p++){const u=d[p];if(u.mangaId===o.manga.id&&u.chapterNum===o.chapter.number&&u.imagePaths)for(const m of u.imagePaths){const k=typeof m=="string"?m:(m==null?void 0:m.filename)||(m==null?void 0:m.path);for(const v of t)if(v&&v.filename===k)return p}}return-1},a=document.createElement("div");a.className="page-picker-overlay";let n="";o.favoriteLists.length===0?n='<div style="margin: 20px 0; color: #888;">No favorite lists available.</div>':(n='<div class="favorite-list-selection" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; max-height: 400px; overflow-y: auto;">',o.favoriteLists.forEach(c=>{const p=s(c)!==-1;n+=`
                <button class="page-picker-option list-option ${p?"active-list":""}" data-list="${c}" style="width: 100%; text-align: left; padding: 12px 15px; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 1.1em; font-weight: bold;">${c}</span>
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
    `,a.appendChild(r),a.querySelector(".page-picker-cancel").addEventListener("click",()=>{a.remove(),Ts()}),a.addEventListener("click",c=>{c.target===a&&(a.remove(),Ts())}),a.querySelectorAll(".list-option").forEach(c=>{c.addEventListener("click",async()=>{const d=c.dataset.list,p=s(d),u=p!==-1;c.style.opacity="0.5",c.style.pointerEvents="none";try{if(u){await w.removeFavoriteItem(d,p);const m=await w.getFavorites();o.allFavorites=m,c.classList.remove("active-list"),c.querySelector("span:last-child").innerHTML=f("plus")}else{const m=e.length>1?"double":"single",k={mangaId:o.manga.id,chapterNum:o.chapter.number,title:`${o.manga.alias||o.manga.title} Ch.${o.chapter.number} p${e[0]+1}`,imagePaths:t,displayMode:m,displaySide:o.direction==="rtl"?"right":"left"};await w.addFavoriteItem(d,k);const v=await w.getFavorites();o.allFavorites=v,c.classList.add("active-list"),c.querySelector("span:last-child").innerHTML=f("check")}}catch(m){console.error(m)}finally{c.style.opacity="1",c.style.pointerEvents="auto"}})}),document.body.appendChild(a)}function ln(e,t){return new Promise(s=>{const[a,n]=e,r=o.images[a],i=o.images[n],l=typeof r=="string"?r:r==null?void 0:r.url,c=typeof i=="string"?i:i==null?void 0:i.url,d=o.direction==="rtl",p=d?n:a,u=d?a:n,m=d?c:l,k=d?l:c,v=document.createElement("div");v.className="page-picker-overlay",v.innerHTML=`
            <div class="page-picker-modal">
                <h3>${t}</h3>
                <p class="page-picker-subtitle">Which page do you want?</p>
                <div class="page-picker-previews">
                    <button class="page-picker-option" data-choice="left" title="Page ${p+1}">
                        <img src="${m}" alt="Page ${p+1}">
                        <span class="page-picker-label">Page ${p+1}</span>
                    </button>
                    <button class="page-picker-option" data-choice="right" title="Page ${u+1}">
                        <img src="${k}" alt="Page ${u+1}">
                        <span class="page-picker-label">Page ${u+1}</span>
                    </button>
                </div>
                <button class="page-picker-option spread-option" data-choice="both">
                    ${f("columns-2")} Full Spread (both pages)
                </button>
                <button class="page-picker-cancel">Cancel</button>
            </div>
        `;const b=E=>{v.remove(),s(E)};v.querySelectorAll(".page-picker-option").forEach(E=>{E.addEventListener("click",()=>{const $=E.dataset.choice;$==="left"?b({pages:[p]}):$==="right"?b({pages:[u]}):$==="both"&&b({pages:e})})}),v.querySelector(".page-picker-cancel").addEventListener("click",()=>b(null)),v.addEventListener("click",E=>{E.target===v&&b(null)}),document.body.appendChild(v)})}function Ms(){if(o.mode==="webtoon"){const e=document.getElementById("reader-content");if(e){const t=e.querySelectorAll("img");if(t.length>0){const s=e.scrollTop;if(s>10){let a=0;for(let n=0;n<t.length;n++){const r=t[n].offsetHeight;if(a+r>s)return n;a+=r}}}}return 0}else{if(o.singlePageMode)return o.currentPage;{const t=ue()[o.currentPage];return t&&t.length>0?t[0]:0}}}function cn(e){var t;if(!(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")){if(e.key==="Escape"){const s=(t=o.manga)==null?void 0:t.id;Promise.all([nt(),Ge()]).finally(()=>{s&&V.go(`/manga/${s}`)});return}if(o.mode==="manga")e.key==="ArrowLeft"?o.direction==="rtl"?Ht():Bs():e.key==="ArrowRight"?o.direction==="rtl"?Bs():Ht():e.key===" "&&(e.preventDefault(),Ht());else if(o.mode==="webtoon"&&e.key===" "){e.preventDefault();const s=document.getElementById("reader-content");if(s){const a=s.clientHeight*.8;s.scrollBy({top:e.shiftKey?-a:a,behavior:"smooth"})}}}}function Ht(){const e=ue(),t=o.singlePageMode?o.images.length-1:e.length-1;if(o.currentPage<t)o.currentPage++,He();else{const s=e[o.currentPage],a=s&&s.type==="link";nt(),a&&(o.navigationDirection="next-linked"),es(1)}}function Bs(){o.currentPage>0?(o.currentPage--,He()):es(-1)}function He(){const e=document.getElementById("reader-content");if(e){e.innerHTML=o.isCollectionMode?Xa():o.mode==="webtoon"?Za():en();const t=document.getElementById("page-indicator");t&&(o.singlePageMode?t.textContent=`${o.currentPage+1} / ${o.images.length}`:t.textContent=`${o.currentPage+1} / ${ue().length}`);const s=document.getElementById("page-slider");s&&(s.value=o.currentPage,s.max=o.singlePageMode?o.images.length-1:ue().length-1),sn(),Ts(),o.mode==="manga"&&nn()}}function it(){const e=document.getElementById("app");e&&(e.innerHTML=et(),Zt())}async function es(e){var r,i;if(console.log("[Nav] navigateChapter called with delta:",e),o.isStreamingMode)return;if(!o.manga||!o.chapter){console.log("[Nav] early return - no manga or chapter");return}if(await nt(),await Ge(),o.isVolumeMode){const l=e>0?(r=o.volume)==null?void 0:r.next:(i=o.volume)==null?void 0:i.prev;l?(o.navigationDirection=e<0?"prev":null,V.go(`/read/${o.manga.id}/volume/${l.id}`)):g(e>0?"Last volume":"First volume","info");return}const s=[...o.manga.downloadedChapters||[]].sort((l,c)=>l-c),a=s.indexOf(o.chapter.number),n=a+e;if(console.log("[Nav]",{delta:e,chapterNumber:o.chapter.number,sorted:s,currentIdx:a,newIdx:n}),n>=0&&n<s.length){o.navigationDirection||(o.navigationDirection=e<0?"prev":null);const l=s[n],d=(o.manga.downloadedVersions||{})[l]||[],p=Array.isArray(d)?d[0]:d,u=p?`?version=${encodeURIComponent(p)}`:"";console.log("[Nav] Calling router.go with:",`/read/${o.manga.id}/${l}${u}`),V.go(`/read/${o.manga.id}/${l}${u}`)}else g(e>0?"Last chapter":"First chapter","info")}async function We(e,t,s){var a,n,r,i,l;console.log("[Reader] loadData called:",{mangaId:e,chapterNum:t,versionUrl:s});try{o.mode=localStorage.getItem("reader_mode")||"manga",o.direction=localStorage.getItem("reader_direction")||"rtl",o.singlePageMode=localStorage.getItem("reader_single_page")!=="0",o.firstPageSingle=!0,o.lastPageSingle=!1,o.versionUrl=null,o.isVolumeMode=!1,o.volume=null;let c=null;if(String(t).startsWith("volume:")){const d=String(t).slice(7);o.isVolumeMode=!0,o.isCollectionMode=!1,o.isGalleryMode=!1,o.isStreamingMode=!1;const p=await w.getBookmark(e);o.manga=p;const u=await w.getVolumePages(e,d);o.volume={...u.volume,prev:u.prev||null,next:u.next||null},o.chapter={number:As(u.volume),title:u.volume.name,volumeId:d},o.images=u.images||[],c=u.progress&&!u.progress.finished?u.progress:null,await bo(e,u)}else if(e==="gallery"){const d=decodeURIComponent(t),u=((a=(await w.getFavorites()).favorites)==null?void 0:a[d])||[];o.images=[];for(const m of u){const k=m.imagePaths||[],v=[];for(const b of k){let E;typeof b=="string"?E=b:b&&typeof b=="object"&&(E=b.filename||b.path||b.name||b.url,E&&E.includes("/")&&(E=E.split("/").pop()),E&&E.includes("\\")&&(E=E.split("\\").pop())),E&&v.push(`/api/public/chapter-images/${m.mangaId}/${m.chapterNum}/${encodeURIComponent(E)}`)}v.length>0&&o.images.push({urls:v,displayMode:m.displayMode||"single",displaySide:m.displaySide||"left"})}o.manga={id:"gallery",title:d,alias:d},o.chapter={number:"Gallery"},o.isGalleryMode=!0,o.isCollectionMode=!0,o.images.length===0&&g("Gallery is empty","warning")}else if(e==="trophies"){const d=t;let p=[],u="Trophies";if(d.startsWith("series-")){const m=d.replace("series-",""),v=(await store.loadSeries()).find($=>$.id===m);u=v?v.alias||v.title:"Series Trophies";const E=(await store.loadBookmarks()).filter($=>$.seriesId===m);for(const $ of E){const C=await w.getTrophyPagesAll($.id);for(const I in C)if(!(parseFloat(I)<0))for(const q in C[I]){const T=C[I][q],h=(await w.getChapterImages($.id,I)).images[q],y=typeof h=="string"?h.split("/").pop():(h==null?void 0:h.filename)||(h==null?void 0:h.path);p.push({mangaId:$.id,chapterNum:I,imagePaths:[{filename:y}],displayMode:T.isSingle?"single":"double",displaySide:"left"})}}}else{const m=await w.getBookmark(d);u=m?m.alias||m.title:"Manga Trophies";const k=await w.getTrophyPagesAll(d);for(const v in k)if(!(parseFloat(v)<0))for(const b in k[v]){const E=k[v][b],C=(await w.getChapterImages(d,v)).images[b],I=typeof C=="string"?C.split("/").pop():(C==null?void 0:C.filename)||(C==null?void 0:C.path);p.push({mangaId:d,chapterNum:v,imagePaths:[{filename:decodeURIComponent(I)}],displayMode:E.isSingle?"single":"double",displaySide:"left"})}}o.images=p.map(m=>{const k=m.imagePaths[0].filename;return{urls:[`/api/public/chapter-images/${m.mangaId}/${m.chapterNum}/${encodeURIComponent(k)}`],displayMode:m.displayMode,displaySide:m.displaySide}}),o.manga={id:"trophies",title:u,alias:u},o.chapter={number:"🏆"},o.isCollectionMode=!0,o.isGalleryMode=!1}else if(e==="stream"){o.isStreamingMode=!0,o.isCollectionMode=!1,o.isGalleryMode=!1,o.singlePageMode=!0;const d=sessionStorage.getItem("streamPreviewUrl"),p=sessionStorage.getItem("streamPreviewScraper"),u=sessionStorage.getItem("streamPreviewTitle")||"Preview";o.manga={id:"stream",title:u,alias:u,_streamUrl:d},o.chapter={number:1},o.images=[],d?So(d,p):g("No stream URL found","error")}else{o.isGalleryMode=!1;const d=await w.getBookmark(e);o.manga=d,console.log("[Reader] manga loaded, finding chapter..."),o.chapter=((n=d.chapters)==null?void 0:n.find(u=>u.number===parseFloat(t)))||{number:parseFloat(t)};const p=parseFloat(t);if(o._preloadCache&&o._preloadCache.mangaId===e&&o._preloadCache.chapterNum===p)console.log("[Reader] Using preloaded images for chapter",t),o.images=o._preloadCache.images||[],o.versionUrl=s||o._preloadCache.versionUrl||null,o._preloadCache=null;else{o.versionUrl=s||null;const u=s?`/bookmarks/${e}/chapters/${t}/reader-images?version=${encodeURIComponent(s)}`:`/bookmarks/${e}/chapters/${t}/reader-images`,m=await w.get(u);console.log("[Reader] images loaded, count:",(r=m.images)==null?void 0:r.length),o.images=m.images||[]}try{const u=await w.getChapterSettings(e,t);if(ts(u))_s(u);else try{const k=[...o.manga.downloadedChapters||[]].sort((C,I)=>C-I),v=parseFloat(t),b=k.indexOf(v),E=[];if(b!==-1){for(let C=b-1;C>=0;C--)E.push(k[C]);for(let C=b+1;C<k.length;C++)E.push(k[C])}const $=12;for(const C of E.slice(0,$)){const I=await w.getChapterSettings(e,C);if(ts(I)){_s(I),console.log("[Reader] Inherited settings from chapter",C);break}}}catch(m){console.warn("Failed to inherit chapter settings",m)}}catch(u){console.warn("Failed to load chapter settings",u)}try{const u=await w.getTrophyPages(e,t);o.trophyPages=u||{}}catch(u){console.warn("Failed to load trophy pages",u)}try{const u=await w.getFavorites();o.allFavorites=u,o.favoriteLists=Object.keys(u.favorites||u||{})}catch(u){console.warn("Failed to load favorites",u)}}if(o.isStreamingMode)o.currentPage=0;else{const d=parseFloat(t),p=o.isVolumeMode?c:(l=(i=o.manga)==null?void 0:i.readingProgress)==null?void 0:l[d];if(p&&p.page<p.totalPages)if(o.mode==="manga")if(o.singlePageMode)o.currentPage=Math.max(0,p.page-1);else{const u=Math.max(0,p.page-1),m=ue();let k=0;for(let v=0;v<m.length;v++){const b=m[v],E=Array.isArray(b)?b:b.pages||[];if(E.includes(u)||E[0]>=u){k=v;break}k=v}o.currentPage=k}else o.currentPage=0,o._resumeScrollToPage=p.page-1;else o.currentPage=0}}catch(c){console.error("Error loading chapter:",c),g("Failed to load chapter","error")}if(!o.isStreamingMode){if(o.navigationDirection==="prev"&&o.mode==="manga")if(o.singlePageMode)o.currentPage=Math.max(0,o.images.length-1);else{const c=ue();o.currentPage=Math.max(0,c.length-1)}else if(o.navigationDirection==="next-linked"&&o.mode==="manga"&&o.images.length>1)if(o.singlePageMode)o.currentPage=1;else{const c=ue();let d=0;for(let p=0;p<c.length;p++){const u=c[p];if((Array.isArray(u)?u:u.pages||[]).includes(1)){d=p;break}}o.currentPage=d}}o.navigationDirection=null,o.lastPageSingle&&!o.isStreamingMode&&await rn(),o.loading=!1,it(),o.isStreamingMode||wo(),o.mode==="webtoon"&&o._resumeScrollToPage&&setTimeout(()=>{const c=document.getElementById("reader-content");if(c){const d=c.querySelectorAll("img");d[o._resumeScrollToPage]&&d[o._resumeScrollToPage].scrollIntoView({behavior:"auto",block:"start"})}delete o._resumeScrollToPage},300)}async function So(e,t){o._streamAbortController&&o._streamAbortController.abort(),o._streamAbortController=new AbortController;const{signal:s}=o._streamAbortController;try{let a="/api/scrapers/preview-images-stream?";t&&(a+=`scraper=${encodeURIComponent(t)}&`),a+=`url=${encodeURIComponent(e)}`;const n=localStorage.getItem("manga_auth_token"),r={};n&&(r.Authorization=`Bearer ${n}`),console.log("[Reader] Starting stream from:",a);const i=await fetch(a,{headers:r,signal:s});if(!i.ok)throw new Error(`Failed to start stream: ${i.statusText}`);const l=i.body.getReader(),c=new TextDecoder;let d="";for(;;){const{value:p,done:u}=await l.read();if(u||s.aborted)break;d+=c.decode(p,{stream:!0});const m=d.split(`

`);d=m.pop();let k=!1;for(const v of m)if(v.startsWith("data: ")){const b=v.substring(6);try{const E=JSON.parse(b);if(E.type==="metadata")o.manga.title=E.title,o.manga.alias=E.title,it();else if(E.type==="image"){const $=`/api/scrapers/proxy-cover?url=${encodeURIComponent(E.url)}`;o.images.push($),k=!0}else if(E.type==="error")g("Stream error: "+E.message,"error");else if(E.type==="done")break}catch(E){console.error("Parse error for SSE data:",E)}}k&&He()}}catch(a){a.name!=="AbortError"&&(console.error("Preview stream error:",a),g("Stream failed: "+a.message,"error"))}finally{o._streamAbortController&&o._streamAbortController.signal===s&&(o._streamAbortController=null)}}async function Co(e=[]){console.log("[Reader] mount called with params:",e);let[t,s]=e,a=null;if(s&&s.includes("?")){const[r,i]=s.split("?");s=r,a=new URLSearchParams(i).get("version")}else{const r=window.location.hash.split("?")[1];r&&(a=new URLSearchParams(r).get("version"))}if(console.log("[Reader] mangaId:",t,"chapterNum:",s,"urlVersion:",a),!t||!s){V.go("/");return}const n=document.getElementById("app");if(o.loading=!0,console.log("[Reader] loading set to true, calling loadData..."),o.images=[],o.singlePageMode=!1,o._resumeScrollToPage=null,o.nextChapterImage=null,o.nextChapterNum=null,n.innerHTML=et(),s==="volume"&&e[2])await We(t,`volume:${e[2]}`);else if(a)await We(t,s,decodeURIComponent(a));else try{const r=await w.getBookmark(t),i=r.downloadedVersions||{},l=new Set(r.deletedChapterUrls||[]),c=i[parseFloat(s)];let d=[];if(Array.isArray(c)&&(d=c.filter(p=>!l.has(p))),d.length>1){let p=[];try{p=(await w.getChapterVersions(t,s)).versions||[]}catch{}const u=await on(d,s,r,p);if(u===null){V.go(`/manga/${t}`);return}await We(t,s,u)}else d.length===1?await We(t,s,d[0]):await We(t,s)}catch(r){console.log("[Reader] Error in version check, falling back:",r),await We(t,s)}if(n.innerHTML=et(),console.log("[Reader] render called, loading:",o.loading,"manga:",!!o.manga,"images:",o.images.length),Zt(),o.mode==="webtoon"&&o._resumeScrollToPage!=null){const r=o._resumeScrollToPage;o._resumeScrollToPage=null,setTimeout(()=>{const i=document.getElementById("reader-content");if(i){const l=i.querySelectorAll("img");l[r]&&l[r].scrollIntoView({behavior:"auto",block:"start"})}},300)}}async function xo(){console.log("[Reader] unmount called"),o._streamAbortController&&(o._streamAbortController.abort(),o._streamAbortController=null),Ze&&(clearTimeout(Ze),Ze=null);const e=an(),t=dn();document.body.classList.remove("reader-active"),document.removeEventListener("keydown",cn),o.manga=null,o.chapter=null,o.versionUrl=null,o.images=[],o.loading=!0,o.singlePageMode=!1,o.isStreamingMode=!1,o._resumeScrollToPage=null,o._preloadCache=null,await nt(e),await Ge(t)}function ts(e){return!!e&&(e.mode!==void 0||e.direction!==void 0||e.firstPageSingle!==void 0||e.lastPageSingle!==void 0)}function _s(e){e&&(e.mode&&(o.mode=e.mode),e.direction&&(o.direction=e.direction),e.firstPageSingle!==void 0&&(o.firstPageSingle=e.firstPageSingle),e.lastPageSingle!==void 0&&(o.lastPageSingle=e.lastPageSingle))}function dn(){return!o.manga||!o.chapter||o.isCollectionMode||o.isStreamingMode?null:{mangaId:o.manga.id,chapterNumber:o.chapter.number,settings:{mode:o.mode,direction:o.direction,firstPageSingle:o.firstPageSingle,lastPageSingle:o.lastPageSingle}}}async function Ge(e=dn()){if(!(!e||ee.isDemo))try{await w.updateChapterSettings(e.mangaId,e.chapterNumber,e.settings)}catch(t){console.error("Failed to save settings:",t)}}async function un(e){try{const t=await w.getBookmark(e),s=t.downloadedChapters||[],a=new Set(t.readChapters||[]),n=t.readingProgress||{},r=t.downloadedVersions||{},i=[...s].sort((c,d)=>c-d);let l=null;for(const c of i){const d=n[c];if(d&&d.page<d.totalPages&&!a.has(c)){l=c;break}}if(l===null){for(const c of i)if(!a.has(c)){l=c;break}}if(l===null&&i.length>0&&(l=i[0]),l!==null){const c=r[l]||[],d=Array.isArray(c)?c[0]:c,p=d?`?version=${encodeURIComponent(d)}`:"";V.go(`/read/${e}/${l}${p}`)}else g("No downloaded chapters to read","info")}catch(t){g("Failed to continue reading: "+t.message,"error")}}const Lo={mount:Co,unmount:xo,render:et,continueReading:un},pn="torrent-search-modal",Io=3e3;let ga=0,Vt=null;function _e(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Tt(e){if(!e)return"";const t=["B","KB","MB","GB","TB"];let s=0,a=e;for(;a>=1024&&s<t.length-1;)a/=1024,s++;return`${a<10&&s>0?a.toFixed(1):Math.round(a)} ${t[s]}`}function To(e){if(!e)return"";const t=Math.floor((Date.now()-new Date(e).getTime())/864e5);return t<1?"today":t<30?`${t}d`:t<365?`${Math.floor(t/30)}mo`:`${Math.floor(t/365)}y`}function Ao(e){return e?e.volume!==null&&e.volume!==void 0?e.volumeEnd?`Vol. ${e.volume}–${e.volumeEnd}`:`Vol. ${e.volume}`:e.chapter!==null&&e.chapter!==void 0?e.chapterEnd?`Ch. ${e.chapter}–${e.chapterEnd}`:`Ch. ${e.chapter}`:"":""}function Mo(e){switch(e.status){case"grabbing":return{kind:"pending",text:"Fetching the release for qBittorrent…"};case"downloading":{const t=Math.round((e.progress||0)*100);return{kind:"ok",text:`Downloading in qBittorrent${t?` · ${t}%`:""} · progress on the Queue page`,done:!0}}case"completed":return{kind:"ok",text:"Downloaded, waiting for import",done:!0};case"importing":return{kind:"ok",text:"Importing into the library…",done:!0};case"imported":return{kind:"ok",text:"Imported",done:!0};case"failed":return{kind:"error",text:`Failed: ${e.error||"unknown error"}`,done:!0,retry:!0};case"removed":return{kind:"error",text:"Removed from qBittorrent",done:!0,retry:!0};default:return{kind:"pending",text:e.status}}}function jt(){var e;(e=document.getElementById(pn))==null||e.remove(),document.removeEventListener("keydown",hn),Vt&&(Vt(),Vt=null)}function hn(e){e.key==="Escape"&&jt()}async function mn({query:e="",bookmarkId:t=null,bookmarkTitle:s="",library:a=null,onGrabbed:n}={}){const r=++ga;jt();let i;try{i=await w.getTorrentStatus()}catch{i={prowlarr:!1,qbittorrent:!1}}if(r!==ga)return;if(!i.prowlarr||!i.qbittorrent){g("Set up Prowlarr and qBittorrent under Settings > Torrents first","info");return}const l=document.createElement("div");l.id=pn,l.className="modal open torrent-modal";const c=t?`<div class="torrent-target">Releases go to <strong>${_e(s)}</strong> and are imported as volumes when they finish.</div>`:`<div class="torrent-target">
             <label>Add to
               <select id="torrent-target-select">
                 <option value="">New series (named after the release)</option>
                 ${(a||[]).map(y=>`<option value="${_e(y.id)}">${_e(y.alias||y.title)}</option>`).join("")}
               </select>
             </label>
           </div>`;l.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("download")} Find volume releases</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="torrent-body">
                <form class="torrent-search-form" id="torrent-search-form">
                    <input type="text" id="torrent-query" value="${_e(e)}" placeholder="Title to search the indexers for" autocomplete="off">
                    <button type="submit" class="btn btn-primary">Search</button>
                </form>
                ${c}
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
    `,document.body.appendChild(l),document.addEventListener("keydown",hn),l.querySelector(".modal-overlay").addEventListener("click",jt),l.querySelector('[data-act="close"]').addEventListener("click",jt);const d=l.querySelector("#torrent-results"),p=l.querySelector("#torrent-query");let u=[];const m=new Map;let k=null;const v=(y,L,B)=>{const O=d.querySelector(`.torrent-row-status[data-index="${y}"]`);O&&(O.className=`torrent-row-status ${L}`,O.textContent=B)},b=(y,L,B,O)=>{const N=d.querySelector(`.torrent-grab[data-index="${y}"]`);N&&(N.textContent=L,N.disabled=!B,N.classList.toggle("btn-primary",O),N.classList.toggle("btn-secondary",!O))},E=y=>{if(Array.isArray(y)){for(const[L,B]of m){let O=y.find(Y=>Y.hash===B.hash);if(O||(O=y.filter(Y=>Y.releaseTitle===B.title).sort((Y,z)=>String(z.addedAt||"").localeCompare(String(Y.addedAt||"")))[0]),!O)continue;B.hash=O.hash;const N=Mo(O);v(L,N.kind,N.text),N.retry?b(L,"Grab again",!0,!0):N.done&&b(L,"Grabbed",!1,!1),N.done&&(B.done=!0)}[...m.values()].some(L=>!L.done)||q()}},$=y=>E(y==null?void 0:y.torrents),C=async()=>{try{const y=await w.getTorrentDownloads();E(y.torrents)}catch{}},I=()=>{k||(k=setInterval(C,Io))},q=()=>{k&&(clearInterval(k),k=null)};K.on(te.TORRENT_UPDATE,$),Vt=()=>{K.off(te.TORRENT_UPDATE,$),q()};const T=y=>{if(u=y,m.clear(),q(),y.length===0){d.innerHTML='<div class="torrent-hint">No releases found. Try a shorter title.</div>';return}d.innerHTML=`
            <table class="torrent-table">
                <thead><tr><th>Release</th><th>Vol.</th><th>Size</th><th>Seeds</th><th>Indexer</th><th>Age</th><th></th></tr></thead>
                <tbody>
                ${y.map((L,B)=>{var O;return`
                    <tr>
                        <td class="torrent-title" title="${_e(L.title)}">
                            <div>${_e(L.title)}${(O=L.parsed)!=null&&O.digital?' <span class="badge badge-downloaded">Digital</span>':""}${L.infoUrl?` <a href="${_e(L.infoUrl)}" target="_blank" rel="noopener" class="torrent-info-link" title="Open on the indexer">${f("globe")}</a>`:""}</div>
                            <div class="torrent-row-status" data-index="${B}"></div>
                        </td>
                        <td>${_e(Ao(L.parsed))}</td>
                        <td>${Tt(L.size)}</td>
                        <td class="${(L.seeders??0)===0?"torrent-dead":""}">${L.seeders??"?"}</td>
                        <td>${_e(L.indexer)}</td>
                        <td>${To(L.publishDate)}</td>
                        <td>${L.hasDownload===!1?'<span class="text-muted" title="The indexer gave no download link">No link</span>':`<button class="btn btn-sm btn-primary torrent-grab" data-index="${B}">Grab</button>`}</td>
                    </tr>`}).join("")}
                </tbody>
            </table>`,d.querySelectorAll(".torrent-grab").forEach(L=>L.addEventListener("click",()=>h(parseInt(L.dataset.index,10),L)))},F=async()=>{const y=p.value.trim();if(y){d.innerHTML=`<div class="torrent-hint">${f("loader",{spin:!0})} Searching the indexers…</div>`;try{const L=await w.searchTorrents(y);T(L.results||[])}catch(L){d.innerHTML=`<div class="torrent-hint error">${_e(L.message)}</div>`}}},h=async(y,L)=>{var Y,z,ae;const B=u[y];if(!B)return;const O=l.querySelector("#torrent-target-select"),N=t||O&&O.value||null;L.disabled=!0,L.textContent="Sending…",v(y,"pending","Sending to qBittorrent…");try{const U=((Y=l.querySelector("#torrent-auto-import"))==null?void 0:Y.checked)??null,S=await w.grabTorrent(B.id,{bookmarkId:N,newSeriesTitle:N?null:((z=B.parsed)==null?void 0:z.title)||null,autoImport:U});m.set(y,{hash:(ae=S.torrent)==null?void 0:ae.hash,title:B.title,done:!1}),b(y,"Grabbed",!1,!1),S.torrent&&E([S.torrent]),I(),typeof n=="function"&&n(S.torrent)}catch(U){b(y,"Grab again",!0,!0),v(y,"error",`Failed: ${U.message}`)}};l.querySelector("#torrent-magnet-form").addEventListener("submit",async y=>{var U,S;y.preventDefault();const L=l.querySelector("#torrent-magnet"),B=l.querySelector("#torrent-magnet-result"),O=L.value.trim();if(!O){L.focus();return}const N=l.querySelector("#torrent-target-select"),Y=t||N&&N.value||null,z=((U=l.querySelector("#torrent-auto-import"))==null?void 0:U.checked)??null,ae=y.currentTarget.querySelector("button");ae.disabled=!0,B.hidden=!1,B.className="torrent-hint",B.textContent="Sending to qBittorrent…";try{const A=await w.addMagnet(O,{bookmarkId:Y,autoImport:z});L.value="",B.textContent=`Added "${((S=A.torrent)==null?void 0:S.name)||"link"}"${Y?"":" as a new series"}; follow it on the Queue page.`,A.torrent&&E([A.torrent]),I(),g("Magnet link added","success"),typeof n=="function"&&n(A.torrent)}catch(A){B.className="torrent-hint error",B.textContent=A.message}finally{ae.disabled=!1}}),l.querySelector("#torrent-search-form").addEventListener("submit",y=>{y.preventDefault(),F()}),e?F():p.focus()}const qs="chapter-pages-modal";function Qe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Bo(e){try{const t=String(e).split("?")[0];return decodeURIComponent(t.slice(t.lastIndexOf("/")+1))}catch{return String(e).slice(String(e).lastIndexOf("/")+1)}}function $t(){var e;(e=document.getElementById(qs))==null||e.remove(),document.removeEventListener("keydown",gn)}function gn(e){e.key==="Escape"&&$t()}function _o({mangaId:e,num:t,title:s="",versions:a=[],versionUrl:n=null,onChanged:r}={}){var q,T,F,h;$t();const i=a.filter(y=>y.url);let l=n&&i.some(y=>y.url===n)?n:((q=i[0])==null?void 0:q.url)??null;const c=document.createElement("div");c.id=qs,c.className="modal open chapter-pages-modal",c.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("images")} Chapter ${Qe(t)}${s?` · ${Qe(s)}`:""}</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="chapter-pages-toolbar">
                ${i.length>1?`<label class="chapter-pages-version">Version
                    <select id="cp-version">${i.map(y=>`<option value="${Qe(y.url)}" ${y.url===l?"selected":""}>${Qe(y.label||y.folder)} · ${y.imageCount} pages</option>`).join("")}</select>
                </label>`:`<span class="torrent-hint" id="cp-folder">${Qe(((T=i[0])==null?void 0:T.folder)||((F=a[0])==null?void 0:F.folder)||"")}</span>`}
                <span class="spacer"></span>
                <span class="torrent-hint" id="cp-count"></span>
                <button type="button" class="btn btn-sm btn-secondary" id="cp-read" title="Open in the reader">${f("play")} Read</button>
            </div>
            <div class="chapter-pages-hint">Rotate, cut a double page in two, swap two pages (pick one, then the other) or delete. Changes are made to the files on disk right away.</div>
            <div class="chapter-pages-body" id="cp-body"><div class="torrent-hint">${f("loader",{spin:!0})} Loading pages…</div></div>
        </div>
    `,document.body.appendChild(c),document.addEventListener("keydown",gn),c.querySelector(".modal-overlay").addEventListener("click",$t),c.querySelector('[data-act="close"]').addEventListener("click",$t);const d=c.querySelector("#cp-body"),p=c.querySelector("#cp-count");let u=[],m=null,k=!1,v=!1;const b=y=>{u=(y||[]).map(L=>typeof L=="string"?L:L==null?void 0:L.url).filter(Boolean)},E=()=>{if(p.textContent=`${u.length} page${u.length===1?"":"s"}`,u.length===0){d.innerHTML='<div class="torrent-hint">No pages on disk for this version.</div>';return}d.innerHTML=`<div class="chapter-pages-grid">${u.map((y,L)=>{const B=Bo(y),O=m===B;return`
            <figure class="chapter-page ${O?"picked":""}" data-name="${Qe(B)}">
                <img src="${Qe(y)}${y.includes("?")?"&":"?"}t=${Date.now()}" alt="Page ${L+1}" loading="lazy" decoding="async">
                <figcaption>
                    <span class="chapter-page-num">${L+1}</span>
                    <span class="chapter-page-tools">
                        <button type="button" class="btn-icon small" data-tool="rotate" title="Rotate 90°">${f("rotate-cw")}</button>
                        <button type="button" class="btn-icon small" data-tool="split" title="Cut this page in two">${f("columns-2")}</button>
                        <button type="button" class="btn-icon small ${O?"success":""}" data-tool="swap" title="${O?"Cancel swap":m?"Swap with the picked page":"Swap: pick this page, then another"}">${f("arrow-left-right")}</button>
                        <button type="button" class="btn-icon small danger" data-tool="delete" title="Delete this page">${f("trash-2")}</button>
                    </span>
                </figcaption>
            </figure>`}).join("")}</div>`},$=async()=>{if(!l){d.innerHTML=`<div class="torrent-hint">${a.length?"This folder is not linked to a downloaded version, so its pages cannot be edited here. Use the versions list on the chapter row to delete it.":"This chapter has no pages on disk."}</div>`,p.textContent="";return}try{const y=await w.getReaderImages(e,t,l);b(y.images),E()}catch(y){d.innerHTML=`<div class="torrent-hint error">${Qe(y.message)}</div>`}},C=async(y,L)=>{if(!k){k=!0,d.classList.add("busy");try{const B=await L();v=!0,B&&Array.isArray(B.images)?(b(B.images),E()):await $()}catch(B){g(`${y} failed: ${B.message}`,"error")}finally{k=!1,d.classList.remove("busy")}}};d.addEventListener("click",async y=>{var N;const L=y.target.closest("[data-tool]");if(!L)return;const B=(N=L.closest(".chapter-page"))==null?void 0:N.dataset.name;if(!B)return;const O=L.dataset.tool;if(O==="rotate")return C("Rotate",()=>w.rotatePage(e,t,B,90,l));if(O==="split")return C("Split",()=>w.splitPage(e,t,B,l));if(O==="delete")return await re(`Delete page "${B}" from disk?`,{danger:!0})?C("Delete",()=>w.deletePage(e,t,B,l)):void 0;if(O==="swap"){if(m===B){m=null,E();return}if(!m){m=B,E();return}const Y=m;return m=null,C("Swap",()=>w.swapPages(e,t,Y,B,l))}}),(h=c.querySelector("#cp-version"))==null||h.addEventListener("change",y=>{l=y.target.value,m=null,$()}),c.querySelector("#cp-read").addEventListener("click",()=>{$t(),window.location.hash=`#/read/${e}/${t}${l?`?version=${encodeURIComponent(l)}`:""}`});const I=new MutationObserver(()=>{document.getElementById(qs)||(I.disconnect(),v&&typeof r=="function"&&r())});I.observe(document.body,{childList:!0}),$()}const ss="import-review-modal";function we(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function qo(e){const t=e.parsed||{};return t.volume!==null&&t.volume!==void 0?t.volumeEnd?`name says volumes ${t.volume}–${t.volumeEnd}`:`name says volume ${t.volume}`:t.chapter!==null&&t.chapter!==void 0?t.chapterEnd?`name says chapters ${t.chapter}–${t.chapterEnd}`:`name says chapter ${t.chapter}`:"no number in the name"}const fa=e=>new Promise(t=>setTimeout(t,e));async function Po(e,t){if(!e.importId)return e;for(;;){if(!document.getElementById(ss))return null;let s;try{s=await w.getImport(e.importId)}catch{await fa(2e3);continue}if(s.status==="done")return{bookmarkId:s.bookmarkId,summary:s.summary};if(s.status==="failed")throw new Error(s.error||"Import failed");const a=s.status==="queued"?"Queued behind other tasks…":`Importing ${Math.min(s.done+1,s.total||s.done+1)} of ${s.total||"?"}${s.current?`: ${we(s.current)}`:""}`;t.innerHTML=`
            <div class="torrent-row-status">${f("loader",{spin:!0})} ${a}</div>
            <div class="torrent-hint">You can close this dialog; the import carries on and shows on the <a href="#/queue">Queue</a> page.</div>`,await fa(1500)}}function Et(){var e;(e=document.getElementById(ss))==null||e.remove(),document.removeEventListener("keydown",fn)}function fn(e){e.key==="Escape"&&Et()}async function vn(e,{onImported:t}={}){var b,E,$,C,I,q;const s=e,a=!e.hash;Et();const n=document.createElement("div");n.id=ss,n.className="modal open torrent-modal",n.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("list-checks")} Review import</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="torrent-body" id="review-body"><div class="torrent-hint">${f("loader",{spin:!0})} Reading the download…</div></div>
            <div class="modal-footer" id="review-footer" hidden></div>
        </div>
    `,document.body.appendChild(n),document.addEventListener("keydown",fn),n.querySelector(".modal-overlay").addEventListener("click",Et),n.querySelector('[data-act="close"]').addEventListener("click",Et);const r=n.querySelector("#review-body"),i=n.querySelector("#review-footer");let l;try{l=a?await w.getFolderContents(e.path,e.bookmarkId||null):await w.getTorrentContents(s.hash)}catch(T){r.innerHTML=`<div class="torrent-hint error">${we(T.message)}</div>`;return}if(!document.getElementById(ss))return;let c=[];if(!l.bookmarkId)try{const T=await w.getBookmarks();c=(T.bookmarks||T||[]).map(F=>({id:F.id,title:F.alias||F.title})).sort((F,h)=>F.title.localeCompare(h.title))}catch{}const d=l.items||[],p=new Map((((b=l.existing)==null?void 0:b.volumes)||[]).map(T=>[Number(T.number),T.name])),u=new Set((((E=l.existing)==null?void 0:E.chapters)||[]).map(Number));r.innerHTML=`
        <div class="torrent-target">
            <strong>${we(l.releaseName||s.name)}</strong> · ${d.length} item${d.length===1?"":"s"}
            ${l.bookmarkId?` · into <strong>${we(l.bookmarkTitle)}</strong>`:` · into <label>
                    <select id="review-target">
                        <option value="">New series “${we(l.newSeriesTitle||s.name)}”</option>
                        ${c.map(T=>`<option value="${we(T.id)}">${we(T.title)}</option>`).join("")}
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
            ${d.map((T,F)=>`
                <tr data-index="${F}">
                    <td><input type="checkbox" class="rv-pick" checked></td>
                    <td class="torrent-title">
                        <div>${T.kind==="dir"?f("folder"):f("package")} ${we(T.name)}</div>
                        <div class="torrent-row-status">${we(qo(T))}</div>
                    </td>
                    <td>${T.kind==="dir"?`${T.pages??"?"} pages`:Tt(T.size)}</td>
                    <td>
                        <select class="rv-as">
                            <option value="volume" ${T.as==="volume"?"selected":""}>Volume</option>
                            <option value="chapter" ${T.as==="chapter"?"selected":""} ${T.kind==="dir"?"disabled":""}>Chapter</option>
                        </select>
                    </td>
                    <td><input type="number" step="any" min="0" class="rv-num" value="${T.number??""}"></td>
                    <td class="rv-warn"></td>
                </tr>`).join("")}
            </tbody>
        </table>`}
        ${($=l.unsupported)!=null&&$.length?`<div class="torrent-hint">Cannot import: ${l.unsupported.map(we).join(", ")} (only .cbz/.zip and image folders).</div>`:""}
        <div id="review-result"></div>
    `;const m=()=>[...r.querySelectorAll("tr[data-index]")],k=T=>({index:parseInt(T.dataset.index,10),picked:T.querySelector(".rv-pick").checked,as:T.querySelector(".rv-as").value,number:parseFloat(T.querySelector(".rv-num").value)}),v=()=>{const T=m().map(k),F=new Map;for(const L of T){if(!L.picked||!Number.isFinite(L.number))continue;const B=`${L.as}:${L.number}`;F.set(B,(F.get(B)||0)+1)}let h=0;for(const L of m()){const B=k(L),O=L.querySelector(".rv-warn"),N=[];B.picked&&(h++,Number.isFinite(B.number)?(F.get(`${B.as}:${B.number}`)>1&&N.push(`same ${B.as} number as another file`),B.as==="volume"&&p.has(B.number)&&N.push(`replaces ${p.get(B.number)}`),B.as==="chapter"&&u.has(B.number)&&N.push(`replaces downloaded chapter ${B.number}`)):N.push("needs a number")),O.textContent=N.join(" · "),L.classList.toggle("rv-skipped",!B.picked)}const y=i.querySelector("#review-import");y&&(y.disabled=h===0,y.textContent=`Import ${h} selected`)};r.addEventListener("change",v),r.addEventListener("input",v),(C=r.querySelector("#review-all"))==null||C.addEventListener("click",()=>{m().forEach(T=>{T.querySelector(".rv-pick").checked=!0}),v()}),(I=r.querySelector("#review-none"))==null||I.addEventListener("click",()=>{m().forEach(T=>{T.querySelector(".rv-pick").checked=!1}),v()}),i.hidden=!1,i.innerHTML=`
        <span class="torrent-hint">Existing volumes with the same number are replaced.</span>
        <span class="spacer"></span>
        <button type="button" class="btn btn-secondary" data-act="close">Cancel</button>
        ${d.length?'<button type="button" class="btn btn-primary" id="review-import">Import</button>':""}
    `,i.querySelector('[data-act="close"]').addEventListener("click",Et),v(),(q=i.querySelector("#review-import"))==null||q.addEventListener("click",async()=>{var B,O,N,Y;const T=i.querySelector("#review-import"),F=m().map(k),h=F.map(z=>({path:d[z.index].path,as:z.picked?z.as:"skip",number:z.number})),y=F.filter(z=>z.picked);if(y.length===0)return;if(y.some(z=>!Number.isFinite(z.number))){g("Every selected item needs a number","error");return}const L=l.bookmarkId||((B=r.querySelector("#review-target"))==null?void 0:B.value)||null;T.disabled=!0,T.textContent="Importing…",r.querySelectorAll("input, select, button").forEach(z=>{z.disabled=!0});try{const z=a?await w.importFolder({path:e.path,bookmarkId:L,newSeriesTitle:l.newSeriesTitle||e.name,selection:h}):await w.importTorrent(s.hash,L,h);T.textContent="Importing…",i.querySelector('[data-act="close"]').textContent="Close";const ae=await Po(z,r.querySelector("#review-result"));if(!ae)return;const U=((O=ae.summary)==null?void 0:O.volumes)||[],S=((N=ae.summary)==null?void 0:N.chapters)||[],A=((Y=ae.summary)==null?void 0:Y.skipped)||[];r.querySelector("#review-result").innerHTML=`
                <div class="torrent-row-status ok">${f("check")} Imported ${U.length} volume${U.length===1?"":"s"}${U.length?` (${U.map(R=>we(R.name)).join(", ")})`:""}${S.length?` and ${S.length} chapter${S.length===1?"":"s"}`:""}.</div>
                ${A.length?`<ul class="task-error-list">${A.map(R=>`<li>${we(R)}</li>`).join("")}</ul>`:""}
                <a href="#/manga/${we(ae.bookmarkId)}" class="btn btn-sm btn-secondary">Open the series</a>
            `,T.textContent="Done",i.querySelector('[data-act="close"]').textContent="Close",typeof t=="function"&&t(ae)}catch(z){r.querySelectorAll("input, select, button").forEach(ae=>{ae.disabled=!1}),r.querySelector("#review-result").innerHTML=`<div class="torrent-row-status error">Import failed: ${we(z.message)}</div>`,T.disabled=!1,v()}})}const yn="folder-import-modal";function Oe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function St(){var e;(e=document.getElementById(yn))==null||e.remove(),document.removeEventListener("keydown",bn)}function bn(e){e.key==="Escape"&&St()}function Ro({bookmarkId:e=null,bookmarkTitle:t="",onImported:s}={}){St();const a=document.createElement("div");a.id=yn,a.className="modal open torrent-modal folder-import-modal",a.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${f("folder")} Import from folder${t?` into ${Oe(t)}`:""}</h2>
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
    `,document.body.appendChild(a),document.addEventListener("keydown",bn),a.querySelector(".modal-overlay").addEventListener("click",St),a.querySelectorAll('[data-act="close"]').forEach(u=>u.addEventListener("click",St));const n=a.querySelector("#fi-crumbs"),r=a.querySelector("#fi-list"),i=a.querySelector("#fi-current"),l=a.querySelector("#fi-import");let c=null;const d=u=>{c=u,l.disabled=!u,l.textContent=(u==null?void 0:u.kind)==="archive"?"Import this archive":"Import this folder",i.textContent=u?u.path:"",r.querySelectorAll(".folder-entry").forEach(m=>m.classList.toggle("picked",!!u&&m.dataset.path===u.path))},p=async u=>{r.innerHTML=`<div class="torrent-hint">${f("loader",{spin:!0})} Loading…</div>`;let m;try{m=await w.browseImportFolders(u)}catch(v){r.innerHTML=`<div class="torrent-hint error">${Oe(v.message)}</div>`,n.innerHTML="",d(null);return}m.path,n.innerHTML=m.path?`<button type="button" class="btn btn-sm btn-secondary" data-go="">${f("hard-drive")} Roots</button>
               ${m.parent?`<button type="button" class="btn btn-sm btn-secondary" data-go="${Oe(m.parent)}">${f("chevron-left")} Up</button>`:""}
               <span class="folder-path" title="${Oe(m.path)}">${Oe(m.path)}</span>`:'<span class="folder-path">Folders this app may import from</span>',n.querySelectorAll("[data-go]").forEach(v=>v.addEventListener("click",()=>p(v.dataset.go||null)));const k=m.entries||[];r.innerHTML=k.length?k.map(v=>`
                <div class="folder-entry ${v.exists===!1?"missing":""}" data-path="${Oe(v.path)}" data-kind="${v.kind}" data-name="${Oe(v.name)}">
                    <span class="folder-entry-icon">${v.kind==="dir"?f("folder"):f("package")}</span>
                    <span class="folder-entry-name">${Oe(v.name)}${v.exists===!1?" <small>(not found on this machine)</small>":""}</span>
                    <span class="folder-entry-meta">${v.kind==="archive"?Tt(v.size):""}</span>
                    ${v.kind==="dir"&&v.exists!==!1?`<button type="button" class="btn btn-sm btn-secondary" data-open="${Oe(v.path)}">Open</button>`:""}
                </div>`).join(""):'<div class="torrent-hint">Empty: no sub-folders and no .cbz/.zip files here.</div>',r.querySelectorAll("[data-open]").forEach(v=>v.addEventListener("click",b=>{b.stopPropagation(),p(v.dataset.open)})),r.querySelectorAll(".folder-entry").forEach(v=>{v.addEventListener("click",()=>{v.classList.contains("missing")||d({path:v.dataset.path,name:v.dataset.name,kind:v.dataset.kind})}),v.addEventListener("dblclick",()=>{v.dataset.kind==="dir"&&!v.classList.contains("missing")&&p(v.dataset.path)})}),d(m.path&&!m.roots.includes(m.path)?{path:m.path,name:m.path.split(/[\\/]/).pop(),kind:"dir"}:null)};l.addEventListener("click",()=>{if(!c)return;const u={path:c.path,name:c.name,bookmarkId:e,bookmarkTitle:t};St(),vn(u,{onImported:s})}),p(null)}const wn="volume-manager-modal";function ft(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ps(){var e;(e=document.getElementById(wn))==null||e.remove(),document.removeEventListener("keydown",kn)}function kn(e){e.key==="Escape"&&Ps()}function Do(e){if(e.kind==="release")return`${e.source==="torrent"?"Torrent":"Archive"} release · ${e.pageCount||0} pages`;const t=(e.chapters||[]).length;return`Chapter collection · ${t} chapter${t===1?"":"s"}`}function No(e,{onChanged:t}={}){Ps();let s=[...e.volumes||[]],a=!1;const n=document.createElement("div");n.id=wn,n.className="modal open torrent-modal",n.innerHTML=`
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
    `,document.body.appendChild(n),document.addEventListener("keydown",kn);const r=n.querySelector("#vm-body"),i=n.querySelector("#vm-delete"),l=n.querySelector("#vm-save"),c=()=>{Ps(),a&&typeof t=="function"&&t()};n.querySelector(".modal-overlay").addEventListener("click",c),n.querySelectorAll('[data-act="close"]').forEach($=>$.addEventListener("click",c));const d=()=>{var $,C;r.innerHTML=s.length===0?'<div class="torrent-hint">No volumes left.</div>':`
            <div class="review-tools">
                <button type="button" class="btn btn-sm btn-secondary" id="vm-all">Select all</button>
                <button type="button" class="btn btn-sm btn-secondary" id="vm-none">Select none</button>
                <span class="torrent-hint">Edit a name or number and press Save. Deleting a release volume removes its pages from disk.</span>
            </div>
            <table class="torrent-table volume-manager-table">
                <thead><tr><th></th><th></th><th>No.</th><th>Name</th><th>Kind</th><th>Order</th><th></th></tr></thead>
                <tbody>
                ${s.map((I,q)=>`
                    <tr data-id="${ft(I.id)}">
                        <td><input type="checkbox" class="vm-pick"></td>
                        <td>${I.cover?`<img class="vm-cover" src="${ft(I.cover)}" alt="">`:`<span class="vm-cover vm-cover-empty">${f("book")}</span>`}</td>
                        <td><input type="number" step="any" min="0" class="vm-number" value="${I.number??""}" placeholder="–"></td>
                        <td><input type="text" class="vm-name" value="${ft(I.name)}"></td>
                        <td class="vm-kind">${ft(Do(I))}</td>
                        <td class="vm-order">
                            <button type="button" class="btn-icon small vm-move" data-dir="up" title="Move up" ${q===0?"disabled":""}>${f("chevron-up")}</button>
                            <button type="button" class="btn-icon small vm-move" data-dir="down" title="Move down" ${q===s.length-1?"disabled":""}>${f("chevron-down")}</button>
                        </td>
                        <td><button type="button" class="btn-icon small danger vm-delete-one" title="Delete this volume">${f("trash-2")}</button></td>
                    </tr>`).join("")}
                </tbody>
            </table>
            <div id="vm-result"></div>`,($=r.querySelector("#vm-all"))==null||$.addEventListener("click",()=>{r.querySelectorAll(".vm-pick").forEach(I=>{I.checked=!0}),k()}),(C=r.querySelector("#vm-none"))==null||C.addEventListener("click",()=>{r.querySelectorAll(".vm-pick").forEach(I=>{I.checked=!1}),k()}),r.querySelectorAll(".vm-move").forEach(I=>I.addEventListener("click",()=>b(I.closest("tr").dataset.id,I.dataset.dir))),r.querySelectorAll(".vm-delete-one").forEach(I=>I.addEventListener("click",()=>E([I.closest("tr").dataset.id]))),k()},p=()=>[...r.querySelectorAll("tr[data-id]")],u=()=>p().map($=>{const C=s.find(h=>h.id===$.dataset.id),I=$.querySelector(".vm-name").value.trim(),q=$.querySelector(".vm-number").value,T=q===""?null:parseFloat(q),F={};return I&&I!==C.name&&(F.name=I),T!==null&&Number.isFinite(T)&&T!==C.number&&(F.number=T),{id:C.id,patch:F,tr:$}}).filter($=>Object.keys($.patch).length>0),m=()=>p().filter($=>$.querySelector(".vm-pick").checked).map($=>$.dataset.id),k=()=>{const $=m().length;i.disabled=$===0,i.textContent=$?`Delete ${$} selected`:"Delete selected";const C=u().length;l.disabled=C===0,l.textContent=C?`Save ${C} change${C===1?"":"s"}`:"Save changes"};r.addEventListener("input",k),r.addEventListener("change",k);const v=async()=>{const $=await w.getBookmark(e.id);s=[...($.bookmark||$).volumes||[]],d()},b=async($,C)=>{try{await w.reorderVolume(e.id,$,C),a=!0,await v()}catch(I){g(`Could not move: ${I.message}`,"error")}},E=async $=>{const C=s.filter(F=>$.includes(F.id));if(C.length===0)return;const I=C.filter(F=>F.kind==="release").length,q=C.length===1?`“${C[0].name}”`:`${C.length} volumes`,T=I?` ${I===C.length?C.length===1?"Its":"Their":`${I} of them are releases; their`} pages are removed from disk.`:"";if(await re(`Delete ${q}?${T}`,{danger:!0}))try{const F=await w.bulkDeleteVolumes(e.id,$);a=!0,g(`Deleted ${F.deleted} volume${F.deleted===1?"":"s"}`,"success"),await v()}catch(F){g(`Delete failed: ${F.message}`,"error")}};i.addEventListener("click",()=>E(m())),l.addEventListener("click",async()=>{const $=u();if($.length===0)return;l.disabled=!0,l.textContent="Saving…";const C=[];for(const I of $)try{await w.updateVolume(e.id,I.id,I.patch),a=!0}catch(q){const T=s.find(F=>F.id===I.id);C.push(`${(T==null?void 0:T.name)||I.id}: ${q.message}`)}if(C.length?g(C.join(" · "),"error"):g(`Saved ${$.length} change${$.length===1?"":"s"}`,"success"),await v(),C.length){const I=r.querySelector("#vm-result");I&&(I.innerHTML=`<ul class="task-error-list">${C.map(ft).map(q=>`<li>${q}</li>`).join("")}</ul>`)}}),d()}const xt=50;let x={manga:null,categories:[],currentPage:0,filter:"all",loading:!0,selectionMode:!1,selected:new Set,activeVolume:null,activeVolumeId:null,cbzFiles:[],manageChapters:!1,mergeMode:!1,mergeSelection:new Set,mergeTargetTouched:!1,mergeTitleTouched:!1,offlineChapters:new Set,isAutoOffline:!1,volumesCollapsed:!1};const $n=e=>`volumes_collapsed_${e}`;function Fo(e){var s;const t=localStorage.getItem($n(e==null?void 0:e.id));return t!==null?t==="1":(((s=e==null?void 0:e.volumes)==null?void 0:s.length)||0)>8}function Oo(e){if(!(e.autoCheck===!0))return`<button class="btn btn-secondary" id="schedule-btn">${f("alarm-clock")} Schedule</button>`;const s=e.checkSchedule==="weekly"?`${(e.checkDay||"monday").charAt(0).toUpperCase()+(e.checkDay||"monday").slice(1)} ${e.checkTime||"06:00"}`:e.checkSchedule==="daily"?`Daily ${e.checkTime||"06:00"}`:"Every 6h";return`<button class="btn btn-primary" id="schedule-btn">${f("alarm-clock")} ${s}</button>`}function Uo(e){const t=e.autoCheck===!0,s=e.checkSchedule||"daily",a=e.checkDay||"monday",n=e.checkTime||"06:00",r=e.autoDownload||!1;return`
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
  `}function Rs(){var F;if(x.loading)return`
      ${ve()}
      <div class="container">
        <div class="loading-center"><div class="loading-spinner"></div></div>
      </div>
    `;const e=x.manga;if(!e)return`
      ${ve()}
      <div class="container">
        <div class="empty-state">
          <h2>Manga not found</h2>
          <button class="btn btn-primary" id="back-btn">← Back to Library</button>
        </div>
      </div>
    `;const t=e.alias||e.title,s=e.chapters||[],a=new Set(e.downloadedChapters||[]),n=new Set(e.readChapters||[]),r=new Set(s.map(h=>h.number)).size,i=new Set(e.excludedChapters||[]),l=new Set(e.deletedChapterUrls||[]),c=e.volumes||[],d=new Set;c.forEach(h=>{(h.chapters||[]).forEach(y=>d.add(y))});let p;x.filter==="hidden"?p=s.filter(h=>i.has(h.number)||l.has(h.url)):p=s.filter(h=>!i.has(h.number)&&!l.has(h.url));const u=p.filter(h=>!d.has(h.number));let m=[];if(x.activeVolume){const h=new Set(x.activeVolume.chapters||[]);m=p.filter(y=>h.has(y.number))}else m=u;const k=new Map;m.forEach(h=>{k.has(h.number)||k.set(h.number,[]),k.get(h.number).push(h)});let v=Array.from(k.entries()).sort((h,y)=>h[0]-y[0]);x.filter==="downloaded"?v=v.filter(([h])=>a.has(h)):x.filter==="not-downloaded"?v=v.filter(([h])=>!a.has(h)):x.filter==="main"?v=v.filter(([h])=>Number.isInteger(h)):x.filter==="extra"&&(v=v.filter(([h])=>!Number.isInteger(h)));const b=Math.max(1,Math.ceil(v.length/xt));x.currentPage>=b&&(x.currentPage=Math.max(0,b-1));const E=x.currentPage*xt,C=[...v.slice(E,E+xt)].reverse(),I=k.size,q=[...k.keys()].filter(h=>a.has(h)).length;n.size;let T="";if(x.activeVolume){const h=x.activeVolume;let y=null;h.local_cover?y=`/api/public/covers/${e.id}/${encodeURIComponent(h.local_cover.split(/[/\\]/).pop())}`:h.cover&&(y=h.cover),T=`
      ${ve()}
      <div class="container">
        <div class="manga-detail">
          <div class="manga-detail-header">
            <div class="manga-detail-cover">
              ${y?`<img src="${y}" alt="${h.name}">`:be("book")}
            </div>
            <div class="manga-detail-info">
              <div class="meta-item" style="margin-bottom: 8px;">
                <a href="#/manga/${e.id}" class="text-muted" style="text-decoration:none;">← ${t}</a>
              </div>
              <h1>${tt(h.name)}</h1>
              <div class="manga-detail-meta">
                ${h.kind==="release"?`<span class="meta-item">${h.source==="torrent"?"Torrent":"Archive"} release · ${h.pageCount} pages</span>${h.releaseName?`<span class="meta-item text-muted" title="${lt(h.releaseName)}">${tt(h.releaseName)}</span>`:""}`:""}
                <span class="meta-item">${I} Chapters</span>
                ${q>0?`<span class="meta-item downloaded">${q} Downloaded</span>`:""}
              </div>
               <div class="manga-detail-actions">
                 ${h.kind==="release"?`<button class="btn btn-primary" id="read-volume-btn" data-vol-id="${h.id}">${f("play")} Read volume</button>`:""}
                 <button class="btn btn-secondary" onclick="window.location.hash='#/manga/${e.id}'">Back to Manga</button>
                 <button class="btn btn-secondary" id="manage-chapters-btn">${x.manageChapters?"Done Managing":`${f("plus")} Add Chapters`}</button>
                 <button class="btn btn-secondary" id="edit-vol-btn" data-vol-id="${h.id}">${f("pencil")} Edit Volume</button>
               </div>
            </div>
          </div>
      `}else{const h=e.localCover?`/api/public/covers/${e.id}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover;T=`
        ${ve()}
        <div class="container">
          <div class="manga-detail">
            <div class="manga-detail-header">
              <div class="manga-detail-cover">
                ${h?`<img src="${h}" alt="${t}">`:be("book")}
              </div>
              <div class="manga-detail-info">
                <h1>${t}</h1>
                <div class="manga-detail-meta">
                  <span class="meta-item accent" id="source-label" style="cursor: pointer;" title="Click to change source">${e.website||"Local"}</span>
                  <span class="meta-item" title="${r} distinct chapters across ${((F=e.chapters)==null?void 0:F.length)||0} version rows">${r} Chapters</span>
                  ${a.size>0?`<span class="meta-item downloaded">${a.size} Downloaded</span>`:""}
                  ${n.size>0?`<span class="meta-item">${n.size} Read</span>`:""}
                </div>
                ${(e.artists||[]).length>0||(e.categories||[]).length>0?`
                <div class="manga-artists" style="margin-top: 8px;">
                  ${(e.artists||[]).length>0?`
                    <span class="meta-label">Author:</span>
                    ${e.artists.map(y=>`<a href="#//" class="artist-link" data-artist="${y}">${y}</a>`).join(", ")}
                  `:""}
                  ${(e.categories||[]).length>0?`
                    <span class="meta-label" style="margin-left: ${(e.artists||[]).length>0?"16px":"0"};">Tags:</span>
                    ${e.categories.map(y=>`<span class="tag">${y}</span>`).join("")}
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
              ${ee.canDownload?`<button class="btn btn-secondary" id="find-volumes-btn" title="Search the torrent indexers for volume releases of this title">${f("package")} Find volumes</button>`:""}
              ${ee.canDownload?`<button class="btn btn-secondary" id="import-folder-btn" title="Import a release that is already on disk (torrent folder), without downloading it again">${f("folder")} Import from folder</button>`:""}
              <button class="btn btn-secondary" id="anilist-track-btn" style="display:none;">${f("link")} Track</button>
              ${(e.volumes||[]).length===0?'<button class="btn btn-secondary" id="add-volume-btn">+ Add Volume</button>':""}
              ${Oo(e)}
            </div>
            ${e.description?`<p class="manga-description">${e.description}</p>`:""}
            ${x.cbzFiles.length>0?`
            <div class="cbz-section" style="margin-top: 16px; padding: 12px; background: var(--bg-secondary); border-radius: 8px;">
              <h3 style="margin: 0 0 12px 0;">${f("package")} CBZ Files (${x.cbzFiles.length})</h3>
              <div class="cbz-list">
                ${x.cbzFiles.map(y=>`
                  <div class="cbz-item" style="display: flex; align-items: center; justify-content: space-between; padding: 8px; background: var(--bg-primary); border-radius: 4px; margin-bottom: 8px;">
                    <div>
                      <div style="font-weight: bold;">${y.name}</div>
                      <div style="font-size: 12px; color: var(--text-secondary);">
                        ${y.chapterNumber?`Chapter ${y.chapterNumber}`:"Unknown chapter"}
                        ${y.isExtracted?` | ${f("check")} Extracted`:""}
                      </div>
                    </div>
                    <button class="btn btn-small ${y.isExtracted?"btn-secondary":"btn-primary"}" 
                            data-cbz-path="${encodeURIComponent(y.path)}" 
                            data-cbz-chapter="${y.chapterNumber||1}"
                            data-cbz-extracted="${y.isExtracted}">
                      ${y.isExtracted?"Re-Extract":"Extract"}
                    </button>
                  </div>
                `).join("")}
              </div>
            </div>
            `:""}
          </div>
        </div>
      `}return`
    ${T}
        
        ${x.activeVolume?x.manageChapters?Jo(e,u):"":Yo(e,a)}
        
        <div class="chapter-section">
          <div class="chapter-header">
            <h2>Chapters</h2>
            <div class="chapter-filters">
              <button class="filter-btn ${x.filter==="all"?"active":""}" data-filter="all">
                All (${k.size})
              </button>
              <button class="filter-btn ${x.filter==="downloaded"?"active":""}" data-filter="downloaded">
                Downloaded (${q})
              </button>
              <button class="filter-btn ${x.filter==="not-downloaded"?"active":""}" data-filter="not-downloaded">
                Not DL'd
              </button>
              <button class="filter-btn ${x.filter==="hidden"?"active":""}" data-filter="hidden">
                Hidden
              </button>
              ${!x.activeVolume&&ee.canEdit?`
              <button class="filter-btn merge-mode-btn ${x.mergeMode?"active":""}" id="merge-mode-btn" title="Combine downloaded chapters into one, e.g. 12.1 + 12.2 + 12.3 into chapter 12">
                ${f("link")} Combine
              </button>`:""}
            </div>
          </div>

          ${x.mergeMode?Wo(e):""}

          ${b>1?va(b):""}
          
          <div class="chapter-list">
            ${C.map(([h,y])=>Go(h,y,a,n,e)).join("")}
          </div>
          
          ${b>1?va(b):""}
        </div>
      ${Qo()}
    </div>
  `}function Ho(){const e=x.manga;if(!e)return"";const t=e.alias||e.title;return`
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
  `}function Vo(){const e=x.manga;return e?`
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
  `:""}function jo(){const e=x.manga;return e?`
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
  `:""}async function as(){var s,a;const e=document.getElementById("anilist-track-btn"),t=x.manga;if(t)try{const n=await w.anilistStatus();if(!(n!=null&&n.configured)||!(n!=null&&n.connected)||((s=x.manga)==null?void 0:s.id)!==t.id){e&&(e.style.display="none");return}const{mapping:r}=await w.anilistGetMapping(t.id);if(((a=x.manga)==null?void 0:a.id)!==t.id)return;e&&(e.style.display="",e.style.borderColor=r?"var(--accent-primary)":"",e.innerHTML=r?`${f("check")} Tracked`:`${f("link")} Track`,e.title=r?`Linked to ${r.anilist_title}`:"Link this manga to AniList"),zo(r,t)}catch(n){console.warn("Failed to load AniList state:",n),e&&(e.style.display="none")}}function zo(e,t){var l,c,d,p;const s=document.getElementById("anilist-tracked-view"),a=document.getElementById("anilist-search-view");if(!s||!a)return;if(!e){s.style.display="none",s.innerHTML="",a.style.display="";return}a.style.display="none",s.style.display="",s.innerHTML=`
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
  `;const n=document.getElementById("anilist-progress-info"),r=document.getElementById("anilist-progress-input"),i=async()=>{try{const u=await w.anilistGetProgress(t.id),m=[`AniList: ${u.anilist!=null?`ch. ${u.anilist}`:"not on your list yet"}`,`read here: ${u.local?`ch. ${u.local}`:"nothing"}`,u.chaptersTotal?`of ${u.chaptersTotal}`:""].filter(Boolean);n.textContent=m.join(" · "),r&&!r.value&&(r.value=u.anilist??u.local??"")}catch(u){n.textContent=`Could not read progress: ${u.message}`}};i(),(l=document.getElementById("anilist-progress-form"))==null||l.addEventListener("submit",async u=>{u.preventDefault();const m=parseInt(r.value,10);if(!Number.isFinite(m)||m<0){g("Enter a chapter number","error");return}const k=u.currentTarget.querySelector("button");k.disabled=!0;try{const v=await w.anilistSetProgress(t.id,m);g(`AniList set to chapter ${v.progress}${v.markedReadUpTo?`; chapters up to ${v.markedReadUpTo} marked read here`:""}`,"success"),await i(),v.markedReadUpTo&&(await se(t.id),W([t.id]))}catch(v){g("Failed to set progress: "+v.message,"error")}finally{k.disabled=!1}}),(c=document.getElementById("anilist-sync-toggle"))==null||c.addEventListener("change",async u=>{try{await w.anilistSetSyncEnabled(t.id,u.target.checked),g(u.target.checked?"AniList sync enabled":"AniList sync disabled","success")}catch(m){u.target.checked=!u.target.checked,g("Failed to update sync: "+m.message,"error")}}),(d=document.getElementById("anilist-relink-btn"))==null||d.addEventListener("click",()=>{s.style.display="none",a.style.display=""}),(p=document.getElementById("anilist-unlink-btn"))==null||p.addEventListener("click",async()=>{if(await re(`Unlink "${e.anilist_title}" from AniList?`))try{await w.anilistUnmap(t.id),g("Unlinked from AniList","success"),as()}catch(u){g("Failed to unlink: "+u.message,"error")}})}function Qo(){var t,s;const e=x.manga;return`
    ${e?Uo(e):""}
    ${ki()}
    ${Ho()}
    ${Vo()}
    ${jo()}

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
  `}function En(e,t){if(t.length===0)return"";const s=Math.min(...t),a=Math.floor(s);return!(e.chapters||[]).some(r=>r.number===a)||t.includes(a)?a:s}function Wo(e){const t=[...x.mergeSelection].sort((a,n)=>a-n),s=En(e,t);return`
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
  `}function Go(e,t,s,a,n){var S,A,R,D,H,G,X,oe;const r=s.has(e),i=a.has(e),l=!Number.isInteger(e),c=((S=n.mergedChapters)==null?void 0:S[e])||null,d=((A=n.downloadedVersions)==null?void 0:A[e])||[],p=new Set(n.deletedChapterUrls||[]),u=t.filter(_=>x.filter==="hidden"?!0:!p.has(_.url)),m=!!x.activeVolume,k=n.chapterSettings||{},v=m?!0:!!((R=k[e])!=null&&R.locked);let b=u;if(m||v){const _=u.filter(Q=>Array.isArray(d)?d.includes(Q.url):d===Q.url);b=_.length>0?_:u}b.sort((_,Q)=>{const Z=Array.isArray(d)?d.includes(_.url):d===_.url;return((Array.isArray(d)?d.includes(Q.url):d===Q.url)?1:0)-(Z?1:0)});const E=((D=n.chapterFolders)==null?void 0:D[e])||[],$=E.filter(_=>!_.url),C=E.reduce((_,Q)=>Math.max(_,Q.imageCount),0),I=_=>_.imageCount<3||C>=6&&_.imageCount<C/2,q=_=>E.find(Q=>Q.url===_)||null,T=E.filter(_=>_.url&&I(_)),F=b.length>1||$.length>0,h=(H=b[0])!=null&&H.url?encodeURIComponent(b[0].url):null,y=["chapter-item",r?"downloaded":"",i?"read":"",l?"extra":""].filter(Boolean).join(" "),L=Array.isArray(d)?d:d?[d]:[],B=L.length,O=q((G=b[0])==null?void 0:G.url)||E.find(_=>_.url)||E[0]||null,N=O?O.imageCount:((X=n.downloadedPageCounts)==null?void 0:X[e])??null,Y=r&&N!==null?`<button class="chapter-pages-pill ${O&&I(O)?"warn":""}" data-action="pages" data-num="${e}" ${O!=null&&O.url?`data-url="${encodeURIComponent(O.url)}"`:""} title="${N} pages - view and edit them">${f("images")} ${N}</button>`:"",z=F?`
    <div class="versions-dropdown hidden" id="versions-${e}">
      ${b.map(_=>{const Q=encodeURIComponent(_.url),Z=L.includes(_.url),ne=_.url.startsWith("local://"),me=_.title&&_.title!==`Chapter ${e}`?_.title:"",ze=me||_.releaseGroup||"Version",ht=[me&&_.releaseGroup?_.releaseGroup:"",Ko(_.uploadedAt)].filter(Boolean).join(" · ");return`
          <div class="version-row ${Z?"downloaded":""}"
               data-version-url="${Q}" data-num="${e}">
            <span class="version-title" style="cursor: pointer; flex: 1;" title="${lt(_.url)}">${tt(ze)}${ne?' <span class="badge badge-local" style="background: var(--color-info, #2196f3); color: white; font-size: 0.65em; padding: 1px 5px; border-radius: 3px; margin-left: 6px; vertical-align: middle;">Local</span>':""}${ht?`<span class="version-meta">${tt(ht)}</span>`:""}${(()=>{const Ye=Z?q(_.url):null;if(!Ye)return"";const mt=I(Ye);return`<span class="version-meta version-pages ${mt?"warn":""}" title="${lt(Ye.folder)}">${Ye.imageCount} pages${mt?" - incomplete?":""}</span>`})()}</span>
            <div class="version-actions">
              ${Z?`<button class="btn-icon small success" data-action="read-version" data-num="${e}" data-url="${Q}">${f("play",{title:"Read"})}</button>
                   ${B>1?`<button class="btn-icon small" data-action="keep-version" data-num="${e}" data-url="${Q}" title="Keep only this version (delete the other ${B-1})">${f("check",{title:"Keep only this version"})}</button>`:""}
                   <button class="btn-icon small danger" data-action="delete-version" data-num="${e}" data-url="${Q}">${f("trash-2",{title:"Delete version"})}</button>`:`<button class="btn-icon small" data-action="download-version" data-num="${e}" data-url="${Q}">${f("download",{title:"Download"})}</button>`}
              ${p.has(_.url)?`<button class="btn-icon small warning" data-action="restore-version" data-num="${e}" data-url="${Q}" title="Restore Version">${f("undo-2",{title:"Restore version"})}</button>`:`<button class="btn-icon small" data-action="hide-version" data-num="${e}" data-url="${Q}" title="Hide Version">${f("eye-off",{title:"Hide version"})}</button>`}
            </div>
          </div>
        `}).join("")}
      ${$.map(_=>`
          <div class="version-row orphan" data-num="${e}">
            <span class="version-title" title="${lt(_.folder)}">Leftover folder on disk<span class="version-meta">${tt(_.folder)} · ${_.imageCount} pages</span></span>
            <div class="version-actions">
              <button class="btn-icon small danger" data-action="delete-folder" data-num="${e}" data-folder="${encodeURIComponent(_.folder)}">${f("trash-2",{title:"Delete this folder from disk"})}</button>
            </div>
          </div>`).join("")}
    </div>
  `:"",ae=(n.excludedChapters||[]).includes(e),U=x.mergeMode&&r&&!ae&&!c;return`
    <div class="chapter-group" data-chapter="${e}">
      <div class="${y}" data-num="${e}" style="${ae?"opacity: 0.7":""}">
        ${x.mergeMode?`<input type="checkbox" class="merge-pick" data-num="${e}" ${x.mergeSelection.has(e)?"checked":""} ${U?"":"disabled"} title="${U?"Combine this chapter":c?"Already a combined chapter":"Only downloaded chapters can be combined"}">`:""}
        <span class="chapter-number">Ch. ${e}</span>
        <span class="chapter-title">
          ${b[0]?b[0].title!==`Chapter ${e}`?b[0].title:"":t[0].title}
          ${ae?'<span class="badge badge-warning" style="margin-left:8px; font-size:0.7em">Excluded</span>':""}
          ${T.length?`<span class="badge badge-warning" style="margin-left:8px; font-size:0.7em" title="A downloaded version of this chapter has only ${T[0].imageCount} pages">${T[0].imageCount} pages</span>`:""}
          ${$.length?`<span class="badge badge-warning" style="margin-left:8px; font-size:0.7em" title="${$.length} folder(s) on disk not linked to any downloaded version - open the versions list to delete">${$.length} leftover folder${$.length>1?"s":""}</span>`:""}
        </span>
        ${c?`<span class="chapter-tag merged" title="Combined from ${c.sources.map(_=>`Ch. ${_}`).join(", ")}">Combined</span>`:l?'<span class="chapter-tag">Extra</span>':""}
        <div class="chapter-actions">
          ${Y}
          ${c&&!ae?`<button class="btn-icon small" data-action="split-chapter" data-num="${e}" title="Split back into ${c.sources.map(_=>`Ch. ${_}`).join(", ")}">${f("scissors",{title:"Split"})}</button>`:""}
          ${ae?`<button class="btn-icon small warning" data-action="restore-chapter" data-num="${e}" title="Restore Chapter">${f("undo-2",{title:"Restore chapter"})}</button>`:m?`<div style="display: flex; align-items: center; gap: 4px;">
            <span style="opacity: 0.5; font-size: 0.8em">Vol</span>
            ${x.manageChapters?`<button class="btn-icon small danger remove-from-vol-btn" data-num="${e}" title="Remove from Volume">×</button>`:""}
          </div>`:`<button class="btn-icon small lock-btn ${v?"locked":""}"
                        data-action="lock" data-num="${e}"
                        title="${v?"Unlock":"Lock"}">
                  ${v?f("lock",{title:"Locked"}):f("lock-open",{title:"Unlocked"})}
                </button>`}
          ${!ae&&h?p.has((oe=b[0])==null?void 0:oe.url)?`<button class="btn-icon small warning" data-action="unhide-chapter" data-num="${e}" data-url="${h}" title="Unhide Chapter">${f("undo-2",{title:"Unhide chapter"})}</button>`:`<button class="btn-icon small" data-action="hide-chapter" data-num="${e}" data-url="${h}" title="Hide Chapter">${f("eye-off",{title:"Hide chapter"})}</button>`:""}
          <button class="btn-icon small ${i?"success":"muted"}"
                  data-action="read" data-num="${e}"
                  title="${i?"Mark unread":"Mark read"}">
            ${i?f("eye",{title:"Read"}):f("circle",{title:"Unread"})}
          </button>
          ${r?`<button class="btn-icon small danger" data-action="delete-chapter" data-num="${e}" data-url="${h}" title="Delete Files">${f("trash-2",{title:"Delete files"})}</button>
         <button class="btn-icon small ${x.offlineChapters.has(e)?"success":""}" data-action="offline-save" data-num="${e}" title="${x.offlineChapters.has(e)?"Remove offline copy":"Save for offline reading"}">
           ${x.offlineChapters.has(e)?f("wifi-off",{title:"Available offline"}):f("hard-drive",{title:"Save offline"})}
         </button>`:`<button class="btn-icon small ${r?"success":""}"
              data-action="download" data-num="${e}"
              title="${r?"Downloaded":"Download"}">
          ${r?f("check",{title:"Downloaded"}):f("download",{title:"Download"})}
        </button>`}
          ${F?`
            <button class="btn-icon small versions-btn" data-action="versions" data-num="${e}" title="${u.length} versions, ${B} downloaded">
              ${B>1?`${B}/`:""}${u.length} ${f("chevron-down")}
            </button>
          `:""}
        </div>
      </div>
      ${z}
    </div>
  `}function Ko(e){if(!e)return"";const t=new Date(e);return isNaN(t.getTime())?String(e).slice(0,10):t.toISOString().slice(0,10)}function tt(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function lt(e){return tt(e).replace(/"/g,"&quot;")}function va(e){return`
    <div class="chapter-pagination">
      <button class="btn btn-icon" data-page="first" ${x.currentPage===0?"disabled":""}>«</button>
      <button class="btn btn-icon" data-page="prev" ${x.currentPage===0?"disabled":""}>‹</button>
      <span class="pagination-info">Page ${x.currentPage+1} of ${e}</span>
      <button class="btn btn-icon" data-page="next" ${x.currentPage>=e-1?"disabled":""}>›</button>
      <button class="btn btn-icon" data-page="last" ${x.currentPage>=e-1?"disabled":""}>»</button>
    </div>
  `}function Jo(e,t){return t.length===0?`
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
  `}function Yo(e,t){var i;const s=e.volumes||[];if(s.length===0)return"";const a=s.map(l=>{const c=l.chapters||[],d=c.filter(u=>t.has(u)).length,p=l.kind==="release";return`
      <div class="volume-card${p?" volume-release":""}" data-volume-id="${l.id}" title="${p?lt(`Volume release · ${l.pageCount} pages${l.releaseName?` · ${l.releaseName}`:""}`):`${c.length} chapters`}">
        <div class="volume-cover">
          ${l.cover?`<img src="${l.cover}" alt="${lt(l.name)}">`:be("book")}
          <div class="volume-badges">
            ${p?`<span class="badge badge-release">${l.pageCount} pages</span>${c.length?`<span class="badge badge-chapters">${c.length} ch</span>`:""}`:`<span class="badge badge-chapters">${c.length} ch</span>${d>0?`<span class="badge badge-downloaded">${d}</span>`:""}`}
          </div>
          ${p?`<button class="volume-read-btn" data-read-volume="${l.id}" title="Read this volume">${f("play",{title:"Read"})}</button>`:""}
        </div>
        <div class="volume-info">
          <div class="volume-name">${tt(l.name)}</div>
          <div class="volume-kind">${p?`${l.source==="torrent"?"Torrent":"Archive"} release`:"Chapter collection"}</div>
        </div>
      </div>
    `}).join(""),n=x.volumesCollapsed,r=s.reduce((l,c)=>l+(c.chapters||[]).filter(d=>t.has(d)).length,0);return`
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
  `}function Xo(){var n,r,i,l,c,d,p,u,m,k,v,b,E,$,C,I,q,T,F,h,y,L,B,O,N,Y,z,ae,U;const e=document.getElementById("app"),t=x.manga;if(!t)return;(n=document.getElementById("back-btn"))==null||n.addEventListener("click",()=>V.go("/")),(r=document.getElementById("back-library-btn"))==null||r.addEventListener("click",()=>V.go("/")),e.querySelectorAll(".artist-link").forEach(S=>{S.addEventListener("click",async A=>{A.preventDefault();const R=S.dataset.artist;if(!R)return;localStorage.setItem("library_search",R),localStorage.removeItem("library_artist_filter");let D=null;try{const H=t.website;if(H&&H!=="Local"){const X=(window._scrapersList||(window._scrapersList=(await w.get("/scrapers/list")).scrapers)||[]).find(oe=>oe.name===H);X&&X.supportsBrowse&&(D=H)}}catch{}D?(localStorage.setItem("library_search_author",R),localStorage.setItem("library_search_author_source",D)):(localStorage.removeItem("library_search_author"),localStorage.removeItem("library_search_author_source")),V.go("/")})}),(i=document.getElementById("continue-btn"))==null||i.addEventListener("click",()=>{un(t.id)}),(l=document.getElementById("download-all-btn"))==null||l.addEventListener("click",()=>{const S=document.getElementById("download-all-modal");S&&S.classList.add("open")}),(c=document.getElementById("confirm-download-all-btn"))==null||c.addEventListener("click",async()=>{var S;try{g("Queueing downloads...","info");const A=document.getElementsByName("download-version-mode");let R="single";for(const H of A)H.checked&&(R=H.value);(S=document.getElementById("download-all-modal"))==null||S.classList.remove("open");const D=await w.post(`/bookmarks/${t.id}/download`,{all:!0,versionMode:R});D.chaptersCount>0?g(`Download queued: ${D.chaptersCount} versions`,"success"):g("Already have these chapters downloaded","info")}catch(A){g("Failed to download: "+A.message,"error")}}),(d=document.getElementById("check-updates-btn"))==null||d.addEventListener("click",async()=>{try{g("Checking for updates...","info"),await w.post(`/bookmarks/${t.id}/quick-check`),g("Check complete!","success")}catch(S){g("Check failed: "+S.message,"error")}}),(p=document.getElementById("schedule-btn"))==null||p.addEventListener("click",()=>{const S=document.getElementById("schedule-modal");S&&S.classList.add("open")}),(u=document.getElementById("schedule-type"))==null||u.addEventListener("change",S=>{const A=document.getElementById("schedule-day-group");A&&(A.style.display=S.target.value==="weekly"?"":"none")}),(m=document.getElementById("save-schedule-btn"))==null||m.addEventListener("click",async()=>{var S;try{const A=document.getElementById("schedule-type").value,R=document.getElementById("schedule-day").value,D=document.getElementById("schedule-time").value,H=document.getElementById("auto-download-toggle").checked;await w.updateAutoCheckSchedule(t.id,{enabled:!0,schedule:A,day:R,time:D,autoDownload:H}),x.manga.checkSchedule=A,x.manga.checkDay=R,x.manga.checkTime=D,x.manga.autoDownload=H,(S=document.getElementById("schedule-modal"))==null||S.classList.remove("open"),W([t.id]),g("Schedule updated","success")}catch(A){g("Failed to save schedule: "+A.message,"error")}}),(k=document.getElementById("disable-schedule-btn"))==null||k.addEventListener("click",async()=>{var S;try{await w.toggleAutoCheck(t.id,!1),x.manga.autoCheck=!1,x.manga.checkSchedule=null,x.manga.checkDay=null,x.manga.checkTime=null,x.manga.nextCheck=null,(S=document.getElementById("schedule-modal"))==null||S.classList.remove("open"),W([t.id]),g("Auto-check disabled","success")}catch(A){g("Failed to disable: "+A.message,"error")}}),(v=document.getElementById("refresh-btn"))==null||v.addEventListener("click",async()=>{const S=document.getElementById("refresh-btn");try{S.disabled=!0,S.innerHTML=`${f("loader",{spin:!0})} Checking...`,g("Checking for updates...","info"),await w.post(`/bookmarks/${t.id}/check`),await se(t.id),W([t.id]),g("Check complete!","success")}catch(A){g("Check failed: "+A.message,"error"),S&&(S.disabled=!1,S.innerHTML=`${f("refresh-cw")} Refresh`)}}),(b=document.getElementById("scan-folder-btn"))==null||b.addEventListener("click",async()=>{var A,R;const S=document.getElementById("scan-folder-btn");try{S.disabled=!0,S.innerHTML=`${f("loader",{spin:!0})} Scanning...`,g("Scanning folder...","info");const D=await w.scanBookmark(t.id);await se(t.id),W([t.id]);const H=((A=D.addedChapters)==null?void 0:A.length)||0,G=((R=D.removedChapters)==null?void 0:R.length)||0;H>0||G>0?g(`Scan complete: ${H} added, ${G} removed`,"success"):g("Scan complete: No changes","info")}catch(D){g("Scan failed: "+D.message,"error")}finally{S&&(S.disabled=!1,S.innerHTML=`${f("folder")} Scan Folder`)}}),document.querySelectorAll("[data-cbz-path]").forEach(S=>{S.addEventListener("click",async()=>{const A=decodeURIComponent(S.dataset.cbzPath),R=parseInt(S.dataset.cbzChapter)||1,D=S.dataset.cbzExtracted==="true",H=await ja("Chapter number for the extracted pages",{value:String(R),type:"number"});if(!H)return;const G=parseFloat(H);if(isNaN(G)){g("Invalid chapter number","error");return}try{S.disabled=!0,S.textContent="Extracting...",g("Extracting CBZ...","info"),await w.extractCbz(t.id,A,G,{forceReExtract:D}),g("CBZ extracted successfully!","success"),await se(t.id),W([t.id])}catch(X){g("Extract failed: "+X.message,"error")}finally{S.disabled=!1,S.textContent=D?"Re-Extract":"Extract"}})}),(E=document.getElementById("edit-btn"))==null||E.addEventListener("click",async()=>{const S=document.getElementById("edit-manga-modal");if(S){document.getElementById("edit-alias-input").value=t.alias||"",window._selectedCoverPath=null;try{const[A,R]=await Promise.all([w.getAllArtists(),w.getAllCategories()]),D=document.getElementById("artist-list"),H=document.getElementById("category-list");window._allArtists=A,window._allCategories=R,D&&(D.innerHTML=A.map(oe=>`<option value="${oe}">`).join("")),H&&(H.innerHTML=R.map(oe=>`<option value="${oe}">`).join(""));const G=document.getElementById("edit-artist-input"),X=document.getElementById("edit-categories-input");G==null||G.addEventListener("input",()=>{const oe=G.value.toLowerCase(),_=G.value.lastIndexOf(","),Q=G.value.substring(_+1).trim().toLowerCase();if(Q.length>0&&window._allArtists){const Z=window._allArtists.filter(ne=>ne.toLowerCase().includes(Q));if(D&&Z.length>0){const ne=_>=0?G.value.substring(0,_+1)+" ":"";D.innerHTML=Z.map(me=>`<option value="${ne}${me}">`).join("")}}}),X==null||X.addEventListener("input",()=>{const oe=X.value.lastIndexOf(","),_=X.value.substring(oe+1).trim().toLowerCase();if(_.length>0&&window._allCategories){const Q=window._allCategories.filter(Z=>Z.toLowerCase().includes(_));if(H&&Q.length>0){const Z=oe>=0?X.value.substring(0,oe+1)+" ":"";H.innerHTML=Q.map(ne=>`<option value="${Z}${ne}">`).join("")}}})}catch(A){console.error("Failed to load artists/categories:",A)}S.classList.add("open")}}),($=document.getElementById("save-manga-btn"))==null||$.addEventListener("click",async()=>{var S;try{const A=document.getElementById("edit-alias-input").value.trim(),R=document.getElementById("edit-artist-input").value.trim(),D=document.getElementById("edit-categories-input").value.trim(),H=R?R.split(",").map(X=>X.trim()).filter(X=>X):[],G=D?D.split(",").map(X=>X.trim()).filter(X=>X):[];await w.updateBookmark(t.id,{alias:A||null}),await w.setBookmarkArtists(t.id,H),await w.setBookmarkCategories(t.id,G),window._selectedCoverPath&&await w.setBookmarkCoverFromImage(t.id,window._selectedCoverPath),x.manga.alias=A||null,x.manga.artists=H,x.manga.categories=G,(S=document.getElementById("edit-manga-modal"))==null||S.classList.remove("open"),W([t.id]),g("Manga updated","success")}catch(A){g("Failed to update: "+A.message,"error")}}),(C=document.getElementById("change-cover-btn"))==null||C.addEventListener("click",async()=>{try{g("Loading images...","info");const S=await w.getFolderImages(t.id);if(S.length===0){g("No images found in manga folder","warning");return}const A=document.createElement("div");A.id="cover-select-modal",A.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:10000;display:flex;align-items:center;justify-content:center;",A.innerHTML=`
        <div style="background:var(--bg-primary);border-radius:8px;padding:24px;max-width:600px;width:90%;max-height:80vh;overflow-y:auto;">
          <h3 style="margin:0 0 16px 0;">Select Cover Image</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:8px;">
            ${S.slice(0,50).map(R=>`
              <div class="cover-option" data-path="${R.path}" style="cursor:pointer;border:2px solid transparent;border-radius:4px;overflow:hidden;">
                <img src="/api/proxy-image?path=${encodeURIComponent(R.path)}" style="width:100%;aspect-ratio:2/3;object-fit:cover;">
              </div>
            `).join("")}
          </div>
          ${S.length>50?`<p style="margin:8px 0 0 0;color:var(--text-secondary);">Showing first 50 of ${S.length} images</p>`:""}
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button class="btn btn-secondary" id="close-cover-modal">Cancel</button>
          </div>
        </div>
      `,document.body.appendChild(A),document.getElementById("close-cover-modal").addEventListener("click",()=>A.remove()),A.addEventListener("click",R=>{R.target===A&&A.remove()}),A.querySelectorAll(".cover-option").forEach(R=>{R.addEventListener("click",()=>{window._selectedCoverPath=R.dataset.path;const D=document.getElementById("cover-preview");D&&(D.innerHTML=`<img src="/api/proxy-image?path=${encodeURIComponent(window._selectedCoverPath)}" style="width:100%;height:100%;object-fit:cover;">`),A.remove(),g("Cover selected","success")})})}catch(S){g("Failed to load images: "+S.message,"error")}}),(I=document.getElementById("delete-manga-btn"))==null||I.addEventListener("click",()=>{const S=document.getElementById("delete-manga-modal");S&&S.classList.add("open")}),(q=document.getElementById("confirm-delete-manga-btn"))==null||q.addEventListener("click",async()=>{var A,R;const S=((A=document.getElementById("delete-files-toggle"))==null?void 0:A.checked)||!1;try{await w.deleteBookmark(t.id,S),(R=document.getElementById("delete-manga-modal"))==null||R.classList.remove("open"),g("Manga deleted","success"),V.go("/")}catch(D){g("Failed to delete: "+D.message,"error")}}),(T=document.getElementById("quick-check-btn"))==null||T.addEventListener("click",async()=>{const S=document.getElementById("quick-check-btn");try{S.disabled=!0,S.innerHTML=`${f("loader",{spin:!0})} Checking...`,g("Quick checking for updates...","info");const A=await w.post(`/bookmarks/${t.id}/quick-check`);await se(t.id),W([t.id]),A.newChaptersCount>0?g(`Found ${A.newChaptersCount} new chapter(s)!`,"success"):g("No new chapters found","info")}catch(A){g("Quick check failed: "+A.message,"error")}finally{S&&(S.disabled=!1,S.innerHTML=`${f("zap")} Quick Check`)}}),(F=document.getElementById("source-label"))==null||F.addEventListener("click",async()=>{const S=document.getElementById("migrate-source-modal");if(S){S.classList.add("open");const A=document.getElementById("migrate-search-scraper");if(A&&A.options.length<=1)try{const R=await w.get("/scrapers/list");if(R.success){const D=R.scrapers.filter(H=>H.supportsSearch);A.innerHTML='<option value="all">All Sources</option>'+D.map(H=>`<option value="${H.name}">${H.name}</option>`).join(""),A.value="all"}}catch(R){console.warn("Failed to load scrapers:",R)}}});const s=async()=>{var G,X,oe;const S=(X=(G=document.getElementById("migrate-search-input"))==null?void 0:G.value)==null?void 0:X.trim(),A=(oe=document.getElementById("migrate-search-scraper"))==null?void 0:oe.value;if(!S)return;const R=document.getElementById("migrate-search-loading"),D=document.getElementById("migrate-search-results"),H=document.getElementById("migrate-results-grid");R.style.display="block",D.style.display="none";try{const Q=(await w.get(`/scrapers/search?q=${encodeURIComponent(S)}&scraper=${encodeURIComponent(A)}`)).results||[];Q.length===0?H.innerHTML='<p class="text-muted" style="text-align: center; padding: 20px;">No results found</p>':(H.innerHTML=Q.map(Z=>{var me;const ne=(me=Z.cover)!=null&&me.startsWith("/covers/")?Z.cover:Z.cover?`/api/scrapers/proxy-cover?url=${encodeURIComponent(Z.cover)}`:"";return`
            <div class="manga-card migrate-result-card" data-url="${Z.url}" style="cursor: pointer; font-size: 0.85em;">
              <div class="manga-card-cover" style="height: 150px;">
                ${ne?Be(ne,"Cover",{kind:"series",self:!0}):be("series")}
                ${Z.chapterCount?`<div class="manga-card-badges"><span class="badge badge-chapters">${Z.chapterCount} ch</span></div>`:""}
              </div>
              <div class="manga-card-title" title="${Z.title}" style="font-size: 0.8rem; padding: 4px;">${Z.title}</div>
            </div>
          `}).join(""),H.querySelectorAll(".migrate-result-card").forEach(Z=>{Z.addEventListener("click",()=>{var me;const ne=Z.dataset.url;document.getElementById("migrate-url-input").value=ne,H.querySelectorAll(".migrate-result-card").forEach(ze=>ze.style.outline=""),Z.style.outline="2px solid var(--color-primary)",g(`Selected: ${(me=Z.querySelector(".manga-card-title"))==null?void 0:me.textContent}`,"info")})})),R.style.display="none",D.style.display="block"}catch(_){R.style.display="none",g("Search failed: "+_.message,"error")}};(h=document.getElementById("migrate-search-btn"))==null||h.addEventListener("click",s),(y=document.getElementById("migrate-search-input"))==null||y.addEventListener("keydown",S=>{S.key==="Enter"&&s()}),(L=document.getElementById("confirm-migrate-btn"))==null||L.addEventListener("click",async()=>{var R,D,H;const S=(D=(R=document.getElementById("migrate-url-input"))==null?void 0:R.value)==null?void 0:D.trim();if(!S){g("Please enter a URL","warning");return}const A=document.getElementById("confirm-migrate-btn");try{A.disabled=!0,A.textContent="Migrating...",g("Migrating source...","info");const G=await w.migrateSource(t.id,S);g(`Migrated! ${G.migratedChapters} chapters preserved as local`,"success"),g("Running full check on new source...","info"),await w.post(`/bookmarks/${t.id}/check`),(H=document.getElementById("migrate-source-modal"))==null||H.classList.remove("open"),await se(t.id),W([t.id]),g("Source migration complete!","success")}catch(G){g("Migration failed: "+G.message,"error")}finally{A&&(A.disabled=!1,A.textContent="Migrate Source")}}),(B=document.getElementById("anilist-track-btn"))==null||B.addEventListener("click",()=>{var S;(S=document.getElementById("anilist-modal"))==null||S.classList.add("open"),as()});const a=async()=>{var H,G;const S=(G=(H=document.getElementById("anilist-search-input"))==null?void 0:H.value)==null?void 0:G.trim();if(!S)return;const A=document.getElementById("anilist-search-loading"),R=document.getElementById("anilist-search-results"),D=document.getElementById("anilist-results-list");A.style.display="block",R.style.display="none";try{const oe=(await w.anilistSearch(S)).results||[];oe.length===0?D.innerHTML='<p class="text-muted" style="text-align: center; padding: 20px;">No results found</p>':(D.innerHTML=oe.map(_=>{var ne,me,ze,ht,Ye,mt,na;const Q=((ne=_.title)==null?void 0:ne.romaji)||((me=_.title)==null?void 0:me.english)||((ze=_.title)==null?void 0:ze.native)||"Unknown",Z=(ht=_.title)!=null&&ht.english&&_.title.english!==Q?_.title.english:(Ye=_.title)!=null&&Ye.native&&_.title.native!==Q?_.title.native:"";return`
            <div style="display: flex; gap: 10px; align-items: center; padding: 8px; border: 1px solid var(--border-color); border-radius: 6px; margin-bottom: 8px;">
              ${(mt=_.coverImage)!=null&&mt.medium?`<img src="${_.coverImage.medium}" alt="" style="width: 48px; height: 68px; object-fit: cover; border-radius: 4px; flex-shrink: 0;">`:""}
              <div style="flex: 1; min-width: 0;">
                <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${Q}"><strong>${Q}</strong></div>
                <div class="text-muted" style="font-size: 0.8em;">
                  ${[Z,_.format,(na=_.startDate)==null?void 0:na.year,`${_.chapters??"?"} ch`].filter(Boolean).join(" • ")}
                </div>
              </div>
              <button class="btn btn-small btn-primary anilist-link-result-btn" data-id="${_.id}" data-title="${Q.replace(/"/g,"&quot;")}">Link</button>
            </div>
          `}).join(""),D.querySelectorAll(".anilist-link-result-btn").forEach(_=>{_.addEventListener("click",async()=>{var Q,Z;try{_.disabled=!0,_.textContent="Linking...";const ne=await w.anilistMap(t.id,Number(_.dataset.id)),me=((Q=ne.mapping)==null?void 0:Q.anilist_title)||_.dataset.title,ze=(Z=ne.pull)!=null&&Z.markedUpTo?` — pulled progress up to ch. ${ne.pull.markedUpTo}`:"";g(`Linked to AniList: ${me}${ze}`,"success"),as()}catch(ne){_.disabled=!1,_.textContent="Link",g("Failed to link: "+ne.message,"error")}})})),A.style.display="none",R.style.display="block"}catch(X){A.style.display="none",g("AniList search failed: "+X.message,"error")}};(O=document.getElementById("anilist-search-btn"))==null||O.addEventListener("click",a),(N=document.getElementById("anilist-search-input"))==null||N.addEventListener("keydown",S=>{S.key==="Enter"&&a()}),e.querySelectorAll(".filter-btn[data-filter]").forEach(S=>{S.addEventListener("click",()=>{x.filter=S.dataset.filter,x.currentPage=0,W([t.id])})}),fi(e,t),e.querySelectorAll("[data-page]").forEach(S=>{S.addEventListener("click",()=>{const A=S.dataset.page,R=Math.ceil(x.manga.chapters.length/xt);switch(A){case"first":x.currentPage=0;break;case"prev":x.currentPage=Math.max(0,x.currentPage-1);break;case"next":x.currentPage=Math.min(R-1,x.currentPage+1);break;case"last":x.currentPage=R-1;break}W([t.id])})}),e.querySelectorAll(".chapter-item").forEach(S=>{S.addEventListener("click",A=>{var H;if(A.target.closest(".chapter-actions"))return;const R=parseFloat(S.dataset.num);if((t.downloadedChapters||[]).includes(R)){const G=((H=t.downloadedVersions)==null?void 0:H[R])||[],X=Array.isArray(G)?G[0]:G;X?V.go(`/read/${t.id}/${R}?version=${encodeURIComponent(X)}`):V.go(`/read/${t.id}/${R}`)}else g("Chapter not downloaded","info")})}),e.querySelectorAll("[data-action]").forEach(S=>{S.addEventListener("click",async A=>{var G;A.stopPropagation();const R=S.dataset.action,D=parseFloat(S.dataset.num),H=S.dataset.url?decodeURIComponent(S.dataset.url):null;switch(R){case"lock":await Zo(D);break;case"read":await ai(D);break;case"download":await ni(D);break;case"versions":ri(D);break;case"pages":{const X=t.chapters.filter(_=>_.number===D),oe=_=>{const Q=X.find(ne=>ne.url===_);return Q&&((Q.title&&Q.title!==`Chapter ${D}`?Q.title:"")||Q.releaseGroup)||null};_o({mangaId:t.id,num:D,title:oe(H)||"",versions:(((G=t.chapterFolders)==null?void 0:G[D])||[]).map(_=>({..._,label:oe(_.url)})),versionUrl:H,onChanged:async()=>{await se(t.id),W([t.id])}});break}case"read-version":V.go(`/read/${t.id}/${D}?version=${encodeURIComponent(H)}`);break;case"download-version":await li(D,H);break;case"delete-version":await ci(D,H);break;case"keep-version":await ii(D,H);break;case"delete-folder":await oi(D,decodeURIComponent(S.dataset.folder||""));break;case"hide-version":await di(D,H);break;case"restore-version":await ui(D,H);break;case"restore-chapter":await pi(D);break;case"delete-chapter":await hi(D,H);break;case"hide-chapter":await mi(D,H);break;case"unhide-chapter":await gi(D,H);break;case"split-chapter":await yi(D);break}})}),e.querySelectorAll('[data-action="read"], [data-action="hide-chapter"], [data-action="delete-chapter"]').forEach(S=>{ti(S,()=>si(S.dataset.action,parseFloat(S.dataset.num)))}),e.querySelectorAll(".version-row .version-title").forEach(S=>{S.addEventListener("click",A=>{A.stopPropagation();const R=S.closest(".version-row"),D=parseFloat(R.dataset.num),H=R.dataset.versionUrl?decodeURIComponent(R.dataset.versionUrl):null;R.classList.contains("downloaded")&&H?V.go(`/read/${t.id}/${D}?version=${encodeURIComponent(H)}`):g("Version not downloaded yet","info")})}),e.querySelectorAll(".volume-card").forEach(S=>{S.addEventListener("click",()=>{const A=S.dataset.volumeId;V.go(`/manga/${t.id}/volume/${A}`)})}),e.querySelectorAll("[data-read-volume]").forEach(S=>{S.addEventListener("click",A=>{A.stopPropagation(),V.go(`/read/${t.id}/volume/${S.dataset.readVolume}`)})}),(Y=e.querySelector("#read-volume-btn"))==null||Y.addEventListener("click",S=>{V.go(`/read/${t.id}/volume/${S.currentTarget.dataset.volId}`)}),(z=e.querySelector("#import-folder-btn"))==null||z.addEventListener("click",()=>{Ro({bookmarkId:t.id,bookmarkTitle:t.alias||t.title,onImported:async()=>{await se(t.id),W([t.id])}})}),(ae=e.querySelector("#find-volumes-btn"))==null||ae.addEventListener("click",()=>{mn({query:t.alias||t.title,bookmarkId:t.id,bookmarkTitle:t.alias||t.title})}),(U=e.querySelector("#manage-volumes-btn"))==null||U.addEventListener("click",()=>{No(t,{onChanged:async()=>{await se(t.id),W([t.id])}})}),$i(e),je(),K.subscribeToManga(t.id)}async function Zo(e){var n;const t=x.manga,s=((n=t.chapterSettings)==null?void 0:n[e])||{},a=!s.locked;try{a?await w.lockChapter(t.id,e):await w.unlockChapter(t.id,e),t.chapterSettings||(t.chapterSettings={}),t.chapterSettings[e]={...s,locked:a},g(a?"Chapter locked":"Chapter unlocked","success"),W([t.id])}catch(r){g("Failed: "+r.message,"error")}}const ei=550;function ti(e,t){let s=null,a=!1;const n=()=>{clearTimeout(s),s=null,e.classList.remove("pressing")};e.addEventListener("pointerdown",r=>{r.button!==void 0&&r.button!==0||(a=!1,n(),e.classList.add("pressing"),s=setTimeout(()=>{a=!0,e.classList.remove("pressing"),t()},ei))}),e.addEventListener("pointerup",n),e.addEventListener("pointerleave",n),e.addEventListener("pointercancel",n),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("click",r=>{a&&(a=!1,r.preventDefault(),r.stopImmediatePropagation())},!0)}async function si(e,t){const s=x.manga;if(!s||!Number.isFinite(t))return;const a=`chapter ${t}`,n=(r,i)=>`${r} ${i}${r===1?"":"s"}`;try{if(e==="read"){if(!await re(`Mark every chapter up to ${a} as read?`))return;await w.markChaptersReadUpTo(s.id,t),g(`Marked read up to ${a}`,"success")}else if(e==="hide-chapter"){if(!await re(`Hide every chapter up to ${a}? Their downloaded files are removed too. Locked chapters and chapters in a volume stay.`,{danger:!0}))return;const r=await w.bulkHideChapters(s.id,t);g(`Hid ${n(r.hidden,"chapter version")}${r.skipped?`, ${r.skipped} protected`:""}`,"success")}else if(e==="delete-chapter"){const r=await re(`Delete the downloaded files of every chapter up to ${a}? Locked chapters stay.`,{danger:!0,option:`Also hide those chapters, up to ${a}`});if(!r.ok)return;const i=r.option,l=await w.bulkDeleteChapters(s.id,t,i);g(`Deleted ${n(l.deleted,"chapter")}${i?`, hid ${l.hidden}`:""}${l.skipped?`, ${l.skipped} skipped`:""}`,"success")}else return;await se(s.id),W([s.id])}catch(r){g("Failed: "+r.message,"error")}}async function ai(e){const t=x.manga,s=new Set(t.readChapters||[]),a=s.has(e);try{await w.post(`/bookmarks/${t.id}/chapters/${e}/read`,{isRead:!a}),a?s.delete(e):s.add(e),t.readChapters=[...s],g(a?"Marked unread":"Marked read","success"),W([t.id])}catch(n){g("Failed: "+n.message,"error")}}async function ni(e){const t=x.manga,s=new Set(t.deletedChapterUrls||[]),a=(t.chapters||[]).find(n=>n.number===e&&!s.has(n.url));try{g(`Downloading chapter ${e}...`,"info");let n;a?n=await w.post(`/bookmarks/${t.id}/download-version`,{chapterNumber:e,url:a.url}):n=await w.post(`/bookmarks/${t.id}/download`,{chapters:[e]}),g("Download queued!","success"),Sn(n==null?void 0:n.taskId,`Chapter ${e}`)}catch(n){g("Failed: "+n.message,"error")}}function ri(e){document.querySelectorAll(".versions-dropdown").forEach(s=>{s.id!==`versions-${e}`&&s.classList.add("hidden")});const t=document.getElementById(`versions-${e}`);t&&t.classList.toggle("hidden")}async function oi(e,t){const s=x.manga;if(t&&await re(`Delete the folder "${t}" from disk?`,{danger:!0}))try{await w.deleteChapterFolder(s.id,e,t),g("Folder deleted","success"),await se(s.id),W([s.id])}catch(a){g("Failed: "+a.message,"error")}}function Sn(e,t){var r;if(!e)return;const s=(r=x.manga)==null?void 0:r.id,a=Date.now(),n=async()=>{var p,u;if(Date.now()-a>30*60*1e3)return;let i;try{i=await w.getDownloadProgress(e)}catch{return}if(!i)return;if(!["complete","error","cancelled"].includes(i.status)){setTimeout(n,3e3);return}const c=i.errors||[],d=(i.completedChapters||[]).length>0&&i.status!=="error";i.status==="cancelled"?g(`${t}: download cancelled`,"info"):d?c.length?g(`${t} downloaded with problems: ${c[0].error}`,"warning"):g(`${t} downloaded${i.pages?` (${i.pages} pages)`:""}`,"success"):g(`${t} failed: ${((p=c[0])==null?void 0:p.error)||"unknown error"}`,"error"),((u=x.manga)==null?void 0:u.id)===s&&window.location.hash.startsWith(`#/manga/${s}`)&&(await se(s),W([s]))};setTimeout(n,3e3)}async function ii(e,t){var l;const s=x.manga,a=((l=s.downloadedVersions)==null?void 0:l[e])||[],r=(Array.isArray(a)?a:[a]).filter(c=>c&&c!==t);if(r.length===0){g("This is the only downloaded version","info");return}if(!await re(`Delete the other ${r.length} downloaded version${r.length>1?"s":""} of chapter ${e}?`,{danger:!0}))return;let i=0;for(const c of r)try{await w.request(`/bookmarks/${s.id}/chapters`,{method:"DELETE",body:JSON.stringify({chapterNumber:e,url:c})})}catch(d){i++,g("Failed to delete a version: "+d.message,"error")}i===0&&g("Other versions deleted","success"),await se(s.id),W([s.id])}async function li(e,t){const s=x.manga;try{g("Downloading version...","info");const a=await w.post(`/bookmarks/${s.id}/download-version`,{chapterNumber:e,url:t});g("Download queued!","success"),Sn(a==null?void 0:a.taskId,`Chapter ${e}`)}catch(a){g("Failed: "+a.message,"error")}}async function ci(e,t){const s=x.manga;try{await w.request(`/bookmarks/${s.id}/chapters`,{method:"DELETE",body:JSON.stringify({chapterNumber:e,url:t})}),g("Version deleted","success"),await se(s.id),W([s.id])}catch(a){g("Failed: "+a.message,"error")}}async function di(e,t){const s=x.manga;try{await w.hideVersion(s.id,e,t),g("Version hidden","success"),await se(s.id),W([s.id])}catch(a){g("Failed: "+a.message,"error")}}async function ui(e,t){const s=x.manga;try{await w.unhideVersion(s.id,e,t),g("Version restored","success"),await se(s.id),W([s.id])}catch(a){g("Failed to restore version: "+a.message,"error")}}async function pi(e){const t=x.manga;try{await w.unexcludeChapter(t.id,e),g("Chapter restored","success"),await se(t.id),W([t.id])}catch(s){g("Failed to restore chapter: "+s.message,"error")}}async function hi(e,t){const s=x.manga;if(await re("Delete this chapter's files from disk?",{danger:!0}))try{await w.request(`/bookmarks/${s.id}/chapters`,{method:"DELETE",body:JSON.stringify({chapterNumber:e,url:t})}),g("Chapter files deleted","success"),await se(s.id),W([s.id])}catch(a){g("Failed to delete: "+a.message,"error")}}async function mi(e,t){const s=x.manga;if(await re("Hide this chapter? It will be moved to the Hidden filter."))try{await w.hideVersion(s.id,e,t),g("Chapter hidden","success"),await se(s.id),W([s.id])}catch(a){g("Failed to hide chapter: "+a.message,"error")}}async function gi(e,t){const s=x.manga;try{await w.unhideVersion(s.id,e,t),g("Chapter unhidden","success"),await se(s.id),W([s.id])}catch(a){g("Failed to unhide chapter: "+a.message,"error")}}function fi(e,t){var r,i;const s=e.querySelector("#merge-mode-btn");if(s&&s.addEventListener("click",()=>{x.mergeMode=!x.mergeMode,x.mergeSelection=new Set,x.mergeTargetTouched=!1,x.mergeTitleTouched=!1,W([t.id])}),!x.mergeMode)return;e.querySelectorAll(".merge-pick").forEach(l=>{l.addEventListener("click",c=>c.stopPropagation()),l.addEventListener("change",c=>{c.stopPropagation();const d=parseFloat(l.dataset.num);l.checked?x.mergeSelection.add(d):x.mergeSelection.delete(d),vi(t)})});const a=e.querySelector("#merge-target"),n=e.querySelector("#merge-title");a==null||a.addEventListener("input",()=>{x.mergeTargetTouched=!0,!x.mergeTitleTouched&&n&&(n.value=a.value!==""?`Chapter ${a.value}`:"")}),n==null||n.addEventListener("input",()=>{x.mergeTitleTouched=!0}),(r=e.querySelector("#merge-cancel"))==null||r.addEventListener("click",()=>{x.mergeMode=!1,x.mergeSelection=new Set,W([t.id])}),(i=e.querySelector("#merge-submit"))==null||i.addEventListener("click",async()=>{var m;const l=[...x.mergeSelection].sort((k,v)=>k-v),c=parseFloat(a==null?void 0:a.value);if(l.length===0)return g("Tick the chapters to combine first","info");if(!Number.isFinite(c))return g("Give the combined chapter a number","error");const d=(n==null?void 0:n.value.trim())||`Chapter ${c}`,p=!!((m=e.querySelector("#merge-delete-sources"))!=null&&m.checked);if(p&&!await re(`Remove the original folders of ${l.map(k=>`Ch. ${k}`).join(", ")} after combining? Splitting later will need them downloaded again.`,{danger:!0}))return;const u=e.querySelector("#merge-submit");u.disabled=!0,u.textContent="Combining…";try{const k=await w.mergeChapters(t.id,{sources:l,target:c,title:d,deleteSources:p});g(`Chapter ${k.target}: ${k.pageCount} pages from ${l.length} chapter${l.length===1?"":"s"}`,"success"),x.mergeMode=!1,x.mergeSelection=new Set,await se(t.id),W([t.id])}catch(k){g("Combine failed: "+k.message,"error"),u.disabled=!1,u.textContent="Combine"}})}function vi(e){const t=[...x.mergeSelection].sort((l,c)=>l-c),s=document.getElementById("merge-picked");s&&(s.textContent=t.length?`Picked in page order: ${t.map(l=>`Ch. ${l}`).join(", ")}`:"Tick the downloaded chapters to combine (pages follow chapter order).");const a=document.getElementById("merge-submit");a&&(a.disabled=t.length===0);const n=En(e,t),r=document.getElementById("merge-target"),i=document.getElementById("merge-title");r&&!x.mergeTargetTouched&&(r.value=n),i&&!x.mergeTitleTouched&&(i.value=n!==""?`Chapter ${n}`:"")}async function yi(e){var r;const t=x.manga,s=(r=t==null?void 0:t.mergedChapters)==null?void 0:r[e];if(!s)return;const a=s.sources.map(i=>`Ch. ${i}`).join(", "),n=s.sources.includes(e)?` Chapter ${e}'s own pages were folded into the combined folder, so it will need downloading again.`:"";if(await re(`Split chapter ${e} back into ${a}? The combined folder is deleted; the other originals come back as they are on disk.${n}`,{danger:!0}))try{await w.unmergeChapter(t.id,e),g(`Chapter ${e} split into ${a}`,"success"),await se(t.id),W([t.id])}catch(i){g("Split failed: "+i.message,"error")}}async function se(e){try{const[t,s]=await Promise.all([w.getBookmark(e),ee.isDemo?Promise.resolve([]):ke.loadCategories()]);if(x.manga=t,x.categories=s,x.loading=!1,x.volumesCollapsed=Fo(t),t.website==="Local")try{const r=await w.getCbzFiles(e);x.cbzFiles=r||[]}catch(r){console.error("Failed to load CBZ files:",r),x.cbzFiles=[]}else x.cbzFiles=[];const a=new Set((t.chapters||[]).map(r=>r.number)).size,n=Math.ceil(a/xt);x.currentPage=Math.max(0,n-1),x.activeVolumeId?x.activeVolume=(t.volumes||[]).find(r=>r.id===x.activeVolumeId):x.activeVolume=null}catch{g("Failed to load manga","error"),x.loading=!1}}async function W(e=[]){const[t,s,a]=e;if(!t){V.go("/");return}x.activeVolumeId=s==="volume"?a:null;const n=document.getElementById("app");!x.manga||x.manga.id!==t?(x.loading=!0,x.manga=null,n.innerHTML=Rs(),await se(t)):x.activeVolumeId?x.activeVolume=(x.manga.volumes||[]).find(r=>r.id===x.activeVolumeId):x.activeVolume=null,n.innerHTML=Rs(),Xo(),as()}function bi(){x.manga&&K.unsubscribeFromManga(x.manga.id),x.manga=null,x.loading=!0}const wi={mount:W,unmount:bi,render:Rs};function ki(){return`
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
  `}function $i(e){const t=x.manga;if(!t)return;const s=e.querySelector("#volumes-toggle-btn");s&&s.addEventListener("click",()=>{x.volumesCollapsed=!x.volumesCollapsed,localStorage.setItem($n(t.id),x.volumesCollapsed?"1":"0");const b=e.querySelector(".volumes-section");b==null||b.classList.toggle("collapsed",x.volumesCollapsed),s.setAttribute("aria-expanded",String(!x.volumesCollapsed)),s.title=x.volumesCollapsed?"Expand volumes":"Collapse volumes";const E=s.querySelector("svg");E&&(E.outerHTML=f(x.volumesCollapsed?"chevron-down":"chevron-up"))});const a=e.querySelector("#add-volume-btn"),n=e.querySelector("#add-volume-modal"),r=e.querySelector("#add-volume-submit-btn");a&&n&&a.addEventListener("click",()=>{n.classList.add("open"),e.querySelector("#add-volume-name-input").focus()}),n==null||n.querySelectorAll(".modal-close, .modal-close-btn, .modal-overlay").forEach(b=>{b.addEventListener("click",()=>n.classList.remove("open"))}),r&&r.addEventListener("click",async()=>{const b=e.querySelector("#add-volume-name-input").value.trim();if(!b)return g("Please enter a volume name","error");try{r.disabled=!0,r.textContent="Creating...",await w.createVolume(t.id,b),g("Volume created successfully!","success"),n.classList.remove("open"),e.querySelector("#add-volume-name-input").value="",await se(t.id),W([t.id])}catch(E){g("Failed to create volume: "+E.message,"error")}finally{r.disabled=!1,r.textContent="Create Volume"}});const i=e.querySelector("#manage-chapters-btn");i&&i.addEventListener("click",()=>{x.manageChapters=!x.manageChapters,W([t.id,"volume",x.activeVolumeId])}),e.querySelectorAll(".add-to-vol-btn").forEach(b=>{b.addEventListener("click",async()=>{const E=parseFloat(b.dataset.num),$=x.activeVolume;if($)try{b.disabled=!0,b.textContent="...";const C=$.chapters||[];if(C.includes(E))return;const I=[...C,E].sort((q,T)=>q-T);await w.updateVolumeChapters(t.id,$.id,I),g(`Chapter ${E} added to volume`,"success"),await se(t.id),W([t.id,"volume",$.id])}catch(C){g("Failed to add chapter: "+C.message,"error"),b.disabled=!1,b.textContent="Add"}})}),e.querySelectorAll(".remove-from-vol-btn").forEach(b=>{b.addEventListener("click",async E=>{E.stopPropagation();const $=parseFloat(b.dataset.num),C=x.activeVolume;if(C)try{b.disabled=!0,b.textContent="...";const q=(C.chapters||[]).filter(T=>T!==$);await w.updateVolumeChapters(t.id,C.id,q),g(`Chapter ${$} removed from volume`,"success"),await se(t.id),W([t.id,"volume",C.id])}catch(I){g("Failed to remove chapter: "+I.message,"error"),b.disabled=!1,b.textContent="×"}})});const l=e.querySelector("#edit-vol-btn"),c=e.querySelector("#edit-volume-modal");l&&c&&l.addEventListener("click",()=>{const b=l.dataset.volId,E=t.volumes.find($=>$.id===b);E&&(e.querySelector("#volume-name-input").value=E.name,c.dataset.editingVolId=b,c.classList.add("open"))});const d=e.querySelector("#save-volume-btn");d&&d.addEventListener("click",async()=>{const b=c.dataset.editingVolId,E=e.querySelector("#volume-name-input").value.trim();if(!E)return g("Volume name cannot be empty","error");try{await w.renameVolume(t.id,b,E),g("Volume renamed","success"),c.classList.remove("open"),await se(t.id),W([t.id,"volume",b])}catch($){g($.message,"error")}});const p=e.querySelector("#delete-volume-btn");p&&p.addEventListener("click",async()=>{var C;const b=(((C=x.manga)==null?void 0:C.volumes)||[]).find(I=>I.id===c.dataset.editingVolId),E=(b==null?void 0:b.kind)==="release"?`Delete "${b.name}"? Its ${b.pageCount||""} pages are removed from disk. Chapters assigned to it stay in the library.`:"Are you sure you want to delete this volume? Chapters will remain in the library.";if(!await re(E))return;const $=c.dataset.editingVolId;try{await w.deleteVolume(t.id,$),g("Volume deleted","success"),c.classList.remove("open"),window.location.hash=`#/manga/${t.id}`}catch(I){g(I.message,"error")}});const u=e.querySelector("#vol-cover-upload-btn");if(u){let b=document.getElementById("vol-cover-input-hidden");b||(b=document.createElement("input"),b.type="file",b.id="vol-cover-input-hidden",b.accept="image/*",b.style.display="none",document.body.appendChild(b),b.addEventListener("change",async E=>{const $=E.target.files[0];if(!$)return;const C=b.dataset.mangaId,I=b.dataset.volId,q=document.getElementById("vol-cover-upload-btn");if(b.value="",!(!C||!I))try{q&&(q.disabled=!0,q.textContent="Uploading..."),await w.uploadVolumeCover(C,I,$),g("Cover uploaded","success"),await se(C),W([C,"volume",I])}catch(T){g("Upload failed: "+T.message,"error")}finally{q&&(q.disabled=!1,q.innerHTML=`${f("upload")} Upload Image`)}})),u.addEventListener("click",()=>{b.dataset.mangaId=t.id,b.dataset.volId=c.dataset.editingVolId||"",b.click()})}const m=e.querySelector("#vol-cover-selector-btn"),k=e.querySelector("#cover-selector-modal");m&&k&&m.addEventListener("click",async()=>{const b=k.querySelector("#cover-chapter-select");b.innerHTML='<option value="">Select a chapter...</option>';const E=e.querySelector("#edit-volume-modal"),$=E?E.dataset.editingVolId:null;let C=[...t.chapters||[]];if($){const q=t.volumes.find(T=>T.id===$);if(q&&q.chapters){const T=new Set(q.chapters);C=C.filter(F=>T.has(F.number))}}C.sort((q,T)=>q.number-T.number);const I=new Set;C.forEach(q=>{if(!I.has(q.number)){I.add(q.number);const T=document.createElement("option");T.value=q.number,T.textContent=`Chapter ${q.number}`,b.appendChild(T)}}),C.length>0&&(b.value=C[0].number,ya(t.id,C[0].number)),k.classList.add("open")});const v=e.querySelector("#cover-chapter-select");v&&v.addEventListener("change",b=>{b.target.value&&ya(t.id,b.target.value)}),e.querySelectorAll(".modal-close, .modal-close-btn").forEach(b=>{b.addEventListener("click",()=>{b.closest(".modal").classList.remove("open")})}),e.querySelectorAll(".modal-overlay").forEach(b=>{b.addEventListener("click",()=>{b.closest(".modal").classList.remove("open")})})}async function ya(e,t){const s=document.getElementById("cover-images-grid");if(s){s.innerHTML='<div class="loading-center"><div class="loading-spinner"></div></div>';try{const n=(await w.getChapterImages(e,t)).images||[];if(s.innerHTML="",n.length===0){s.innerHTML='<div style="grid-column:1/-1; text-align:center; padding:20px;">No images found.</div>';return}n.forEach(r=>{const i=document.createElement("div");i.className="cover-grid-item",i.style.cssText="cursor:pointer; width:100%; padding-bottom:150%; height:0; border-radius:4px; overflow:hidden; position:relative; background: #222;",i.innerHTML=`<img src="${r}" style="position:absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; object-position:top;" loading="lazy">`,i.addEventListener("click",()=>{const l=document.querySelector('input[name="cover-target"]:checked').value,c=r.split("/").pop();Ei(c,t,l)}),s.appendChild(i)})}catch(a){s.innerHTML=`<div style="color:var(--danger); padding:20px;">Error: ${a.message}</div>`}}}async function Ei(e,t,s){const a=x.manga,n=document.getElementById("edit-volume-modal"),r=document.getElementById("cover-selector-modal");if(await re(`Set this image as ${s} cover?`))try{if(s==="volume"){const i=n.dataset.editingVolId;if(!i)throw new Error("No volume selected");await w.setVolumeCoverFromChapter(a.id,i,t,e),g("Volume cover updated","success"),r.classList.remove("open"),n.classList.remove("open"),await se(a.id),W([a.id,"volume",i])}else{await w.setMangaCoverFromChapter(a.id,t,e),g("Series cover updated","success"),r.classList.remove("open"),await se(a.id);const i=window.location.hash.replace("#","");x.activeVolumeId?W([a.id,"volume",x.activeVolumeId]):W([a.id])}}catch(i){g("Failed to set cover: "+i.message,"error")}}const zt="scraper-info-modal";function Le(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ba(e){return e?e.startsWith("/covers/")?e:`/api/scrapers/proxy-cover?url=${encodeURIComponent(e)}`:""}let Lt=null;function Nt(){const e=document.getElementById(zt);e!=null&&e._abort&&e._abort.abort(),e==null||e.remove(),Lt&&document.removeEventListener("keydown",Lt,!0),Lt=null}function Si({result:e,action:t=null}={}){if(!(e!=null&&e.url))return;Nt();const s=document.createElement("div");s.id=zt,s.className="modal open scraper-info-modal";const a=ba(e.cover);s.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>${Le(e.title)}</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="scraper-info-body">
                <div class="scraper-info-top">
                    <div class="scraper-info-cover">
                        ${a?Be(a,Le(e.title),{kind:"series",self:!0}):be("series")}
                    </div>
                    <div class="scraper-info-main">
                        <div class="scraper-info-meta">
                            <span class="badge badge-scraper">${Le(e.website||"")}</span>
                            ${e.chapterCount?`<span class="badge badge-chapters">${e.chapterCount} ch</span>`:""}
                        </div>
                        <div id="scraper-info-details" class="scraper-info-details">
                            <div class="torrent-hint">${f("loader",{spin:!0})} Reading the title page…</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="scraper-info-footer">
                <a class="btn btn-secondary" href="${Le(e.url)}" target="_blank" rel="noopener">${f("globe")} Open on the site</a>
                <span class="spacer"></span>
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
                ${t?`<button type="button" class="btn btn-primary" data-act="action">${Le(t.label)}</button>`:""}
            </div>
        </div>
    `,document.body.appendChild(s),Lt=c=>{c.key==="Escape"&&(c.stopImmediatePropagation(),c.preventDefault(),Nt())},document.addEventListener("keydown",Lt,!0),s.querySelector(".modal-overlay").addEventListener("click",Nt),s.querySelectorAll('[data-act="close"]').forEach(c=>c.addEventListener("click",Nt));const n=s.querySelector('[data-act="action"]');n&&t&&n.addEventListener("click",async()=>{n.disabled=!0;try{await t.onClick(e),n.textContent=t.done||"Added"}catch{n.disabled=!1}});const r=s.querySelector("#scraper-info-details"),i=new AbortController;s._abort=i;const l=(c,d)=>d!=null&&d.length?`<div class="scraper-info-group">
             <h4>${Le(c)}</h4>
             <div class="scraper-info-chips">${d.map(p=>`<span class="badge badge-chapters">${Le(p)}</span>`).join("")}</div>
           </div>`:"";w.get(`/scrapers/info?url=${encodeURIComponent(e.url)}&brief=1`,{signal:i.signal}).then(c=>{var v;if(!document.getElementById(zt))return;const d=c==null?void 0:c.info;if(!(c!=null&&c.success)||!d){r.innerHTML='<div class="torrent-hint error">The site did not return any details.</div>';return}const p=d.totalChapters||((v=d.chapters)==null?void 0:v.length)||e.chapterCount||null,u=[p?{label:"Chapters",value:p}:null,d.uniqueChapters&&d.uniqueChapters!==p?{label:"Unique",value:d.uniqueChapters}:null,d.pageCount?{label:"Pages",value:d.pageCount}:null,d.displayId?{label:"Gallery",value:d.displayId}:null].filter(Boolean);r.innerHTML=`
                ${u.length?`<div class="scraper-info-facts">${u.map(b=>`
                    <div><div class="scraper-info-fact-label">${Le(b.label)}</div><div class="scraper-info-fact-value">${Le(b.value)}</div></div>`).join("")}</div>`:""}
                ${d.description?`<p class="scraper-info-description">${Le(d.description)}</p>`:""}
                ${l("Artists",d.artists)}
                ${l("Tags",d.tags)}
            `;const m=ba(d.cover),k=s.querySelector(".scraper-info-cover img");m&&k&&!e.cover&&(k.src=m)}).catch(c=>{i.signal.aborted||c.name==="AbortError"||document.getElementById(zt)&&(r.innerHTML=`<div class="torrent-hint error">${Le(c.message)}</div>`)})}let xe={series:null,loading:!0};function Je(){if(xe.loading)return`
      ${ve("series")}
      <div class="container">
        <div class="loading-center"><div class="loading-spinner"></div></div>
      </div>
    `;const e=xe.series;if(!e)return`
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
            ${n?Be(n,t,{kind:"series"}):be("series")}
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
            ${s.map((r,i)=>xi(r,i,s.length)).join("")}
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
  `}const Ds="find-more-modal";function qe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Qt(){var e;(e=document.getElementById(Ds))==null||e.remove(),document.removeEventListener("keydown",Cn)}function Cn(e){e.key==="Escape"&&Qt()}async function Ci(e){Qt();const t=e.entries||[],s=[...new Set(t.map(k=>k.website).filter(k=>k&&k!=="Local"))],a=t[0]||null,n=document.createElement("div");n.id=Ds,n.className="modal open torrent-modal find-more-modal",n.innerHTML=`
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h2>${f("search")} Find more for ${qe(e.alias||e.title)}</h2>
        <button class="modal-close" data-act="close" title="Close">×</button>
      </div>
      <div class="torrent-body">
        <form class="torrent-search-form" id="find-more-form">
          <select id="find-more-site" title="Site to search">
            ${s.map(k=>`<option value="${qe(k)}">${qe(k)}</option>`).join("")}
            <option value="all">All sites</option>
          </select>
          <input type="text" id="find-more-query" value="${qe(e.alias||e.title)}" placeholder="Title to search for" autocomplete="off">
          <button type="submit" class="btn btn-primary">Search</button>
        </form>
        <div class="torrent-hint">Click a result for its details. Adding one scrapes it and files it in this series${a?`, with the tags and check settings of <strong>${qe(a.alias||a.title)}</strong>`:""}. Titles already in your library are linked as they are.</div>
        <div id="find-more-results"></div>
      </div>
    </div>
  `,document.body.appendChild(n),document.addEventListener("keydown",Cn),n.querySelector(".modal-overlay").addEventListener("click",Qt),n.querySelector('[data-act="close"]').addEventListener("click",Qt);const r=n.querySelector("#find-more-results"),i=new Set(t.map(k=>k.bookmark_id));let l=new Map;try{const k=await w.getBookmarks(),v=Array.isArray(k)?k:k.bookmarks||[];l=new Map(v.map(b=>[b.url,b]))}catch{}const c=k=>{if(!k.length){r.innerHTML='<div class="torrent-hint">No results. Try a shorter title.</div>';return}r.innerHTML=`<div class="library-grid find-more-grid">${k.map((v,b)=>{const E=v.cover?v.cover.startsWith("/covers/")?v.cover:`/api/scrapers/proxy-cover?url=${encodeURIComponent(v.cover)}`:"",$=l.get(v.url),C=$&&i.has($.id);return`
        <div class="manga-card scraper-result-card find-more-card" data-index="${b}" title="Click for details">
          <div class="manga-card-cover">
            ${E?Be(E,"Cover",{kind:"series",self:!0}):be("series")}
            <div class="manga-card-badges">
              <span class="badge badge-scraper">${qe(v.website)}</span>
              ${v.chapterCount?`<span class="badge badge-chapters">${v.chapterCount} ch</span>`:""}
            </div>
          </div>
          <div class="manga-card-title" title="${qe(v.title)}">${qe(v.title)}</div>
          <div class="find-more-actions">
            ${C?'<span class="torrent-hint">Already in this series</span>':`<button class="btn btn-primary find-more-add" data-index="${b}" style="width: 100%; font-size: 0.8rem;">${$?"Add to series":"+ Add and scrape"}</button>`}
          </div>
        </div>`}).join("")}</div>`};let d=[];const p=async()=>{const k=n.querySelector("#find-more-query").value.trim(),v=n.querySelector("#find-more-site").value||"all";if(k){r.innerHTML=`<div class="torrent-hint">${f("loader",{spin:!0})} Searching ${qe(v==="all"?"every site":v)}…</div>`;try{d=(await w.get(`/scrapers/search?q=${encodeURIComponent(k)}&scraper=${encodeURIComponent(v)}`)).results||[],c(d)}catch(b){r.innerHTML=`<div class="torrent-hint error">${qe(b.message)}</div>`}}};n.querySelector("#find-more-form").addEventListener("submit",k=>{k.preventDefault(),p()});const u=async(k,v)=>{for(let b=0;b<120;b++){if(await new Promise($=>setTimeout($,3e3)),!document.getElementById(Ds))return;let E=null;try{E=(await w.getQueueHistory(30)).find(C=>C.id===k)||null}catch{}if(E){if(E.status==="completed"){v.textContent="Added",g("Added to the series","success"),await ut(e.id),document.getElementById("app").innerHTML=Je(),dt();return}if(E.status==="failed"){v.disabled=!1,v.textContent="Retry",g(`Adding failed: ${E.error||"unknown error"}`,"error");return}v.textContent=E.status==="waiting"?"Waiting for site…":"Scraping…"}}},m=async(k,v)=>{const b=l.get(k.url);if(b){await w.post(`/series/${e.id}/entries`,{bookmarkId:b.id}),i.add(b.id),g("Added to the series","success"),await ut(e.id),document.getElementById("app").innerHTML=Je(),dt();return}const E=await w.addBookmarkToSeries(k.url,{seriesId:e.id,copyFromBookmarkId:(a==null?void 0:a.bookmark_id)||null});g("Queued: it is scraped and then filed in this series","info"),v&&u(E.jobId,v)};r.addEventListener("click",async k=>{const v=k.target.closest(".find-more-add");if(v){const I=d[parseInt(v.dataset.index,10)];if(!I)return;v.disabled=!0,v.textContent=l.get(I.url)?"Adding…":"Queued…";try{await m(I,v),l.get(I.url)&&(v.textContent="Added")}catch(q){v.disabled=!1,g(`Failed: ${q.message}`,"error")}return}const b=k.target.closest(".find-more-card");if(!b)return;const E=d[parseInt(b.dataset.index,10)];if(!E)return;const $=l.get(E.url),C=$&&i.has($.id);Si({result:E,action:C?null:{label:$?"Add to series":"Add and scrape",done:$?"Added":"Queued",onClick:async()=>{const I=r.querySelector(`.find-more-add[data-index="${b.dataset.index}"]`);await m(E,I),I&&(I.disabled=!0,I.textContent=$?"Added":"Queued…")}}})}),p()}function xi(e,t,s){var r;const a=e.alias||e.title;let n=null;return e.local_cover?n=`/api/public/covers/${e.bookmark_id}/${encodeURIComponent(e.local_cover.split(/[/\\]/).pop())}`:e.localCover?n=`/api/public/covers/${e.bookmark_id}/${encodeURIComponent(e.localCover.split(/[/\\]/).pop())}`:e.cover&&(n=e.cover),`
    <div class="series-entry-card" data-id="${e.bookmark_id}" data-order="${e.order_index}">
      <div class="series-entry-order-controls">
        <span class="order-number">${t+1}</span>
        <div class="order-buttons">
          <button class="btn-icon small" data-action="move-up" data-id="${e.bookmark_id}" ${t===0?"disabled":""}>↑</button>
          <button class="btn-icon small" data-action="move-down" data-id="${e.bookmark_id}" ${t===s-1?"disabled":""}>↓</button>
        </div>
      </div>
      <div class="series-entry-cover">
        ${n?Be(n,a,{kind:"book"}):be("book")}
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
  `}function dt(){var c,d,p,u;const e=document.getElementById("app"),t=xe.series;(c=document.getElementById("find-more-btn"))==null||c.addEventListener("click",()=>Ci(t)),(d=document.getElementById("back-btn"))==null||d.addEventListener("click",()=>V.go("/")),(p=document.getElementById("back-library-btn"))==null||p.addEventListener("click",()=>V.go("/")),e.querySelectorAll(".series-entry-card").forEach(m=>{m.addEventListener("click",k=>{if(k.target.closest("[data-action]"))return;const v=m.dataset.id;V.go(`/manga/${v}`)})}),e.querySelectorAll("[data-action]").forEach(m=>{m.addEventListener("click",async k=>{k.stopPropagation();const v=m.dataset.action,b=m.dataset.id;switch(v){case"move-up":await wa(b,-1);break;case"move-down":await wa(b,1);break;case"set-cover":const E=m.dataset.entryid;await Li(E);break}})});const s=document.getElementById("add-entry-btn"),a=document.getElementById("add-entry-modal"),n=document.getElementById("available-bookmarks-input"),r=document.getElementById("available-bookmarks-list"),i=document.getElementById("confirm-add-entry-btn");let l=[];s&&a&&(s.addEventListener("click",async()=>{try{s.disabled=!0,n&&(n.value="",n.placeholder="Loading...",n.disabled=!0),r&&(r.innerHTML=""),a.classList.add("open");const m=await w.getAvailableBookmarksForSeries();l=m,m.length===0?(n&&(n.placeholder="No available manga found"),i.disabled=!0):(n&&(n.placeholder="Select or type a manga...",n.disabled=!1),r&&(r.innerHTML=m.map(k=>`<option value="${(k.alias||k.title||"").replace(/"/g,"&quot;")}"></option>`).join("")),i.disabled=!1)}catch{g("Failed to load available manga","error"),a.classList.remove("open")}finally{s.disabled=!1}}),i.addEventListener("click",async()=>{const m=n?n.value:"",k=l.find(b=>(b.alias||b.title||"")===m);if(!k){g("Please select a valid manga from the list","warning");return}const v=k.id;try{i.disabled=!0,i.textContent="Adding...",await w.addSeriesEntry(t.id,v),g("Manga added to series","success"),a.classList.remove("open"),await ut(t.id),e.innerHTML=Je(),dt()}catch(b){g("Failed to add manga: "+b.message,"error")}finally{i.disabled=!1,i.textContent="Add to Series"}})),(u=document.getElementById("edit-series-btn"))==null||u.addEventListener("click",()=>{g("Edit series coming soon","info")})}async function wa(e,t){const s=xe.series;if(!s)return;const a=s.entries||[],n=a.findIndex(l=>l.bookmark_id===e);if(n===-1)return;const r=n+t;if(r<0||r>=a.length)return;const i=a.map(l=>l.bookmark_id);[i[n],i[r]]=[i[r],i[n]];try{await w.post(`/series/${s.id}/reorder`,{order:i}),g("Order updated","success"),await ut(s.id);const l=document.getElementById("app");l.innerHTML=Je(),dt()}catch(l){g("Failed to reorder: "+l.message,"error")}}async function Li(e){const t=xe.series;if(t)try{await w.setSeriesCover(t.id,e),g("Series cover updated","success"),await ut(t.id);const s=document.getElementById("app");s.innerHTML=Je(),dt()}catch(s){g("Failed to set cover: "+s.message,"error")}}async function ut(e){try{const t=await w.get(`/series/${e}`);xe.series=t,xe.loading=!1}catch{g("Failed to load series","error"),xe.loading=!1}}async function Ii(e=[]){const[t]=e;if(!t){V.go("/");return}const s=document.getElementById("app");xe.loading=!0,xe.series=null,s.innerHTML=Je(),await ut(t),s.innerHTML=Je(),dt()}function Ti(){xe.series=null,xe.loading=!0}const Ai={mount:Ii,unmount:Ti,render:Je},Mi={disabledMangaIds:[],includeLists:!1,includeTrophies:!1,intervalMs:8e3,shuffle:!1};function Re(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Bi(){return`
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
    `}function _i(){return`
        <div class="settings-group" id="cleanup-group">
            <h2>Downloads folder</h2>
            <p class="settings-hint">Find folders on disk that nothing in the library refers to any more: chapter versions whose download was removed, volumes that were deleted, series folders left behind by a renamed alias, and unfinished imports. Scanning changes nothing; you choose what to delete.</p>
            <div class="settings-actions torrents-actions">
                <button type="button" class="btn btn-secondary" id="cleanup-scan">${f("search")} Scan for leftovers</button>
                <span class="torrents-test-result" id="cleanup-summary"></span>
            </div>
            <div id="cleanup-results"></div>
        </div>
    `}async function qi(){const e=p=>document.getElementById(p),t=e("cleanup-scan"),s=e("cleanup-summary"),a=e("cleanup-results");if(!t)return;const n=p=>{if(!p)return"0 B";const u=["B","KB","MB","GB","TB"];let m=0,k=p;for(;k>=1024&&m<u.length-1;)k/=1024,m++;return`${k.toFixed(k>=100||m===0?0:1)} ${u[m]}`},r={series:"Series folder",chapter:"Chapter folder",volume:"Volume folder",temp:"Unfinished import"},i=()=>[...a.querySelectorAll(".cl-pick:checked")].map(p=>p.value),l=()=>{const p=a.querySelector("#cleanup-delete");if(!p)return;const u=i().length;p.disabled=u===0,p.textContent=u?`Delete ${u} selected`:"Delete selected"},c=p=>{if(!p.groups.length){a.innerHTML='<p class="settings-hint">Nothing left over. Every folder on disk is in use.</p>';return}a.innerHTML=`
            <div class="review-tools">
                <button type="button" class="btn btn-sm btn-secondary" id="cleanup-all">Select all</button>
                <button type="button" class="btn btn-sm btn-secondary" id="cleanup-none">Select none</button>
                <span class="spacer"></span>
                <button type="button" class="btn btn-sm btn-danger" id="cleanup-delete" disabled>Delete selected</button>
            </div>
            ${p.groups.map(u=>`
                <div class="cleanup-group">
                    <div class="cleanup-series">${f("book-open")} ${Re(u.series)}${u.bookmarkIds.length?"":" <small>(no series in the library)</small>"}</div>
                    ${u.items.map(m=>`
                        <label class="cleanup-item">
                            <input type="checkbox" class="cl-pick" value="${Re(m.path)}">
                            <span class="cleanup-kind">${r[m.kind]||m.kind}</span>
                            <span class="cleanup-name" title="${Re(m.path)}">${Re(m.name)}</span>
                            <span class="cleanup-note">${Re(m.note)}</span>
                            <span class="cleanup-size">${n(m.size)}</span>
                        </label>`).join("")}
                </div>`).join("")}
            <div id="cleanup-result"></div>
        `,a.querySelector("#cleanup-all").addEventListener("click",()=>{a.querySelectorAll(".cl-pick").forEach(u=>{u.checked=!0}),l()}),a.querySelector("#cleanup-none").addEventListener("click",()=>{a.querySelectorAll(".cl-pick").forEach(u=>{u.checked=!1}),l()}),a.addEventListener("change",l),a.querySelector("#cleanup-delete").addEventListener("click",async()=>{const u=i();if(!u.length)return;const m=p.groups.flatMap(v=>v.items).filter(v=>u.includes(v.path)).reduce((v,b)=>v+b.size,0);if(!await re(`Delete ${u.length} folder${u.length===1?"":"s"} from disk (${n(m)})? This cannot be undone.`,{danger:!0}))return;const k=a.querySelector("#cleanup-delete");k.disabled=!0,k.textContent="Deleting…";try{const v=await w.removeDownloadLeftovers(u);g(`Deleted ${v.removed.length} folder${v.removed.length===1?"":"s"}, freed ${n(v.freed)}`,"success"),v.skipped.length&&(a.querySelector("#cleanup-result").innerHTML=`<ul class="task-error-list">${v.skipped.map(b=>`<li>${Re(b.path)}: ${Re(b.reason)}</li>`).join("")}</ul>`),await d()}catch(v){g(`Delete failed: ${v.message}`,"error"),l()}})},d=async()=>{t.disabled=!0,s.textContent="Scanning…";try{const p=await w.getDownloadLeftovers();s.textContent=p.totalItems?`${p.totalItems} leftover${p.totalItems===1?"":"s"}, ${n(p.totalSize)}`:"Nothing left over",c(p)}catch(p){s.textContent=`Scan failed: ${p.message}`}finally{t.disabled=!1}};t.addEventListener("click",d)}async function Pi(){const e=c=>document.getElementById(c),t=e("tor-path-mappings");if(!t)return;const s=c=>{t.innerHTML=c.length?c.map((d,p)=>`
                <div class="tor-mapping" data-index="${p}">
                    <input type="text" class="tor-map-from" value="${Re(d.from)}" placeholder="qBittorrent path, e.g. /downloads">
                    <span class="tor-map-arrow">→</span>
                    <input type="text" class="tor-map-to" value="${Re(d.to)}" placeholder="path this app sees, e.g. /app/torrents">
                    <button type="button" class="btn-icon small danger tor-map-remove" title="Remove">×</button>
                </div>`).join(""):'<p class="settings-hint">No mappings.</p>',t.querySelectorAll(".tor-map-remove").forEach(d=>d.addEventListener("click",()=>{d.closest(".tor-mapping").remove(),t.querySelector(".tor-mapping")||s([])}))},a=()=>[...t.querySelectorAll(".tor-mapping")].map(c=>({from:c.querySelector(".tor-map-from").value.trim(),to:c.querySelector(".tor-map-to").value.trim()})),n=()=>a().filter(c=>c.from&&c.to),r=()=>({prowlarr:{baseUrl:e("tor-prowlarr-url").value.trim(),apiKey:e("tor-prowlarr-key").value},qbittorrent:{baseUrl:e("tor-qbt-url").value.trim(),username:e("tor-qbt-user").value.trim(),password:e("tor-qbt-pass").value,category:e("tor-qbt-category").value.trim()||"manga",savePath:e("tor-qbt-savepath").value.trim()},pathMappings:n(),autoImport:e("tor-auto-import").checked}),i=(c,d,p)=>{c.textContent=p,c.className=`torrents-test-result ${d?"ok":"error"}`};try{const{settings:c}=await w.getTorrentSettings();e("tor-prowlarr-url").value=c.prowlarr.baseUrl||"",e("tor-prowlarr-key").value=c.prowlarr.apiKey||"",e("tor-qbt-url").value=c.qbittorrent.baseUrl||"",e("tor-qbt-user").value=c.qbittorrent.username||"",e("tor-qbt-pass").value=c.qbittorrent.password||"",e("tor-qbt-category").value=c.qbittorrent.category||"manga",e("tor-qbt-savepath").value=c.qbittorrent.savePath||"",e("tor-auto-import").checked=c.autoImport!==!1,s(c.pathMappings||[])}catch(c){s([]),i(e("tor-save-result"),!1,`Could not load torrent settings: ${c.message}`)}e("tor-add-mapping").addEventListener("click",()=>s([...a(),{from:"",to:""}]));const l=async(c,d,p)=>{d.disabled=!0,p.textContent="Testing…",p.className="torrents-test-result";try{const{result:u}=await w.testTorrentService(c,r()[c]);c==="prowlarr"?i(p,!0,`Connected: ${u.appName} ${u.version}${u.indexers!==null?`, ${u.indexers} indexer${u.indexers===1?"":"s"} enabled`:""}`):i(p,!0,`Connected: qBittorrent ${u.version}${u.savePath?`, default save path ${u.savePath}`:""}`)}catch(u){i(p,!1,u.message)}finally{d.disabled=!1}};e("tor-test-prowlarr").addEventListener("click",c=>l("prowlarr",c.currentTarget,e("tor-prowlarr-result"))),e("tor-test-qbt").addEventListener("click",c=>l("qbittorrent",c.currentTarget,e("tor-qbt-result"))),e("tor-save").addEventListener("click",async c=>{const d=c.currentTarget;d.disabled=!0;try{const{settings:p}=await w.saveTorrentSettings(r());e("tor-prowlarr-key").value=p.prowlarr.apiKey||"",e("tor-qbt-pass").value=p.qbittorrent.password||"",i(e("tor-save-result"),!0,"Saved"),g("Torrent settings saved","success")}catch(p){i(e("tor-save-result"),!1,p.message)}finally{d.disabled=!1}})}const Ri={mount:async e=>{const t=document.getElementById("app");t.innerHTML=`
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

                    ${ee.isAdmin?Bi():""}
                    ${ee.isAdmin?_i():""}
                </div>
            </div>
        `;let s={};try{const $=await w.get("/settings")||{};s=$;const C=document.getElementById("settings-form"),I=document.getElementById("settings-loader");$.theme&&(document.getElementById("theme").value=$.theme),I.style.display="none",C.style.display="",C.addEventListener("submit",async q=>{q.preventDefault();const T=new FormData(C),F={};for(const[h,y]of T.entries())F[h]=y;try{await w.post("/settings/bulk",F),g("Settings saved successfully"),F.theme}catch(h){console.error(h),g("Failed to save settings","error")}})}catch($){console.error($),document.getElementById("settings-loader").textContent="Error loading settings"}window.location.hash.includes("anilist=connected")&&g("AniList connected");const a=document.getElementById("anilist-group"),n=document.getElementById("anilist-status"),r=document.getElementById("anilist-connect"),i=document.getElementById("anilist-sync"),l=document.getElementById("anilist-disconnect"),c=document.getElementById("anilist-sync-result"),d=async()=>{a.style.display="block";try{const $=await w.anilistStatus();$.configured?$.connected?(n.textContent=`Connected as ${$.anilistUsername||"AniList user"}.`,r.style.display="none",i.style.display="",l.style.display=""):(n.textContent="Not connected. Link your AniList account to sync reading progress.",r.style.display="",i.style.display="none",l.style.display="none"):(n.textContent="Not configured — set ANILIST_CLIENT_ID and ANILIST_CLIENT_SECRET in .env and restart the server.",r.style.display="none",i.style.display="none",l.style.display="none")}catch($){console.error($),n.textContent="Failed to load AniList status — is the server running the latest code?"}};r.addEventListener("click",async()=>{try{const{url:$}=await w.anilistAuthUrl();window.location.href=$}catch($){g($.message||"Failed to start AniList connection","error")}}),l.addEventListener("click",async()=>{try{await w.anilistDisconnect(),g("AniList disconnected"),d()}catch{g("Failed to disconnect","error")}}),i.addEventListener("click",async()=>{i.disabled=!0,n.textContent="Syncing from AniList…";try{const $=await w.anilistPull();$.updated.length===0?c.textContent="Everything already up to date.":c.innerHTML="<ul>"+$.updated.map(C=>`<li>${C.title} — marked read up to chapter ${C.markedUpTo}</li>`).join("")+"</ul>",g(`AniList sync: ${$.updated.length} manga updated`)}catch($){c.textContent="",g($.message||"AniList sync failed","error")}finally{i.disabled=!1,d()}}),d(),ee.isAdmin&&Pi(),ee.isAdmin&&qi();const p={...Mi,...s.slideshow||{}};p.disabledMangaIds=[...p.disabledMangaIds||[]];const u=document.getElementById("slideshow-interval"),m=document.getElementById("slideshow-shuffle"),k=document.getElementById("slideshow-lists"),v=document.getElementById("slideshow-trophies"),b=document.getElementById("slideshow-manga-list");u.value=String(p.intervalMs),u.value||(u.value="8000"),m.checked=!!p.shuffle,k.checked=!!p.includeLists,v.checked=!!p.includeTrophies;const E=async()=>{if(!ee.isDemo)try{await w.post("/settings",{key:"slideshow",value:p})}catch($){console.error($),g("Failed to save slideshow settings","error")}};u.addEventListener("change",()=>{p.intervalMs=parseInt(u.value,10)||8e3,E()}),m.addEventListener("change",()=>{p.shuffle=m.checked,E()}),k.addEventListener("change",()=>{p.includeLists=k.checked,E()}),v.addEventListener("change",()=>{p.includeTrophies=v.checked,E()}),document.getElementById("slideshow-start").addEventListener("click",()=>{var $,C;(C=($=document.documentElement).requestFullscreen)==null||C.call($).catch(()=>{}),V.go("/slideshow")});try{const $=await w.getAllVolumes();if($.length===0)b.innerHTML=`<p class="settings-hint">No manga with volumes yet — create volumes from a manga's page first.</p>`;else{const C=new Set(p.disabledMangaIds);b.innerHTML=$.map(I=>{const q=Re(I.alias||I.title),T=I.volumes.filter(y=>y.cover).length,F=I.localCover?`/api/public/covers/${I.id}/${encodeURIComponent(I.localCover.split(/[/\\]/).pop())}`:I.cover,h=T===0;return`
                        <label class="slideshow-manga-row${h?" no-covers":""}" title="${h?"No volume covers yet":q}">
                            <input type="checkbox" data-manga-id="${I.id}" ${!C.has(I.id)&&!h?"checked":""} ${h?"disabled":""}>
                            <span class="slideshow-manga-thumb">${F?Be(F,q,{kind:"book"}):be("book")}</span>
                            <span class="slideshow-manga-info">
                                <span class="slideshow-manga-name">${q}</span>
                                <span class="slideshow-manga-meta">${I.volumes.length} volume${I.volumes.length===1?"":"s"} · ${T} cover${T===1?"":"s"}</span>
                            </span>
                        </label>
                    `}).join(""),b.addEventListener("change",I=>{const q=I.target.closest("input[data-manga-id]");if(!q)return;const T=q.dataset.mangaId;q.checked?p.disabledMangaIds=p.disabledMangaIds.filter(F=>F!==T):p.disabledMangaIds.includes(T)||p.disabledMangaIds.push(T),E()})}}catch($){console.error($),b.innerHTML='<p class="settings-hint">Failed to load manga list.</p>'}}},Di={mount:async e=>{const t=document.getElementById("app");if(!ee.isAdmin){t.innerHTML=`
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
        `,document.querySelectorAll(".admin-tab").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".admin-tab").forEach(a=>a.classList.remove("active")),s.classList.add("active"),document.querySelectorAll(".admin-section").forEach(a=>a.style.display="none"),document.getElementById(`admin-section-${s.dataset.section}`).style.display=""})}),await Promise.all([Wt(),Ni()])}};async function Wt(){var t;const e=document.getElementById("admin-section-users");try{const s=await w.listUsers();if((t=ee.user)!=null&&t.homeLogin){const a=n=>n.role==="admin"?"admin":n.canEdit?"edit":n.canDownload?"download":"read";e.innerHTML=`
                <h2>Users</h2>
                <p class="text-muted">People are added and removed on Home, under People, and get their level there: read, download, edit or admin.</p>
                <div class="table-responsive">
                    <table class="data-table admin-users-table">
                        <thead><tr><th>Name</th><th>Level</th></tr></thead>
                        <tbody>
                            ${s.map(n=>{var r;return`<tr><td>${ka(n.username)}${n.id===((r=ee.user)==null?void 0:r.id)?' <span class="badge">you</span>':""}</td><td>${a(n)}</td></tr>`}).join("")}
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
                                <td>${ka(a.username)}${a.id===((n=ee.user)==null?void 0:n.id)?' <span class="badge">you</span>':""}</td>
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
        `,e.querySelectorAll("tr[data-user-id]").forEach(a=>{const n=Number(a.dataset.userId),r=async()=>{try{await w.updateUser(n,{role:a.querySelector(".user-role").value,canDownload:a.querySelector(".user-can-download").checked,canEdit:a.querySelector(".user-can-edit").checked}),g("User updated","success")}catch(i){g(i.message,"error"),Wt()}};a.querySelector(".user-role").addEventListener("change",r),a.querySelector(".user-can-download").addEventListener("change",r),a.querySelector(".user-can-edit").addEventListener("change",r),a.querySelector(".user-reset-pw").addEventListener("click",async()=>{const i=await ja("New password for this user",{type:"password",confirmText:"Set password"});if(i)try{await w.updateUser(n,{password:i}),g("Password reset","success")}catch(l){g(l.message,"error")}}),a.querySelector(".user-delete").addEventListener("click",async()=>{if(await re("Delete this user?",{danger:!0}))try{await w.deleteUser(n),g("User deleted","success"),Wt()}catch(i){g(i.message,"error")}})}),document.getElementById("add-user-form").addEventListener("submit",async a=>{a.preventDefault();try{await w.createUser({username:document.getElementById("new-username").value.trim(),password:document.getElementById("new-password").value,role:document.getElementById("new-role").value,canDownload:document.getElementById("new-can-download").checked,canEdit:document.getElementById("new-can-edit").checked}),g("User created","success"),Wt()}catch(n){g(n.message,"error")}})}catch(s){console.error(s),e.innerHTML='<div class="error">Failed to load users</div>'}}function ka(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}async function Ni(){try{const e=await w.get("/admin/tables"),t=document.getElementById("admin-sidebar");t.innerHTML=`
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
        `,t.querySelectorAll(".table-link").forEach(s=>{s.addEventListener("click",a=>{a.preventDefault();const n=a.currentTarget.dataset.table;Ns(n),t.querySelectorAll(".table-link").forEach(r=>r.classList.remove("active")),a.currentTarget.classList.add("active")})})}catch(e){console.error(e),document.getElementById("admin-sidebar").innerHTML='<div class="error">Failed to load tables</div>'}}async function Ns(e,t=0){var a,n;const s=document.getElementById("admin-main");s.innerHTML=`<div class="loader">Loading ${e}...</div>`;try{const i=await w.get(`/admin/tables/${e}?page=${t}&limit=50`);if(!i.rows||i.rows.length===0){s.innerHTML=`
                <h2>${e}</h2>
                <div class="empty-state">No records found</div>
            `;return}const l=Object.keys(i.rows[0]);s.innerHTML=`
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
                            ${l.map(c=>`<th>${c}</th>`).join("")}
                        </tr>
                    </thead>
                    <tbody>
                        ${i.rows.map(c=>`
                            <tr>
                                ${l.map(d=>{const p=c[d];let u=p;return p===null?u='<span class="null">NULL</span>':typeof p=="object"?u=JSON.stringify(p):String(p).length>100&&(u=String(p).substring(0,100)+"..."),`<td>${u}</td>`}).join("")}
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `,(a=document.getElementById("prev-page"))==null||a.addEventListener("click",()=>Ns(e,t-1)),(n=document.getElementById("next-page"))==null||n.addEventListener("click",()=>Ns(e,t+1))}catch(r){console.error(r),s.innerHTML=`<div class="error">Failed to load data for ${e}</div>`}}let pe={favorites:{favorites:{},listOrder:[]},trophyPages:{},bookmarks:[],series:[],loading:!0,activeTab:"galleries"};function Fi(e,t){let s=null;if(t.length>0){const n=t[0];if(n.imagePaths&&n.imagePaths.length>0){const r=n.imagePaths[0];let i;typeof r=="string"?i=r:r&&typeof r=="object"&&(i=r.filename||r.path||r.name||r.url,i&&i.includes("/")&&(i=i.split("/").pop()),i&&i.includes("\\")&&(i=i.split("\\").pop())),i&&(s=`/api/public/chapter-images/${n.mangaId}/${n.chapterNum}/${encodeURIComponent(i)}`)}}const a=t.reduce((n,r)=>{var i;return n+(((i=r.imagePaths)==null?void 0:i.length)||0)},0);return`
    <div class="manga-card gallery-card" data-gallery="${e}">
      <div class="manga-card-cover">
        ${s?Be(s,e,{kind:"folder"}):be("folder")}
        <div class="manga-card-badges">
            <span class="badge badge-series">${a} pages</span>
        </div>
      </div>
      <div class="manga-card-title">${e}</div>
    </div>
  `}function Oi(e){const t=pe.bookmarks.find(s=>s.id===e);return t?t.alias||t.title:e}function Ui(e){const t=pe.bookmarks.find(s=>s.id===e);if(t&&t.seriesId){const s=pe.series.find(a=>a.id===t.seriesId);if(s)return{id:s.id,name:s.alias||s.title}}return null}function Hi(e,t,s,a=!1){return`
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
  `}function Vi(){const e={};console.log("Building trophy groups from:",pe.trophyPages);for(const t of Object.keys(pe.trophyPages)){const s=pe.trophyPages[t];let a=0;for(const[r,i]of Object.entries(s))a+=Object.keys(i).length;if(console.log(`Manga ${t}: ${a} trophies`),a===0)continue;const n=Ui(t);if(n)e[n.id]||(e[n.id]={name:n.name,isSeries:!0,count:0,mangaIds:[]}),e[n.id].count+=a,e[n.id].mangaIds.push(t);else{const r=Oi(t);console.log(`No series for ${t}, using name: ${r}`),e[t]={name:r,isSeries:!1,count:a,mangaIds:[t]}}}return console.log("Trophy groups result:",e),e}function ns(){if(pe.loading)return`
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
          ${t.map(r=>{const i=e&&e[r]||[];return Fi(r,i)}).join("")}
        </div>
      `;else{const n=Vi(),r=Object.keys(n);r.length===0?a=`
        <div class="empty-state">
          <h2>No Trophy Pages</h2>
          <p>Mark pages as trophies in the reader to see them here.</p>
        </div>
      `:a=`
        <div class="library-grid">
          ${r.map(l=>{const c=n[l];return Hi(l,c.name,c.count,c.isSeries)}).join("")}
        </div>
      `}return`
    ${ve("manga")}
    <div class="container">
      <h2 style="padding: 10px 20px 0;">Favorites</h2>
      ${s}
      ${a}
    </div>
  `}function xn(){je();const e=document.getElementById("app");e.querySelectorAll(".tab-btn").forEach(s=>{s.addEventListener("click",()=>{pe.activeTab=s.dataset.tab,e.innerHTML=ns(),xn()})}),e.querySelectorAll(".gallery-card").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.gallery;V.go(`/read/gallery/${encodeURIComponent(a)}`)})}),e.querySelectorAll(".trophy-gallery-card").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.trophyId;s.dataset.isSeries==="true"?V.go(`/read/trophies/series-${a}/🏆`):V.go(`/read/trophies/${a}/🏆`)})})}async function ji(){try{const[e,t,s,a]=await Promise.all([ke.loadFavorites(),w.get("/trophy-pages"),ke.loadBookmarks(),ke.loadSeries()]);pe.favorites=e||{favorites:{},listOrder:[]},pe.trophyPages=t||{},pe.bookmarks=s||[],pe.series=a||[],pe.loading=!1}catch(e){console.error("Failed to load favorites:",e),g("Failed to load favorites","error"),pe.loading=!1}}async function zi(){console.log("[Favorites] mount called"),pe.loading=!0;const e=document.getElementById("app");e.innerHTML=ns(),await ji(),console.log("[Favorites] Data loaded, rendering..."),e.innerHTML=ns(),console.log("[Favorites] Calling setupListeners..."),xn(),console.log("[Favorites] setupListeners complete")}function Qi(){}const Wi={mount:zi,unmount:Qi,render:ns},Ln="site-assist-modal",Gi="/assist",Ki=1,Ji=2,Yi=4,Xi=8,$a=["left","middle","right"];let Ve=null;function Ae(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function vt(e){return(e.altKey?Ki:0)|(e.ctrlKey?Ji:0)|(e.metaKey?Yi:0)|(e.shiftKey?Xi:0)}function $e(){if(!Ve)return;const{socket:e,modal:t,site:s,onKey:a,onCleanup:n}=Ve;if(Ve=null,document.removeEventListener("keydown",a,!0),document.removeEventListener("keyup",a,!0),typeof n=="function")try{n()}catch{}if(e){try{e.emit("assist:stop",{site:s})}catch{}try{e.disconnect()}catch{}}t.remove()}const Zi={"comix.li":{assistUrl:"https://comix.li/@waf/challenge?return=/",challengePath:"/@waf/challenge",requiredCookies:["waf_pass"]},"nhentai.net":{assistUrl:"https://nhentai.net/",challengePath:null,requiredCookies:["cf_clearance","age_verified"]}};async function el({site:e,url:t,reason:s,onSolved:a}={}){var T,F;const n=window.__HOME_DESKTOP__;$e();const r=document.createElement("div");r.id=Ln,r.className="modal open site-assist-modal",r.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>Solve ${Ae(e)}'s check</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="site-assist-body">
                <p class="site-assist-intro">
                    ${s==="expired"?`${Ae(e)}'s verification cookies ran out, so downloads are on hold.`:`${Ae(e)} is asking for a human check before downloads can continue.`}
                    A real desktop browser window will open for ${Ae(e)}. Complete the check there — as soon as it passes,
                    the desktop app reads its <code>HttpOnly</code> cookies and hands them to MangaReader automatically.
                </p>
                <div class="site-assist-status" id="site-assist-status" data-status="connecting">Opening ${Ae(e)} in a desktop browser window…</div>
                <div class="site-assist-hint">
                    Already solved in the popup? Click <strong>Send cookies now</strong> below.
                    Want the old view? <a href="#" data-act="server">Use server browser instead</a>,
                    or <a href="#" data-act="paste">paste cookies manually</a>.
                </div>
            </div>
            <div class="site-assist-footer">
                <button type="button" class="btn btn-secondary" data-act="reopen">Reopen window</button>
                <button type="button" class="btn btn-primary" data-act="send-cookies">Send cookies now</button>
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
            </div>
        </div>
    `,document.body.appendChild(r);const i=r.querySelector("#site-assist-status"),l=r.querySelector('[data-act="send-cookies"]'),c=r.querySelector('[data-act="reopen"]'),d=(h,y)=>{i.dataset.status=h,i.textContent=y||""};let p=!1,u=!1,m=0;const k=h=>{!Ve||Ve.modal!==r||h.key==="Escape"&&h.type==="keydown"&&$e()};document.addEventListener("keydown",k,!0),r.querySelector(".modal-overlay").addEventListener("click",$e),r.querySelectorAll('[data-act="close"]').forEach(h=>h.addEventListener("click",$e)),r.querySelector('[data-act="server"]').addEventListener("click",h=>{h.preventDefault(),$e(),Bt({site:e,url:t,reason:s,onSolved:a,forceServer:!0})}),r.querySelector('[data-act="paste"]').addEventListener("click",h=>{h.preventDefault(),$e(),_t({site:e,url:t,stale:s==="expired"||s==="rejected",onImported:a})}),Ve={site:e,socket:null,modal:r,onKey:k,onCleanup:()=>{var h;p=!0,(h=n.closeSiteCheck)==null||h.call(n).catch(()=>{})}};const v=async h=>{var y,L,B,O;if(!(p||u)){if(!Array.isArray(h)||h.length===0){d("error",`No ${e} cookies found yet in the desktop browser. Complete the check in the popup window first.`);return}u=!0,l.disabled=!0,c.disabled=!0,d("connecting",`Sending ${h.length} cookies to MangaReader and testing…`);try{const N=await w.importSiteSession(e,JSON.stringify(h),navigator.userAgent||"");if(p)return;if((y=N==null?void 0:N.probe)!=null&&y.ok)d("solved",`${e} accepted the cookies (${h.length} saved). Waiting work resumes by itself.`),g(`${e}: check passed, waiting work resumes`,"success"),typeof a=="function"&&a(N),setTimeout($e,1500);else if((L=N==null?void 0:N.probe)!=null&&L.blocked)d("error",`${e} still asked for the check on the server (${h.length} cookies sent). Reopen the window and complete it, then click "Send cookies now".`);else{const Y=((B=N==null?void 0:N.session)==null?void 0:B.cookieCount)??h.length;d("ended",`Saved ${Y} cookies, but the server could not verify them${(O=N==null?void 0:N.probe)!=null&&O.error?`: ${N.probe.error}`:"."}`),typeof a=="function"&&a(N)}}catch(N){p||d("error",(N==null?void 0:N.message)||"Failed to hand cookies to MangaReader")}finally{u=!1,l.disabled=!1,c.disabled=!1}}};let b=null;try{const h=await w.getSiteStatus();b=((T=h==null?void 0:h.gated)==null?void 0:T.find(y=>y.site===e))||null}catch{}if(p)return;const E=Zi[e]||{},$=(b==null?void 0:b.assistUrl)||E.assistUrl||t||(b==null?void 0:b.url)||`https://${e}/`,C=(F=b==null?void 0:b.cookieNames)!=null&&F.length?b.cookieNames:E.requiredCookies||[],I=$.includes("/@waf/challenge")?"/@waf/challenge":E.challengePath??null,q=async()=>{const h=++m;d("streaming",`Complete ${e}'s check in the popup window…`);try{const y=await n.solveSiteCheck({site:e,url:$,challengePath:I,requiredCookies:C});if(p||h!==m)return;y!=null&&y.ok&&Array.isArray(y.cookies)&&y.cookies.length>0?await v(y.cookies):y!=null&&y.cancelled?d("ended",y.message||'Check window closed. Click "Reopen window" to try again.'):y!=null&&y.message&&d("error",y.message)}catch(y){!p&&h===m&&d("error",typeof y=="string"?y:(y==null?void 0:y.message)||"Failed to open check window")}};l.addEventListener("click",async()=>{if(!u)try{const h=await n.getSiteCookies(e);await v(h)}catch(h){d("error",typeof h=="string"?h:(h==null?void 0:h.message)||"Could not read desktop cookies")}}),c.addEventListener("click",()=>{u||q()}),q()}function Bt({site:e,url:t,reason:s,onSolved:a,forceServer:n=!1}={}){var F;if(!e)return;if(!ee.isAdmin){g("Only an admin can solve a site check for the scraper","error");return}if(!n&&typeof((F=window.__HOME_DESKTOP__)==null?void 0:F.solveSiteCheck)=="function"){el({site:e,url:t,reason:s,onSolved:a});return}$e();const r=document.createElement("div");r.id=Ln,r.className="modal open site-assist-modal",r.innerHTML=`
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>Solve ${Ae(e)}'s check here</h2>
                <button class="modal-close" data-act="close" title="Close">×</button>
            </div>
            <div class="site-assist-body">
                <p class="site-assist-intro">
                    ${s==="expired"?`${Ae(e)}'s verification cookies ran out, so its work is on hold.`:`${Ae(e)} wants a person to pass its check before the scraper may continue.`}
                    Below is the scraper's own browser on the server. Complete the check in it, the way you would
                    in your browser (drag, click, type). When ${Ae(e)} accepts it, the scraper keeps the cookies and
                    every waiting download or check resumes by itself.
                </p>
                <div class="site-assist-status" id="site-assist-status" data-status="connecting">Connecting…</div>
                <div class="site-assist-stage" id="site-assist-stage">
                    <canvas id="site-assist-canvas" width="1024" height="720" tabindex="0" aria-label="${Ae(e)} in the scraper's browser"></canvas>
                    <div class="site-assist-overlay" id="site-assist-overlay">Waiting for the first picture…</div>
                </div>
                <div class="site-assist-hint">
                    Click the picture first so your keyboard goes to it. Escape closes this window.
                    Not working? <a href="#" data-act="paste">Paste cookies from your own browser</a> instead,
                    or <a href="#" data-act="open">open ${Ae(e)}</a> yourself.
                </div>
            </div>
            <div class="site-assist-footer">
                <button type="button" class="btn btn-secondary" data-act="close">Close</button>
            </div>
        </div>
    `,document.body.appendChild(r);const i=r.querySelector("#site-assist-canvas"),l=i.getContext("2d"),c=r.querySelector("#site-assist-status"),d=r.querySelector("#site-assist-overlay"),p=(h,y)=>{c.dataset.status=h,c.textContent=y||""},u=Ct(Gi,{auth:{token:w.getToken()},reconnection:!0,reconnectionAttempts:3,reconnectionDelay:1e3});let m=!1,k=!1,v=!1;const b=new Image;let E=null;b.onload=()=>{if((i.width!==b.naturalWidth||i.height!==b.naturalHeight)&&(i.width=b.naturalWidth,i.height=b.naturalHeight),l.drawImage(b,0,0),v||(v=!0,k||(d.hidden=!0)),E){const h=E;E=null,b.src=h}},b.onerror=()=>{E=null},u.on("connect",()=>{p("connecting",`Opening ${e} in the scraper's browser…`),u.emit("assist:start",{site:e},h=>{(!h||!h.ok)&&(p("error",(h==null?void 0:h.error)||"The check could not be opened"),d.textContent=(h==null?void 0:h.error)||"The check could not be opened",d.hidden=!1)})}),u.on("connect_error",h=>{p("error",`Not connected: ${h.message}`),d.textContent=`Not connected: ${h.message}`,d.hidden=!1}),u.on("assist:state",h=>{!h||h.site!==e||(h.status==="streaming"&&(m=!0,v&&(d.hidden=!0)),p(h.status,h.message),h.status==="solved"?(m=!1,g(`${e}: check passed, waiting work resumes`,"success"),typeof a=="function"&&a(),setTimeout($e,2500)):h.status==="ended"?(m=!1,k=!0,d.textContent=h.message||"The window was closed.",d.hidden=!1,h.reason!=="solved"&&p("ended",h.message)):h.status==="error"&&(d.textContent=h.message,d.hidden=!1))}),u.on("assist:frame",h=>{if(!h||h.site!==e||k)return;const y=`data:image/jpeg;base64,${h.data}`;b.complete&&!E?b.src=y:E=y,m||(m=!0)});const $=h=>{const y=i.getBoundingClientRect(),L=(h.clientX-y.left)*(i.width/y.width),B=(h.clientY-y.top)*(i.height/y.height);return{x:Math.round(L),y:Math.round(B)}},C=h=>{m&&!k&&u.emit("assist:input",{site:e,...h})};let I=null;const q=()=>{I&&(C(I),I=null)};i.addEventListener("pointerdown",h=>{h.preventDefault(),i.focus(),i.setPointerCapture(h.pointerId);const{x:y,y:L}=$(h);C({type:"mousedown",x:y,y:L,button:$a[h.button]||"left",buttons:h.buttons,clickCount:1,modifiers:vt(h)})}),i.addEventListener("pointermove",h=>{const{x:y,y:L}=$(h),B=!I;I={type:"mousemove",x:y,y:L,button:h.buttons&1?"left":h.buttons&2?"right":"none",buttons:h.buttons,modifiers:vt(h)},B&&requestAnimationFrame(q)}),i.addEventListener("pointerup",h=>{h.preventDefault(),q();const{x:y,y:L}=$(h);C({type:"mouseup",x:y,y:L,button:$a[h.button]||"left",buttons:h.buttons,clickCount:1,modifiers:vt(h)});try{i.releasePointerCapture(h.pointerId)}catch{}}),i.addEventListener("pointercancel",h=>{const{x:y,y:L}=$(h);C({type:"mouseup",x:y,y:L,button:"left",buttons:0,clickCount:1})}),i.addEventListener("wheel",h=>{h.preventDefault();const{x:y,y:L}=$(h);C({type:"wheel",x:y,y:L,deltaX:h.deltaX,deltaY:h.deltaY,modifiers:vt(h)})},{passive:!1}),i.addEventListener("contextmenu",h=>h.preventDefault());const T=h=>{if(!Ve||Ve.modal!==r)return;if(h.key==="Escape"){h.type==="keydown"&&$e();return}if(document.activeElement!==i)return;h.preventDefault(),h.stopPropagation();const y=h.key.length===1&&!h.ctrlKey&&!h.metaKey;C({type:h.type,key:h.key,code:h.code,keyCode:h.keyCode,text:y?h.key:void 0,modifiers:vt(h)})};document.addEventListener("keydown",T,!0),document.addEventListener("keyup",T,!0),r.querySelector(".modal-overlay").addEventListener("click",$e),r.querySelectorAll('[data-act="close"]').forEach(h=>h.addEventListener("click",$e)),r.querySelector('[data-act="paste"]').addEventListener("click",h=>{h.preventDefault(),$e(),_t({site:e,url:t,stale:s==="expired"||s==="rejected"})}),r.querySelector('[data-act="open"]').addEventListener("click",h=>{h.preventDefault(),us(e,t)}),Ve={site:e,socket:u,modal:r,onKey:T},i.focus()}const In="site-cookie-modal",ea=new Set;function ge(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function us(e,t){window.open(t||`https://${e}/`,"_blank","noopener")}function ot(){const e=document.getElementById(In);e&&e.remove(),document.removeEventListener("keydown",Tn)}function Tn(e){e.key==="Escape"&&ot()}function tl(e,t){var n;const s=((n=t.session)==null?void 0:n.cookieCount)??0,a=t.probe;return a&&a.ok?{kind:"ok",html:`<strong>${ge(e)} accepted the cookies.</strong> ${s} saved; downloads and checks that were
                   waiting for this site resume by themselves (see the <a href="#/queue">Task Queue</a>).`}:a&&!a.ok&&a.error?{kind:"warn",html:`<strong>Saved ${s} cookie${s===1?"":"s"}, but the server could not load ${ge(e)} to test them.</strong>
                   ${ge(a.error)}. Retry a download to find out whether they work.`}:a&&!a.ok?{kind:"warn",html:`<strong>Saved ${s} cookie${s===1?"":"s"}, but ${ge(e)} still shows its check to the server.</strong>
                   Usually one of: the check was done on a different network than the server (the cookie can be tied to the
                   IP address), or in a different browser than the identity filled in above. Complete the check again from a
                   device on the server's network, export the cookies right away, make sure the identity is that browser's,
                   and paste again.${a.error?`<br><small>${ge(a.error)}</small>`:""}`}:{kind:"ok",html:`<strong>Saved ${s} cookie${s===1?"":"s"}.</strong> The site could not be tested right now; retry your download to find out.`}}function _t({site:e,url:t,stale:s=!1,onImported:a}={}){if(!e)return;if(!ee.isAdmin){g("Only an admin can hand site cookies to the scraper","error");return}ot();const n=navigator.userAgent||"",r=document.createElement("div");r.id=In,r.className="modal open site-cookie-modal",r.innerHTML=`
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
    `,document.body.appendChild(r),document.addEventListener("keydown",Tn);const i=r.querySelector("#site-cookie-input"),l=r.querySelector("#site-cookie-ua"),c=r.querySelector("#site-cookie-result"),d=r.querySelector('[data-act="save"]'),p=(m,k)=>{c.className=`site-cookie-result ${m}`,c.innerHTML=k,c.hidden=!1};r.querySelector(".modal-overlay").addEventListener("click",ot),r.querySelectorAll('[data-act="close"]').forEach(m=>m.addEventListener("click",ot)),r.querySelector('[data-act="open"]').addEventListener("click",()=>us(e,t)),r.querySelector('[data-act="assist"]').addEventListener("click",()=>{ot(),Bt({site:e,url:t,reason:s?"rejected":"check",onSolved:a})});let u=!1;d.addEventListener("click",async()=>{var k;if(u)return;const m=i.value.trim();if(!m){p("error","Paste the cookies first."),i.focus();return}u=!0,d.disabled=!0,d.textContent="Saving & testing…",c.hidden=!0;try{const v=await w.importSiteSession(e,m,l.value.trim()),{kind:b,html:E}=tl(e,v),$=v.ignored||{},C=[];$.foreign&&C.push(`${$.foreign} for other sites`),$.expired&&C.push(`${$.expired} already expired`),$.invalid&&C.push(`${$.invalid} unreadable`),p(b,E+(C.length?`<br><small>Skipped: ${C.join(", ")}.</small>`:"")),i.value="",typeof a=="function"&&a(v),(k=v.probe)!=null&&k.ok&&(g(`${e}: cookies accepted, checks resume`,"success"),setTimeout(ot,2500))}catch(v){p("error",ge(v.message||"Import failed"))}finally{u=!1,d.disabled=!1,d.textContent="Save & test"}}),i.focus()}const Ea="site-challenge-banners",ps=new Map;function sl(e){const t=`<strong>${ge(e.site)}</strong>`,s=" Its downloads and update checks wait in the queue and resume by themselves once the check is passed.";return e.reason==="expired"?`${t}'s verification cookies expired.${s}`:e.sessionStale?`${t} no longer accepts the cookies handed over earlier.${s}`:`${t} is asking for a human verification check.${s}`}function al(e){var r,i,l,c;const t=ee.isAdmin,s=document.createElement("div");s.className="site-challenge-banner",s.dataset.site=e.site;const a=e.waiting?` <span class="site-challenge-waiting">${e.waiting} task${e.waiting===1?"":"s"} waiting</span>`:"",n=t&&(e.reason==="expired"||e.sessionStale);return s.innerHTML=`
        <div class="site-challenge-text">${sl(e)}${t?"":" Ask an admin to pass it."}${a}</div>
        <div class="site-challenge-actions">
            ${n?'<button class="btn btn-secondary btn-sm" data-act="verify" title="Load the site with the cookies already saved; if it serves pages, work resumes without solving anything">Try the saved cookies</button>':""}
            ${t?'<button class="btn btn-primary btn-sm" data-act="assist">Solve it here</button>':""}
            ${t?'<button class="btn btn-secondary btn-sm" data-act="import" title="Complete the check in your own browser and paste its cookies">Paste cookies</button>':`<button class="btn btn-primary btn-sm" data-act="open">Open ${ge(e.site)}</button>`}
            <button class="btn btn-secondary btn-sm" data-act="retry" title="Resume without solving. Only works if the site stopped asking.">Retry anyway</button>
            <button class="site-challenge-close" data-act="close" title="Hide">×</button>
        </div>
    `,(r=s.querySelector('[data-act="assist"]'))==null||r.addEventListener("click",()=>{Bt({site:e.site,url:e.url,reason:e.reason||(e.sessionStale?"rejected":"check")})}),(i=s.querySelector('[data-act="verify"]'))==null||i.addEventListener("click",async d=>{const p=d.currentTarget;p.disabled=!0,p.textContent="Trying…";try{const{probe:u}=await w.verifySiteSession(e.site);if(u!=null&&u.ok){g(`${e.site}: the saved cookies still work, waiting work resumes`,"success"),An(e.site);return}g(u!=null&&u.blocked?`${e.site} showed its check again; solve it to continue`:`Could not test the cookies: ${(u==null?void 0:u.error)||"the site could not be loaded"}`,"error")}catch(u){g(`Failed: ${u.message}`,"error")}p.disabled=!1,p.textContent="Try the saved cookies"}),(l=s.querySelector('[data-act="open"]'))==null||l.addEventListener("click",()=>us(e.site,e.url)),(c=s.querySelector('[data-act="import"]'))==null||c.addEventListener("click",()=>{_t({site:e.site,url:e.url,stale:!!e.sessionStale||e.reason==="expired"})}),s.querySelector('[data-act="retry"]').addEventListener("click",async()=>{try{await w.clearSiteChallenge(e.site),g(`${e.site}: waiting work resumes. If the puzzle comes back, solve it instead.`,"info")}catch(d){g("Failed: "+d.message,"error")}ps.delete(e.site),rs()}),s.querySelector('[data-act="close"]').addEventListener("click",()=>{ea.add(e.site),rs()}),s}function rs(){let e=document.getElementById(Ea);const t=[...ps.values()].filter(s=>!ea.has(s.site));if(t.length===0){e&&e.remove();return}e||(e=document.createElement("div"),e.id=Ea,e.className="site-challenge-banners",document.body.appendChild(e)),e.replaceChildren(...t.map(al))}function Sa(e){!e||!e.site||(ps.set(e.site,e),rs())}function An(e){ps.delete(e),rs()}async function nl(){K.on("site:challenge",e=>{ea.delete(e.site),Sa(e)}),K.on("site:challenge-cleared",({site:e})=>An(e));try{const e=await w.getSiteStatus();for(const t of e.challenges||[])Sa(t)}catch{}}let j={downloads:{},torrents:[],imports:[],queueTasks:[],historyTasks:[],autoCheck:null,loading:!0,showEmptyChecks:!1,collapsed:{torrents:!1,imports:!1,active:!1,scheduled:!1,completed:!1,history:!0}},Gt=null,le={};function ta(e){if(!e)return"Never";const t=Date.now()-new Date(e).getTime(),s=Math.floor(t/6e4);if(s<1)return"Just now";if(s<60)return`${s}m ago`;const a=Math.floor(s/60);return a<24?`${a}h ${s%60}m ago`:`${Math.floor(a/24)}d ago`}function rl(e){if(!e)return"Not scheduled";const t=new Date(e).getTime()-Date.now();if(t<=0)return"Running now...";const s=Math.floor(t/6e4);if(s<60)return`in ${s}m`;const a=Math.floor(s/60),n=s%60;if(a<24)return`in ${a}h ${n}m`;const r=Math.floor(a/24),i=a%24;return`in ${r}d ${i}h`}function Mn(e){switch(e){case"download":return f("download");case"scrape":return f("search");case"scan":return f("folder");default:return f("settings")}}function sa(e){switch(e){case"running":return"var(--color-success)";case"queued":case"pending":case"waiting":return"var(--color-warning)";case"paused":return"var(--color-info)";case"complete":return"var(--color-success)";case"error":case"failed":case"cancelled":return"var(--color-error)";default:return"var(--text-secondary)"}}function aa(e){switch(e){case"running":return"● Running";case"queued":case"pending":return"◌ Queued";case"waiting":return"⏳ Waiting for site";case"paused":return"❚❚ Paused";case"complete":return"✓ Complete";case"error":case"failed":return"✗ Failed";case"cancelled":return"✗ Cancelled";default:return e}}function ol(e){return!e||e==="default"?"Default (6h)":e==="daily"?"Daily":e==="weekly"?"Weekly":e}function il(){const e=j.autoCheck;return e?`
    <div class="queue-inline-header">
      <span class="text-muted">${e.enabledCount} monitored · Last: ${ta(e.lastRun)}</span>
      <button class="btn btn-sm btn-primary" id="run-autocheck-btn">${f("play")} Run All Now</button>
    </div>
  `:""}function ll(e){const t=e.nextCheck?rl(e.nextCheck):"Not set",s=e.nextCheck&&new Date(e.nextCheck)<=new Date;return`
    <div class="queue-card scheduled-manga-card ${s?"due":""}" data-manga-id="${e.id}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${f("book-open")}</span>
          <div>
            <div class="task-title">${e.title}</div>
            <div class="task-status" style="color: var(--text-secondary)">
              ${ol(e.schedule)}${e.schedule==="weekly"&&e.day?` · ${e.day.charAt(0).toUpperCase()+e.day.slice(1)}`:""}${(e.schedule==="daily"||e.schedule==="weekly")&&e.time?` · ${e.time}`:""}
            </div>
          </div>
        </div>
        <div class="schedule-next-info">
          <span class="${s?"text-success":""}">${s?`${f("alarm-clock")} Due now`:t}</span>
        </div>
      </div>
    </div>
  `}function ie(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function cl(e){const t=e.challenge||{},s=ie(e.waitingFor||t.site||e.site||"the site"),a=ie(t.url||`https://${e.waitingFor||t.site||e.site}/`),n=ee.isAdmin,r=t.reason||(t.sessionStale?"rejected":"check");return`
    <div class="task-challenge task-waiting">
      <span>${r==="expired"?`${s}'s verification cookies expired. Solve its check again; this download continues where it stopped.`:t.sessionStale?`${s} no longer accepts the saved cookies. Solve its check again; this download continues where it stopped.`:`${s} wants a human verification check. Once it is passed, this download continues where it stopped.`}${n?"":" (An admin has to pass it.)"}</span>
      ${n?`<button class="btn btn-sm btn-primary" data-action="solve" data-site="${s}" data-url="${a}" data-reason="${r}">Solve it here</button>`:""}
      ${n?`<button class="btn btn-sm btn-secondary" data-action="import-cookies" data-site="${s}" data-url="${a}" data-stale="${t.sessionStale||r==="expired"?"1":""}">Paste cookies</button>`:`<button class="btn btn-sm btn-secondary" data-action="open-site" data-site="${s}" data-url="${a}">Open ${s}</button>`}
    </div>`}function Ca(e,t){const s=t.total>0?Math.round(t.completed/t.total*100):0,a=t.status==="waiting",n=t.status==="running"||t.status==="queued"||a,r=t.status==="paused",i=(t.errors||[]).filter(d=>!d.waiting),l=i.length>0,c=!n&&!r&&l&&(t.chapterUrls||[]).length>0;return`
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
        ${l?`
          <div class="task-errors">${f("triangle-alert")} ${i.length} error(s)</div>
          <ul class="task-error-list">${i.slice(0,5).map(d=>`<li>${typeof d.chapter=="number"?`Ch. ${d.chapter}: `:""}${ie(d.error)}</li>`).join("")}</ul>`:""}
        ${a?cl(t):c?`
          <div class="task-challenge">
            <button class="btn btn-sm btn-secondary" data-action="retry" data-task="${e}">Retry failed chapters</button>
          </div>`:""}
      </div>
    </div>
  `}function dl(e){switch(e.status){case"downloading":return/paused|stopped/i.test(e.state||"")?"Paused":/queued|metaDL|checking/i.test(e.state||"")?"Waiting":"Downloading";case"grabbing":return"Fetching the release for qBittorrent";case"completed":return e.autoImport?"Downloaded, importing soon":"Downloaded";case"importing":return"Importing";case"imported":return"Imported";case"failed":return"Failed";case"removed":return"Removed from qBittorrent";default:return e.status}}function ul(e){return e.status==="imported"?"var(--success)":e.status==="failed"||e.status==="removed"?"var(--error)":e.status==="importing"||e.status==="completed"||e.status==="grabbing"?"var(--warning)":"var(--text-secondary)"}function pl(e){return!e||e<=0||e>=864e4?"":e<60?`${e}s`:e<3600?`${Math.round(e/60)}m`:`${Math.floor(e/3600)}h ${Math.round(e%3600/60)}m`}function hl(e){var d,p,u,m;const t=Math.round((e.progress||0)*100),s=e.status==="downloading",a=s&&/paused|stopped/i.test(e.state||""),n=["completed","failed","imported"].includes(e.status)&&(e.progress||0)>=1,r=e.bookmarkId?`<a href="#/manga/${ie(e.bookmarkId)}">open series</a>`:e.newSeriesTitle?`new series “${ie(e.newSeriesTitle)}”`:"",i=e.importResult,l=i?[(d=i.volumes)!=null&&d.length?`${i.volumes.length} volume${i.volumes.length===1?"":"s"} (${i.volumes.map(k=>k.name).join(", ")})`:"",(p=i.chapters)!=null&&p.length?`${i.chapters.length} chapter${i.chapters.length===1?"":"s"}`:"",(u=i.skipped)!=null&&u.length?`${i.skipped.length} skipped`:""].filter(Boolean).join(" · "):"",c=[Tt(e.size),s&&e.dlspeed?`${Tt(e.dlspeed)}/s`:"",s?pl(e.eta):"",e.indexer||""].filter(Boolean).join(" · ");return`
    <div class="queue-card task-card torrent-card" data-hash="${ie(e.hash)}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${f("download")}</span>
          <div>
            <div class="task-title" title="${ie(e.releaseTitle||e.name)}">${ie(e.name||e.releaseTitle)}</div>
            <div class="task-status" style="color: ${ul(e)}">${dl(e)}${r?` · ${r}`:""}</div>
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
        ${["imported","grabbing"].includes(e.status)?`<div class="task-current">${c}</div>`:`
        <div class="progress-bar-container">
          <div class="progress-bar" style="width: ${t}%"></div>
          <span class="progress-text">${t}%${c?` · ${c}`:""}</span>
        </div>`}
        ${l?`<div class="task-current">${f("check")} ${ie(l)}</div>`:""}
        ${(m=i==null?void 0:i.skipped)!=null&&m.length?`<ul class="task-error-list">${i.skipped.slice(0,4).map(k=>`<li>${ie(k)}</li>`).join("")}</ul>`:""}
        ${e.error?`<div class="task-errors">${f("triangle-alert")} ${ie(e.error)}</div>`:""}
      </div>
    </div>
  `}function ml(e){switch(e.status){case"queued":return"◌ Queued";case"running":return"● Importing";case"done":return"✓ Imported";case"failed":return"✗ Failed";default:return e.status}}function gl(e){return e.status==="done"?"var(--color-success)":e.status==="failed"?"var(--color-error)":"var(--color-warning)"}function fl(e){var l,c,d,p;const t=e.total||0,s=e.status==="done"?t:e.done||0,a=t>0?Math.round(s/t*100):e.status==="done"?100:0,n=e.summary,r=n?[(l=n.volumes)!=null&&l.length?`${n.volumes.length} volume${n.volumes.length===1?"":"s"} (${n.volumes.map(u=>u.name).join(", ")})`:"",(c=n.chapters)!=null&&c.length?`${n.chapters.length} chapter${n.chapters.length===1?"":"s"}`:"",(d=n.skipped)!=null&&d.length?`${n.skipped.length} skipped`:""].filter(Boolean).join(" · "):"",i=e.bookmarkId?`<a href="#/manga/${ie(e.bookmarkId)}">${ie(e.bookmarkTitle||"open series")}</a>`:e.bookmarkTitle?`new series “${ie(e.bookmarkTitle)}”`:"";return`
    <div class="queue-card task-card import-card" data-import-id="${ie(e.id)}">
      <div class="queue-card-header">
        <div class="task-info">
          <span class="task-icon">${f(e.path?"folder":"package")}</span>
          <div>
            <div class="task-title" title="${ie(e.path||e.title)}">${ie(e.title)}</div>
            <div class="task-status" style="color: ${gl(e)}">${ml(e)}${i?` · into ${i}`:""}</div>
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
  `}function vl(e){const t=e.data||{};return`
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
  `}function yl(e){const t=e.data||{},s=e.result||{};let a="";if(e.type==="scrape")s.newChaptersCount!==void 0&&s.newChaptersCount>0?(a=`<div class="task-subtext" style="color: var(--color-success); font-weight: bold;">Found ${s.newChaptersCount} new chapters</div>`,s.newChapters&&Array.isArray(s.newChapters)&&(a+=`<div class="task-details hidden" id="task-details-${e.id}" style="font-size: 0.85em; margin-top: 8px;">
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
  `}function bl(){var p;const e=Object.entries(j.downloads),t=e.filter(([,u])=>u.status!=="complete"),s=e.filter(([,u])=>u.status==="complete"),a=new Set(t.map(([,u])=>u.bookmarkId).filter(Boolean)),n=j.queueTasks.filter(u=>{var m;return!(u.type==="download"&&((m=u.data)!=null&&m.mangaId)&&a.has(u.data.mangaId))}),r=j.torrents.filter(u=>["downloading","completed","importing"].includes(u.status)),i=j.imports.filter(u=>u.status==="running"||u.status==="queued"),l=n.filter(u=>u.type!=="import"),c=t.length+l.length+r.length+i.length,d=((p=j.autoCheck)==null?void 0:p.schedules)||[];return`
    ${ve("manga")}
    <div class="container queue-container">
      <div class="queue-header">
        <h2>${f("list-checks")} Task Queue</h2>
        ${c>0?`<span class="queue-badge">${c} active</span>`:""}
      </div>

      ${j.torrents.length>0?`
        <div class="queue-section ${j.collapsed.torrents?"collapsed":""}">
          <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="torrents">
            <span class="collapse-icon">▼</span> Torrents (${r.length} active)
          </h3>
          <div class="queue-section-content">
            ${j.torrents.map(hl).join("")}
          </div>
        </div>
      `:""}

      ${j.imports.length>0?`
        <div class="queue-section ${j.collapsed.imports?"collapsed":""}">
          <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="imports">
            <span class="collapse-icon">▼</span> Imports (${i.length} active)
          </h3>
          <div class="queue-section-content">
            ${j.imports.map(fl).join("")}
          </div>
        </div>
      `:""}

      ${t.length>0||l.length>0?`
        <div class="queue-section ${j.collapsed.active?"collapsed":""}">
          <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="active">
            <span class="collapse-icon">▼</span> Active Tasks
          </h3>
          <div class="queue-section-content">
            ${t.map(([u,m])=>Ca(u,m)).join("")}
            ${l.map(u=>vl(u)).join("")}
          </div>
        </div>
      `:""}

      ${d.length>0?`
        <div class="queue-section ${j.collapsed.scheduled?"collapsed":""}">
          <div class="queue-section-header">
            <h3 class="queue-section-title queue-section-header-collapsible" data-toggle="scheduled">
              <span class="collapse-icon">▼</span> Scheduled Checks (${d.length})
            </h3>
            ${il()}
          </div>
          <div class="queue-section-content">
            ${d.map(u=>ll(u)).join("")}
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

      ${j.historyTasks&&j.historyTasks.length>0?(()=>{const u=v=>{if(v.type!=="scrape")return!1;const b=v.result||{};return(v.status==="complete"||v.status==="completed")&&(b.newChaptersCount===0||b.updated===!1)},m=j.historyTasks.filter(u).length,k=j.showEmptyChecks?j.historyTasks:j.historyTasks.filter(v=>!u(v));return`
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
                ${k.length>0?k.map(v=>yl(v)).join(""):`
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
  `}async function De(){try{const[e,t,s,a,n,r]=await Promise.all([w.getDownloads().catch(()=>({})),w.getQueueTasks().catch(()=>[]),w.getQueueHistory(50).catch(()=>[]),w.getAutoCheckStatus().catch(()=>null),w.getTorrentDownloads().catch(()=>({torrents:[]})),w.getImports().catch(()=>({imports:[]}))]);j.downloads=e||{},j.torrents=(n==null?void 0:n.torrents)||[],j.imports=(r==null?void 0:r.imports)||[],j.queueTasks=t||[],j.historyTasks=s||[],j.autoCheck=a,j.loading=!1}catch(e){console.error("[Queue] Failed to load data:",e),j.loading=!1}}function fe(){const e=document.getElementById("app");e&&(e.innerHTML=bl(),wl())}function wl(){je(),document.querySelectorAll("[data-toggle]").forEach(a=>{a.addEventListener("click",n=>{const r=a.dataset.toggle;j.collapsed[r]=!j.collapsed[r],fe()})});const e=document.getElementById("run-autocheck-btn");e&&e.addEventListener("click",async()=>{e.disabled=!0,e.innerHTML=`${f("loader",{spin:!0})} Running...`;try{g("Auto-check started...","info");const a=await w.runAutoCheck();g(`Check complete: ${a.checked} checked, ${a.updated} updated`,"success"),await De(),fe()}catch(a){g("Auto-check failed: "+a.message,"error"),e.disabled=!1,e.innerHTML=`${f("play")} Run Now`}});const t=document.getElementById("clear-history-btn");t&&t.addEventListener("click",async a=>{if(a.stopPropagation(),await re("Are you sure you want to clear the task history?",{danger:!0}))try{await w.clearQueueHistory(),g("History cleared","success"),await De(),fe()}catch(n){g(`Failed to clear history: ${n.message}`,"error")}});const s=document.getElementById("toggle-empty-checks-btn");s&&s.addEventListener("click",a=>{a.stopPropagation(),j.showEmptyChecks=!j.showEmptyChecks,fe()}),document.querySelectorAll(".scheduled-manga-card").forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.mangaId;n&&(window.location.hash=`#/manga/${n}`)})}),document.querySelectorAll(".torrent-card [data-taction]").forEach(a=>{a.addEventListener("click",async n=>{n.stopPropagation();const r=a.closest(".torrent-card").dataset.hash,i=j.torrents.find(c=>c.hash===r),l=a.dataset.taction;try{if(l==="pause")await w.pauseTorrent(r);else if(l==="resume")await w.resumeTorrent(r);else if(l==="review"){vn(i,{onImported:async()=>{await De(),fe()}});return}else if(l==="import")a.disabled=!0,a.textContent="Queued…",await w.importTorrent(r),g("Import queued; its progress shows under Imports","info");else if(l==="remove"){const c=i&&["imported","removed"].includes(i.status);let d=!1;if(!c){const p=await re(`Remove "${(i==null?void 0:i.name)||"this torrent"}" from qBittorrent and stop tracking it?`,{danger:!0,confirmText:"Remove",option:"Also delete its downloaded files from disk"});if(!p.ok)return;d=p.option}await w.removeTorrent(r,{deleteFiles:d,fromClient:!c}),g("Torrent removed","info")}await De(),fe()}catch(c){g(`Action failed: ${c.message}`,"error"),await De(),fe()}})}),document.querySelectorAll("[data-action]").forEach(a=>{a.addEventListener("click",async n=>{n.stopPropagation();const r=a.dataset.action,i=a.dataset.task;if(r==="open-site"){us(a.dataset.site,a.dataset.url);return}if(r==="import-cookies"){_t({site:a.dataset.site,url:a.dataset.url,stale:a.dataset.stale==="1"});return}if(r==="solve"){Bt({site:a.dataset.site,url:a.dataset.url,reason:a.dataset.reason});return}try{if(r==="pause")await w.pauseDownload(i),g("Download paused","info");else if(r==="resume")await w.resumeDownload(i),g("Download resumed","info");else if(r==="cancel")await re("Cancel this download?")&&(await w.cancelDownload(i),g("Download cancelled","info"));else if(r==="retry"){const l=await w.retryDownload(i);g(`Retrying ${l.chapters.length} chapter${l.chapters.length===1?"":"s"}`,"info")}await De(),fe()}catch(l){g(`Action failed: ${l.message}`,"error")}})}),document.querySelectorAll(".history-card").forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.historyId,r=document.getElementById(`task-details-${n}`);r&&r.classList.toggle("hidden")})})}async function kl(){j.loading=!0;const e=document.getElementById("app");e.innerHTML=`
    ${ve("manga")}
    <div class="container queue-container">
      <div class="queue-header"><h2>${f("list-checks")} Task Queue</h2></div>
      <div class="loading-spinner"></div>
    </div>
  `,je(),await De(),fe(),Gt=setInterval(async()=>{await De(),fe()},5e3),le.downloadProgress=t=>{t.taskId&&j.downloads[t.taskId]&&(Object.assign(j.downloads[t.taskId],t),fe())},le.downloadCompleted=t=>{De().then(fe)},le.queueUpdated=t=>{De().then(fe)},le.torrentUpdate=t=>{Array.isArray(t==null?void 0:t.torrents)&&(j.torrents=t.torrents,fe())},le.importProgress=t=>{if(!(t!=null&&t.id))return;const s=j.imports.findIndex(a=>a.id===t.id);s>=0?j.imports[s]=t:j.imports.unshift(t),fe()},K.on(te.IMPORT_PROGRESS,le.importProgress),K.on(te.DOWNLOAD_PROGRESS,le.downloadProgress),K.on(te.DOWNLOAD_COMPLETED,le.downloadCompleted),K.on(te.QUEUE_UPDATED,le.queueUpdated),K.on(te.TORRENT_UPDATE,le.torrentUpdate)}function $l(){Gt&&(clearInterval(Gt),Gt=null),le.downloadProgress&&K.off(te.DOWNLOAD_PROGRESS,le.downloadProgress),le.downloadCompleted&&K.off(te.DOWNLOAD_COMPLETED,le.downloadCompleted),le.queueUpdated&&K.off(te.QUEUE_UPDATED,le.queueUpdated),le.torrentUpdate&&K.off(te.TORRENT_UPDATE,le.torrentUpdate),le.importProgress&&K.off(te.IMPORT_PROGRESS,le.importProgress),le={}}const El={mount:kl,unmount:$l};function Ee(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Sl(e){if(!e)return"";const t=Math.floor((Date.now()-new Date(e).getTime())/6e4);if(t<1)return"just now";if(t<60)return`${t}m ago`;const s=Math.floor(t/60);return s<24?`${s}h ago`:`${Math.floor(s/24)}d ago`}class Cl{constructor(){this.container=null,this.scrapers=[],this.siteStatus={challenges:[],sessions:[]},this.onSiteStatusChange=null,this.currentQuery="",this.currentTarget="all",this.isSearching=!1,this.results=[],this.viewMode="main",this.browseScraper=null,this.browseQuery="",this.browseSort="popular",this.browsePage=1,this.browseTotalPages=1,this.isBrowsing=!1,this.browseResults=[],this.previewInfo=null,this.previewImages=[],this.previewIndex=0,this.infoAbortController=null}async mount(t){this.container=document.getElementById("app"),document.body.className="scrapers-mode";const s=new URLSearchParams(window.location.hash.split("?")[1]||""),a=s.get("browse"),n=s.get("q");a&&(this.browseScraper=a,this.viewMode="browse",this.browseQuery=n||"",this.browsePage=1,this.browseResults=[],this.browseTotalPages=1),this.updateView(),this.onSiteStatusChange=()=>this.loadSiteStatus(),K.on(te.SITE_SESSION,this.onSiteStatusChange),K.on(te.SITE_CHALLENGE,this.onSiteStatusChange),K.on(te.SITE_CHALLENGE_CLEARED,this.onSiteStatusChange),await this.loadScrapers(),this.viewMode==="browse"&&this.browseScraper?(a&&(this.startBrowse(a,{query:n||null}),this.updateView()),this.performBrowse()):n&&(this.currentQuery=n,this.updateView(),this.performSearch())}unmount(){this.infoAbortController&&(this.infoAbortController.abort(),this.infoAbortController=null),this.onSiteStatusChange&&(K.off(te.SITE_SESSION,this.onSiteStatusChange),K.off(te.SITE_CHALLENGE,this.onSiteStatusChange),K.off(te.SITE_CHALLENGE_CLEARED,this.onSiteStatusChange),this.onSiteStatusChange=null),this.container.innerHTML="",document.body.className=""}async loadScrapers(){try{const[t,s]=await Promise.all([w.get("/scrapers/list"),w.getSiteStatus().catch(()=>({challenges:[],sessions:[]}))]);this.siteStatus=s||{challenges:[],sessions:[]},t.success&&(this.scrapers=t.scrapers,this.updateView())}catch(t){console.error("Failed to load scrapers",t)}}async loadSiteStatus(){try{this.siteStatus=await w.getSiteStatus()}catch{return}document.getElementById("scraper-cards-list")&&(this.renderScraperList(),this.bindCardEvents())}sessionFor(t){return(this.siteStatus.sessions||[]).find(s=>s.site===t)||null}browseConfig(t=this.browseScraper){const s=this.scrapers.find(n=>n.name===t),a=s&&s.browseOptions;return{sorts:a&&a.sorts&&a.sorts.length?a.sorts:[{value:"popular",label:"Popular"}],defaultSort:a&&a.defaultSort||"popular",defaultQuery:a&&a.defaultQuery||"",queryLabel:a&&a.queryLabel||"Search",queryPlaceholder:a&&a.queryPlaceholder||"Optional: title to search for"}}startBrowse(t,{query:s=null,sort:a=null}={}){const n=this.browseConfig(t);this.browseScraper=t,this.viewMode="browse",this.browseQuery=s??n.defaultQuery,this.browseSort=a&&n.sorts.some(r=>r.value===a)?a:n.defaultSort,this.browsePage=1,this.browseResults=[],this.browseTotalPages=1}challengeFor(t){return(this.siteStatus.challenges||[]).find(s=>s.site===t)||null}renderSessionRow(t){if(!t.supportsSession)return"";const s=this.sessionFor(t.name),a=this.challengeFor(t.name);let n;if(s&&s.stale)n=`<span class="capability-pill capability-soon" title="${Ee(s.staleReason||"The site showed its check again")}">${f("triangle-alert")} Rejected, solve again</span>`;else if(s&&s.cookieCount===0)n=`<span class="capability-pill capability-soon" title="Every saved cookie has expired">${f("triangle-alert")} Expired, solve again</span>`;else if(s){const r=Sl(s.updatedAt||s.importedAt),i=ee.isAdmin?`${(s.cookieNames||[]).join(", ")}${s.userAgent?`
${s.userAgent}`:""}`:"";n=`<span class="capability-pill capability-yes" title="${Ee(i)}">✓ ${s.cookieCount} cookie${s.cookieCount===1?"":"s"}${r?` · ${r}`:""}</span>`}else a?n=`<span class="capability-pill capability-soon">${f("triangle-alert")} Check pending</span>`:n='<span class="capability-pill capability-no">None</span>';return`
      <div class="capability-row">
        <span class="capability-label" title="Cookies from a browser that completed the site's human check">${f("lock-open")} Session</span>
        <span class="scraper-session-cell">
          ${n}
          ${s&&ee.isAdmin?`<button type="button" class="scraper-session-forget" data-scraper="${Ee(t.name)}" title="Forget these cookies">Forget</button>`:""}
        </span>
      </div>`}bindCardEvents(){document.querySelectorAll(".scraper-search-card-btn").forEach(t=>{t.addEventListener("click",s=>{const a=s.currentTarget.dataset.scraper;this.currentTarget=a;const n=document.getElementById("scraper-query");n&&(this.currentQuery=n.value.trim()),this.updateView();const r=document.getElementById("scraper-query");r&&(r.focus(),window.scrollTo({top:0,behavior:"smooth"}),this.currentQuery&&this.performSearch())})}),document.querySelectorAll(".scraper-browse-card-btn").forEach(t=>{t.addEventListener("click",s=>{this.startBrowse(s.currentTarget.dataset.scraper),this.updateView(),this.performBrowse()})}),document.querySelectorAll(".scraper-session-card-btn").forEach(t=>{t.addEventListener("click",s=>{const a=s.currentTarget.dataset.scraper,n=this.challengeFor(a),r=this.sessionFor(a),i=!!r&&(r.stale||r.cookieCount===0);_t({site:a,url:n==null?void 0:n.url,stale:i,onImported:()=>this.loadSiteStatus()})})}),document.querySelectorAll(".scraper-session-solve-btn").forEach(t=>{t.addEventListener("click",s=>{const a=s.currentTarget.dataset.scraper,n=this.challengeFor(a),r=this.sessionFor(a),i=(n==null?void 0:n.reason)||(r&&(r.stale||r.cookieCount===0)?"rejected":"check");Bt({site:a,url:n==null?void 0:n.url,reason:i,onSolved:()=>this.loadSiteStatus()})})}),document.querySelectorAll(".scraper-session-forget").forEach(t=>{t.addEventListener("click",async s=>{const a=s.currentTarget.dataset.scraper;if(await re(`Forget the saved ${a} cookies? The scraper goes back to its own identity.`,{danger:!0}))try{(await w.forgetSiteSession(a)).purged===null?g(`${a}: cookies forgotten, but they may stay in the scraper browser until it restarts`,"warning"):g(`${a}: saved cookies forgotten`,"info"),await this.loadSiteStatus()}catch(n){g(`Failed: ${n.message}`,"error")}})})}updateView(){this.render(),this.renderScraperList(),(this.results.length>0||this.isSearching)&&this.renderResults(),this.bindEvents()}render(){this.container.innerHTML=`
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
                ${ee.canDownload?`<button type="button" class="btn btn-secondary" id="torrent-search-btn" title="Search the torrent indexers (Prowlarr) for volume releases">${f("package")} Volumes</button>`:""}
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
            <label>${Ee(this.browseConfig().queryLabel)}</label>
            <input type="text" id="browse-query" class="browse-input" value="${Ee(this.browseQuery)}" placeholder="${Ee(this.browseConfig().queryPlaceholder)}">
          </div>
          <div class="browse-form-group" style="min-width: 150px;">
            <label>Sort By</label>
            <select id="browse-sort" class="browse-select">
              ${this.browseConfig().sorts.map(t=>`<option value="${Ee(t.value)}" ${this.browseSort===t.value?"selected":""}>${Ee(t.label)}</option>`).join("")}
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
    `,je()}renderScraperList(){const t=document.getElementById("scraper-cards-list");if(!t)return;if(this.scrapers.length===0){t.innerHTML=`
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
            ${n.supportsSession&&ee.isAdmin?`
            <button
              class="btn btn-secondary scraper-session-solve-btn"
              data-scraper="${Ee(n.name)}"
              title="Pass ${Ee(n.name)}'s human check inside the scraper's own browser"
            >${f("lock-open")} Solve check</button>
            <button
              class="btn btn-secondary scraper-session-card-btn"
              data-scraper="${Ee(n.name)}"
              title="Hand over cookies from a browser that completed ${Ee(n.name)}'s human check"
            >Cookies</button>`:""}
          </div>

        </div>
      `);t.innerHTML=a.join("")}getDomainIcon(t){const s=t.toLowerCase();return s.includes("comix")?f("library"):s.includes("mangahere")?f("book-open"):s.includes("nhentai")?f("shield-alert"):s.includes("chained")?f("link"):f("globe")}bindEvents(){const t=document.getElementById("scraper-search-form");t&&t.addEventListener("submit",k=>{k.preventDefault();const v=document.getElementById("scraper-query");v&&v.value.trim()&&(this.currentQuery=v.value.trim(),this.performSearch())});const s=document.getElementById("torrent-search-btn");s&&s.addEventListener("click",async()=>{var b;const k=(((b=document.getElementById("scraper-query"))==null?void 0:b.value)||"").trim();let v=[];try{const E=await w.getBookmarks();v=(Array.isArray(E)?E:E.bookmarks||[]).map($=>({id:$.id,title:$.title,alias:$.alias})).sort(($,C)=>($.alias||$.title).localeCompare(C.alias||C.title))}catch{}mn({query:k,library:v})});const a=document.getElementById("clear-target-btn");a&&a.addEventListener("click",()=>{this.currentTarget="all",this.updateView();const k=document.getElementById("scraper-query");k&&k.focus()}),this.bindCardEvents();const n=document.getElementById("exit-browse-btn");n&&n.addEventListener("click",()=>{this.viewMode="main",this.updateView()});const r=document.getElementById("browse-apply-btn");r&&r.addEventListener("click",()=>{this.browseQuery=document.getElementById("browse-query").value.trim(),this.browseSort=document.getElementById("browse-sort").value,this.browsePage=1,this.browseResults=[],this.performBrowse()});const i=document.getElementById("browse-refresh-btn");i&&i.addEventListener("click",()=>{this.browseQuery=document.getElementById("browse-query").value.trim(),this.browseSort=document.getElementById("browse-sort").value,this.browsePage=1,this.browseResults=[],this.performBrowse(!1,!0)});const l=document.getElementById("browse-query");l&&l.addEventListener("keypress",k=>{k.key==="Enter"&&r.click()});const c=document.getElementById("browse-load-more-btn");c&&c.addEventListener("click",()=>{!this.isBrowsing&&this.browsePage<this.browseTotalPages&&(this.browsePage++,this.performBrowse(!0))});const d=document.getElementById("preview-close-btn");d&&d.addEventListener("click",()=>{this.infoAbortController&&(this.infoAbortController.abort(),this.infoAbortController=null),document.getElementById("preview-info-modal").style.display="none"});const p=document.getElementById("preview-add-btn");p&&p.addEventListener("click",()=>{this.previewInfo&&this.previewInfo.url&&this.openAddModal(this.previewInfo.url,p)});const u=document.getElementById("preview-read-btn");u&&u.addEventListener("click",()=>{u.disabled||(this.infoAbortController&&(this.infoAbortController.abort(),this.infoAbortController=null),this.openTempReader())});const m=document.getElementById("temp-reader-close");m&&m.addEventListener("click",()=>{document.getElementById("temp-reader-overlay").style.display="none"})}async performSearch(){const t=document.getElementById("scraper-results-container"),s=document.getElementById("scraper-search-btn");if(!t||!s)return;this.isSearching=!0,t.style.display="block",s.textContent="Searching...",s.disabled=!0;const a=this.currentTarget==="all"?"all sites":this.currentTarget;t.innerHTML=`
      <div class="loading-state" style="margin-top: 2rem;">
        <div class="spinner"></div>
        <p>Searching ${a} for "${this.currentQuery}"...</p>
        <p class="subtitle">This may take a minute...</p>
      </div>
    `;try{const n=await w.get(`/scrapers/search?q=${encodeURIComponent(this.currentQuery)}&scraper=${encodeURIComponent(this.currentTarget)}`);if(n.success)this.results=n.results||[],this.renderResults();else throw new Error(n.error||"Failed to search scrapers")}catch(n){console.error("Search error",n),t.innerHTML=`<div class="error-state" style="margin-top: 2rem;">Failed to perform search: ${n.message}</div>`}finally{this.isSearching=!1,s.textContent="Search",s.disabled=!1}}renderResults(){const t=document.getElementById("scraper-results-container");if(!t)return;if(this.results.length===0){t.innerHTML=`
        <div class="empty-state" style="margin-top: 2rem;">
          <div class="empty-icon">${f("search-x")}</div>
          <p>No results found for "${this.currentQuery}".</p>
        </div>
      `;return}let s='<div class="library-grid" style="margin-top: 2rem;">';this.results.forEach(a=>{const n=a.cover||"";let r="";n.startsWith("/covers/")?r=n:n&&(r=`/api/scrapers/proxy-cover?url=${encodeURIComponent(n)}`);const i=r?Be(r,"Cover",{kind:"series",self:!0}):be("series");s+=`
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
      `}),s+="</div>",t.innerHTML=s,setTimeout(()=>{document.querySelectorAll(".scraper-result-card").forEach(a=>{a.addEventListener("click",n=>{n.target.closest(".add-from-search-btn")||window.open(a.dataset.url,"_blank")})}),document.querySelectorAll(".add-from-search-btn").forEach(a=>{a.addEventListener("click",n=>{n.stopPropagation();const r=n.target.dataset.url;this.openAddModal(r,n.target)})})},100)}async _addToLibraryAndWait(t){const s=await w.addBookmark(t);if(!s.jobId)throw new Error("No job ID returned");return new Promise((a,n)=>{const r=setInterval(async()=>{try{const l=(await w.getQueueHistory(20)).find(c=>c.id===s.jobId);l&&(l.status==="completed"?(clearInterval(r),l.result&&l.result.bookmark?a(l.result.bookmark):n(new Error("Job completed but returned no bookmark"))):l.status==="failed"&&(clearInterval(r),n(new Error(l.error))))}catch{}},1e3)})}async openAddModal(t,s){const a=s?s.textContent:"+ Add to Library";s&&(s.textContent="Adding...");try{const n=await this._addToLibraryAndWait(t);document.getElementById("preview-info-modal").style.display="none",window.location.hash=`#/manga/${n.id}`}catch(n){g("Error adding manga: "+n.message,"error")}finally{s&&(s.textContent=a)}}async performBrowse(t=!1,s=!1){const a=document.getElementById("browse-results-container"),n=document.getElementById("browse-load-more-btn"),r=document.getElementById("browse-loading-indicator"),i=document.getElementById("browse-pagination");if(a){this.isBrowsing=!0,t?(n.style.display="none",r.style.display="block",document.getElementById("browse-loading-page").textContent=this.browsePage):(a.innerHTML=`
        <div class="loading-state" style="grid-column: 1/-1; margin-top: 2rem;">
          <div class="spinner"></div>
          <p>Browsing ${this.browseScraper}...</p>
        </div>
      `,i.style.display="none");try{let l=`/scrapers/browse?scraper=${encodeURIComponent(this.browseScraper)}&q=${encodeURIComponent(this.browseQuery)}&sort=${encodeURIComponent(this.browseSort)}&page=${this.browsePage}`;s&&(l+="&refresh=true");const c=await w.get(l);if(c.success)t?this.browseResults=[...this.browseResults,...c.results||[]]:this.browseResults=c.results||[],this.browseTotalPages=c.totalPages||1,this.renderBrowseResults(t);else throw new Error(c.error||"Failed to browse")}catch(l){console.error("Browse error",l),t?g("Failed to load more results: "+l.message,"error"):a.innerHTML=`<div class="error-state" style="grid-column: 1/-1; margin-top: 2rem;">Failed to load browse results: ${l.message}</div>`}finally{this.isBrowsing=!1,t&&(n.style.display="inline-block",r.style.display="none")}}}renderBrowseResults(t){const s=document.getElementById("browse-results-container"),a=document.getElementById("browse-pagination");if(this.browseResults.length===0){s.innerHTML=`
        <div class="empty-state" style="grid-column: 1/-1; margin-top: 2rem;">
          <div class="empty-icon">${f("search-x")}</div>
          <p>No results found.</p>
        </div>
      `,a.style.display="none";return}let n="";this.browseResults.forEach((r,i)=>{const l=r.cover||"";let c="";l.startsWith("/covers/")?c=l:l&&(c=`/api/scrapers/proxy-cover?url=${encodeURIComponent(l)}`);const d=c?Be(c,"Cover",{kind:"series",self:!0}):be("series");n+=`
        <div class="manga-card browse-result-card" data-index="${i}" style="cursor: pointer;">
          <div class="manga-card-cover">
            ${d}
            <div class="manga-card-badges">
              <span class="badge badge-scraper">${r.website||this.browseScraper}</span>
            </div>
          </div>
          <div class="manga-card-title" title="${r.title}">${r.title}</div>
        </div>
      `}),s.innerHTML=n,this.browsePage<this.browseTotalPages?a.style.display="block":a.style.display="none",setTimeout(()=>{document.querySelectorAll(".browse-result-card").forEach(r=>{r.addEventListener("click",()=>{const i=parseInt(r.dataset.index),l=this.browseResults[i];l&&this.openInfoModal(l)})})},100)}async openInfoModal(t){var i;this.infoAbortController&&this.infoAbortController.abort(),this.infoAbortController=new AbortController;const s=this.infoAbortController.signal,a=document.getElementById("preview-info-modal"),n=document.getElementById("preview-info-body"),r=document.getElementById("preview-read-btn");this.previewInfo=t,a.style.display="flex",n.innerHTML=`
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
    `,this._setReadBtnEnabled(r,!1);try{const l=await w.get(`/scrapers/info?url=${encodeURIComponent(t.url)}`,{signal:s});if(l.success&&l.info){this.previewInfo={...this.previewInfo,...l.info},Array.isArray(l.info.chapters)&&l.info.chapters.length>1&&((i=l.info.chapters[0])!=null&&i.url)&&(this.previewInfo.readUrl=l.info.chapters[0].url);let c="";l.info.tags&&l.info.tags.length>0&&(c=`
               <div style="margin-top: 1rem;">
                 <h4 style="margin-bottom: 0.5rem; font-size: 0.9rem; color: var(--text-muted);">Tags</h4>
                 <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                    ${l.info.tags.map(p=>`<span class="badge" style="background: var(--bg-color); border: 1px solid var(--border-color); color: var(--text-color); font-weight: normal; font-size: 0.75rem;">${p}</span>`).join("")}
                 </div>
               </div>
             `);let d="";l.info.artists&&l.info.artists.length>0&&(d=`
               <div style="margin-top: 1rem;">
                 <h4 style="margin-bottom: 0.5rem; font-size: 0.9rem; color: var(--text-muted);">Artists</h4>
                 <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                    ${l.info.artists.map(p=>`<span class="badge badge-chapters">${p}</span>`).join("")}
                 </div>
               </div>
             `),document.getElementById("preview-extended-info").innerHTML=`
             <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 1rem; background: var(--bg-color); padding: 1rem; border-radius: 8px;">
               <div>
                  <div style="font-size: 0.8rem; color: var(--text-muted);">Pages / Ch</div>
                  <div style="font-weight: bold;">${l.info.pageCount||l.info.totalChapters||"?"}</div>
               </div>
               ${l.info.displayId?`
                 <div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">Gallery ID</div>
                    <div style="font-weight: bold;">${l.info.displayId}</div>
                 </div>
               `:""}
             </div>
             ${d}
             ${c}
          `,this._setReadBtnEnabled(r,!0)}else document.getElementById("preview-extended-info").innerHTML='<p class="error-state" style="margin:0; padding:1rem; text-align:left;">Could not fetch extra details.</p>',(this.previewInfo.galleryId||this.previewInfo.url)&&this._setReadBtnEnabled(r,!0)}catch(l){if(l.name==="AbortError"||s.aborted){console.log("Scraper details fetch aborted successfully.");return}console.error("Info error:",l),document.getElementById("preview-extended-info").innerHTML=`<p class="error-state" style="margin:0; padding:1rem; text-align:left;">Failed to load details: ${l.message}</p>`,this._setReadBtnEnabled(r,!0)}}_setReadBtnEnabled(t,s){t&&(t.disabled=!s,t.style.opacity=s?"1":"0.5",t.style.cursor=s?"pointer":"not-allowed",t.style.pointerEvents=s?"auto":"none")}async openTempReader(){if(!this.previewInfo||!this.previewInfo.url&&!this.previewInfo.galleryId)return;const t=this.previewInfo.readUrl||this.previewInfo.url||`https://nhentai.net/g/${this.previewInfo.galleryId}/`,s=this.browseScraper||this.previewInfo.website;sessionStorage.setItem("streamPreviewUrl",t),sessionStorage.setItem("streamPreviewTitle",this.previewInfo.title||"Preview"),s?sessionStorage.setItem("streamPreviewScraper",s):sessionStorage.removeItem("streamPreviewScraper"),document.getElementById("preview-info-modal").style.display="none",window.location.hash="#/read/stream/preview"}}const xl=new Cl,xa={disabledMangaIds:[],includeLists:!1,includeTrophies:!1,intervalMs:8e3,shuffle:!1};let P=null;function Ll(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function La(e,t=0){for(let s=e.length-1;s>t;s--){const a=t+Math.floor(Math.random()*(s-t+1));[e[s],e[a]]=[e[a],e[s]]}}function Il(e){let t;return typeof e=="string"?t=e:e&&typeof e=="object"&&(t=e.filename||e.path||e.name||e.url),t?(t.includes("/")&&(t=t.split("/").pop()),t.includes("\\")&&(t=t.split("\\").pop()),t):null}function Tl(e){return f(e==="gallery"?"folder":e==="trophy"?"trophy":"book-open")}function Al(e,t){const s=[];for(const a of e){if(t.has(a.id))continue;const n=a.alias||a.title;for(const r of a.volumes)r.cover&&s.push({url:r.cover,title:n,subtitle:r.name,kind:"volume"})}return s}async function Ml(){var a,n;const e=await w.getFavorites(),t=(a=e.listOrder)!=null&&a.length?e.listOrder:Object.keys(e.favorites||{}),s=[];for(const r of t)for(const i of((n=e.favorites)==null?void 0:n[r])||[])for(const l of i.imagePaths||[]){const c=Il(l);c&&s.push({url:`/api/public/chapter-images/${i.mangaId}/${i.chapterNum}/${encodeURIComponent(c)}`,title:r,subtitle:i.mangaTitle?`${i.mangaTitle} · Ch. ${i.chapterNum}`:`Ch. ${i.chapterNum}`,kind:"gallery"})}return s}async function Bl(e){const t=await w.get("/trophy-pages"),s=await ke.loadBookmarks().catch(()=>[]),a=r=>{const i=s.find(l=>l.id===r);return i?i.alias||i.title:"Trophies"},n=[];for(const[r,i]of Object.entries(t||{}))if(!e.has(r))for(const[l,c]of Object.entries(i||{})){const d=Object.keys(c||{});if(d.length===0)continue;let p;try{p=(await w.getChapterImages(r,l)).images||[]}catch{continue}for(const u of d){const m=p[u];if(!m)continue;let k=typeof m=="string"?m.split("/").pop():(m==null?void 0:m.filename)||(m==null?void 0:m.path);if(k){try{k=decodeURIComponent(k)}catch{}n.push({url:`/api/public/chapter-images/${r}/${l}/${encodeURIComponent(k)}`,title:a(r),subtitle:`Ch. ${l} · Trophy`,kind:"trophy"})}}}return n}function Bn(){P&&(clearTimeout(P.timer),P.playing&&P.slides.length>1&&(P.timer=setTimeout(()=>Pe(P.index+1),P.config.intervalMs)))}function Fs(){if(!P)return;const e=P.slides[P.index],t=document.getElementById("ss-counter"),s=document.getElementById("ss-title"),a=document.getElementById("ss-subtitle");t&&(t.textContent=P.slides.length?`${P.index+1} / ${P.slides.length}`:""),s&&e&&(s.innerHTML=`${Tl(e.kind)} ${Ll(e.title)}`),a&&e&&(a.textContent=e.subtitle||"")}function Pe(e){if(!P||P.slides.length===0)return;const t=(e%P.slides.length+P.slides.length)%P.slides.length;P.index=t;const s=P.slides[t],a=++P.loadToken,n=1-P.activeLayer,r=P.layers[n],i=P.layers[P.activeLayer];r.onload=()=>{if(!(!P||a!==P.loadToken)&&(P.activeLayer=n,r.classList.add("active"),i.classList.remove("active"),Fs(),Bn(),P.slides.length>1)){const l=P.slides[(t+1)%P.slides.length];l&&(new Image().src=l.url)}},r.onerror=()=>{if(!(!P||a!==P.loadToken)){if(P.slides.splice(t,1),P.slides.length===0){Us();return}Pe(t)}},r.src=s.url,Fs()}function Ia(e){if(!P)return;P.playing=e;const t=document.getElementById("ss-play");t&&(t.innerHTML=f(e?"pause":"play")),Bn()}function Ie(){if(!P)return;const e=document.getElementById("slideshow");e&&(e.classList.remove("controls-hidden"),clearTimeout(P.hideTimer),P.hideTimer=setTimeout(()=>{var t;(t=document.getElementById("slideshow"))==null||t.classList.add("controls-hidden")},3e3))}function Os(){V.go("/settings")}function Us(){var t;const e=document.getElementById("slideshow");e&&(e.innerHTML=`
        <div class="slideshow-empty">
            ${f("images",{size:48})}
            <p>Nothing to show yet — add covers to your volumes, or enable galleries and trophies in Settings.</p>
            <button id="ss-empty-back" class="btn btn-primary">Back to Settings</button>
        </div>
    `,(t=document.getElementById("ss-empty-back"))==null||t.addEventListener("click",Os))}const _l={mount:async()=>{const e=document.getElementById("app");e.innerHTML=`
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
        `;const t=document.getElementById("ss-stage");P={slides:[],index:0,playing:!0,timer:null,hideTimer:null,loadToken:0,activeLayer:0,layers:[...t.querySelectorAll(".slideshow-img")],config:{...xa},keyHandler:null,moveHandler:null},document.getElementById("ss-exit").addEventListener("click",Os),document.getElementById("ss-prev").addEventListener("click",()=>{Pe(P.index-1),Ie()}),document.getElementById("ss-next").addEventListener("click",()=>{Pe(P.index+1),Ie()}),document.getElementById("ss-play").addEventListener("click",()=>{Ia(!P.playing),Ie()}),document.getElementById("ss-fullscreen").addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>g("Fullscreen not supported","info"))}),t.addEventListener("click",c=>{const d=c.clientX/window.innerWidth;if(d<.3)Pe(P.index-1),Ie();else if(d>.7)Pe(P.index+1),Ie();else{const p=document.getElementById("slideshow");p.classList.contains("controls-hidden")?Ie():(clearTimeout(P.hideTimer),p.classList.add("controls-hidden"))}}),P.keyHandler=c=>{if(P)switch(c.key){case"ArrowLeft":Pe(P.index-1),Ie();break;case"ArrowRight":Pe(P.index+1),Ie();break;case" ":c.preventDefault(),Ia(!P.playing),Ie();break;case"f":case"F":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"Escape":document.fullscreenElement||Os();break}},document.addEventListener("keydown",P.keyHandler),P.moveHandler=()=>Ie(),document.addEventListener("mousemove",P.moveHandler),Ie();let s={};try{s=await w.get("/settings")||{}}catch{}P.config={...xa,...s.slideshow||{}};const a=new Set(P.config.disabledMangaIds||[]);let n=[];try{n=await w.getAllVolumes()}catch(c){console.error(c)}P.slides=Al(n,a),P.config.shuffle&&La(P.slides,-1);const r=document.getElementById("ss-loading");P.slides.length>0&&(r==null||r.remove(),Pe(0));const i=c=>{var p;if(!P||c.length===0)return;const d=P.slides.length===0;P.slides.push(...c),P.config.shuffle&&La(P.slides,d?-1:P.index),d?((p=document.getElementById("ss-loading"))==null||p.remove(),Pe(0)):Fs()},l=[];P.config.includeLists&&l.push(Ml().then(i).catch(c=>console.warn("Slideshow: galleries unavailable",c))),P.config.includeTrophies&&l.push(Bl(a).then(i).catch(c=>console.warn("Slideshow: trophies unavailable",c))),P.slides.length===0&&(l.length===0?Us():Promise.allSettled(l).then(()=>{P&&P.slides.length===0&&Us()}))},unmount:()=>{P&&(clearTimeout(P.timer),clearTimeout(P.hideTimer),document.removeEventListener("keydown",P.keyHandler),document.removeEventListener("mousemove",P.moveHandler),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),P=null)}};class ql{constructor(){this.routes=new Map,this.currentRoute=null,this.currentView=null}init(){window.addEventListener("hashchange",()=>this.navigate()),this.navigate()}register(t,s){this.routes.set(t,s)}async navigate(){console.log("[Router] navigate called");const s=(window.location.hash.slice(1)||"/").split("?")[0],[a,...n]=s.split("/").filter(Boolean),r=`/${a||""}`;this.currentView&&this.currentView.unmount&&(console.log("[Router] calling unmount on current view"),this.currentView.unmount());let i=this.routes.get(r);!i&&this.routes.has("/")&&(i=this.routes.get("/")),i&&(this.currentRoute=r,this.currentView=i,i.mount&&(console.log("[Router] calling mount on view module"),await i.mount(n)),je())}go(t){window.location.hash=t}back(){window.history.back()}reload(){this.currentView&&this.currentView.mount&&(this.currentView.mount(),je())}}const V=new ql;V.register("/",eo);V.register("/manga",wi);V.register("/read",Lo);V.register("/series",Ai);V.register("/settings",Ri);V.register("/admin",Di);V.register("/favorites",Wi);V.register("/queue",El);V.register("/scrapers",xl);V.register("/slideshow",_l);class Pl{constructor(){this.currentView=null,this.mangaCache=new Map}async init(){console.log("[App] Initializing...");try{const{user:t}=await w.me();fs(t)}catch(t){if(t.status===401)return;console.warn("[App] Could not load the current user, using the token until the server answers:",t.message),fs(w.tokenUser()||w.lastUser()),this.retryLoadUser()}K.connect(),this.setupSocketListeners(),nl(),V.init(),this.hideLoading(),console.log("[App] Ready")}retryLoadUser(t=5e3){setTimeout(async()=>{try{const{user:s}=await w.me();fs(s)}catch(s){s.status!==401&&this.retryLoadUser(Math.min(t*2,5*60*1e3))}},t)}setupSocketListeners(){K.on(te.CHAPTER_DOWNLOADED,t=>{console.log("[Socket] Chapter downloaded:",t),this.onChapterUpdate(t)}),K.on(te.CHAPTER_HIDDEN,t=>{console.log("[Socket] Chapter hidden:",t),this.onChapterUpdate(t)}),K.on(te.CHAPTER_UNHIDDEN,t=>{console.log("[Socket] Chapter unhidden:",t),this.onChapterUpdate(t)}),K.on(te.MANGA_UPDATED,t=>{console.log("[Socket] Manga updated:",t),this.onMangaUpdate(t)}),K.on(te.DOWNLOAD_PROGRESS,t=>{this.onDownloadProgress(t)}),K.on(te.DOWNLOAD_COMPLETED,t=>{console.log("[Socket] Download completed:",t),this.showToast(`Downloaded: ${t.chapterNumber}`,"success")}),K.on(te.QUEUE_UPDATED,t=>{this.onQueueUpdate(t)}),K.on(te.ACTION_RECORDED,t=>{console.log("[Socket] Action recorded:",t),this.updateUndoButton()}),K.on(te.ACTION_UNDONE,t=>{console.log("[Socket] Action undone:",t),this.showToast("Action undone","info"),this.updateUndoButton()})}onChapterUpdate(t){window.dispatchEvent(new CustomEvent("chapter:update",{detail:t}))}onMangaUpdate(t){this.mangaCache.delete(t.mangaId),window.dispatchEvent(new CustomEvent("manga:update",{detail:t}))}onDownloadProgress(t){window.dispatchEvent(new CustomEvent("download:progress",{detail:t}))}onQueueUpdate(t){window.dispatchEvent(new CustomEvent("queue:update",{detail:t}))}async updateUndoButton(){try{const{undoableCount:t}=await w.getActions({limit:1}),s=document.getElementById("undo-btn");if(s){s.style.display=t>0?"flex":"none";const a=s.querySelector(".count");a&&(a.textContent=t)}}catch{}}showToast(t,s="info"){const a=document.createElement("div");a.className=`toast toast-${s}`,a.textContent=t,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("show")),setTimeout(()=>{a.classList.remove("show"),setTimeout(()=>a.remove(),300)},3e3)}hideLoading(){const t=document.querySelector(".loading-screen");t&&(t.classList.add("hidden"),setTimeout(()=>t.remove(),300))}}const Rl=new Pl;document.addEventListener("DOMContentLoaded",()=>Rl.init());
