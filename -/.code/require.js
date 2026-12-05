!function(t,n){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=n();else if("function"==typeof define&&define.amd)define("JZZ",[],n);else{if(t||(t=window),t.JZZ&&t.JZZ.MIDI)return;t.JZZ=n()}}(this,function(){var t,n,e,r,i,o="undefined"==typeof window?global:window,s="1.9.6",a=Date.now||function(){return(new Date).getTime()},u=a(),h="undefined"!=typeof performance&&performance.now?function(){return performance.now()}:function(){return a()-u},c=function(t){setTimeout(t,0)};function f(){}function p(t){return"function"==typeof t}function l(){this._orig=this,this._ready=!1,this._queue=[],this._log=[]}function d(t,n){this._bad?p(n)&&n.apply(this,[new Error(this._err())]):p(t)&&t.apply(this,[this])}function _(t,n){this._bad?t._crash(this._err()):setTimeout(function(){t._resume()},n)}function g(t){this._bad&&t._break(this._err()),t._resume()}function m(t,n,e){t[e]=function(){var t=arguments,r=n._image();return this._push(g,[r]),r[e].apply(r,t)}}function v(t){this._bad||(p(t)?t.apply(this):console.log(t))}function y(t){this._bad&&(p(t)?t.apply(this):console.log(t))}function C(t){this._bad?t._crash(this._err()):(this._break("Closed"),t._resume())}function b(t){if(t.length){var n=t.shift();if(t.length){var e=this;this._slip(y,[function(){b.apply(e,[t])}])}try{this._repair(),n.apply(this)}catch(t){this._break(t.toString())}}else this._break()}function M(t,n){for(var e=0;e<t.length;e++)if(t[e]===n)return;t.push(n)}function S(t,n){for(var e=0;e<t.length;e++)if(t[e]===n)return void t.splice(e,1)}function x(){l.apply(this)}function I(t,n){for(var e in t)t.hasOwnProperty(e)&&n.call(this,e)}function T(t,n,e){if(void 0===n)return T(t,[],[]);if(t instanceof Object){for(var r=0;r<n.length;r++)if(n[r]===t)return e[r];var i;return i=t instanceof Array?[]:{},n.push(t),e.push(i),I(t,function(r){i[r]=T(t[r],n,e)}),i}return t}l.prototype._exec=function(){for(;this._ready&&this._queue.length;){var t=this._queue.shift();t[0].apply(this,t[1])}},l.prototype._push=function(t,n){this._queue.push([t,n]),l.prototype._exec.apply(this)},l.prototype._slip=function(t,n){this._queue.unshift([t,n])},l.prototype._pause=function(){this._ready=!1},l.prototype._resume=function(){this._ready=!0,l.prototype._exec.apply(this)},l.prototype._break=function(t){this._orig._bad=!0,this._orig._log.push(t||"Unknown JZZ error")},l.prototype._repair=function(){this._orig._bad=!1},l.prototype._crash=function(t){this._break(t),this._resume()},l.prototype._err=function(){return this._log[this._log.length-1]},l.prototype.log=function(){return T(this._log)},l.prototype._dup=function(){var t=function(){};t.prototype=this._orig;var n=new t;return n._ready=!1,n._queue=[],n},l.prototype._image=function(){return this._dup()},l.prototype._thenable=function(){if(this.then)return this;var t=this,n=function(){};n.prototype=t;var e=new n;return e.then=function(n,e){return t._push(d,[n,e]),this},e},l.prototype.wait=function(t){if(!t)return this;var n=this._image();return this._push(_,[n,t]),n._thenable()},l.prototype.and=function(t){return this._push(v,[t]),this._thenable()},l.prototype.or=function(t){return this._push(y,[t]),this._thenable()},l.prototype._info={},l.prototype.info=function(){var t=T(this._orig._info);return void 0===t.engine&&(t.engine="none"),void 0===t.sysex&&(t.sysex=!0),t},l.prototype.name=function(){return this.info().name},l.prototype.close=function(){var t=new l;return this._close&&this._push(this._close,[]),this._push(C,[t]),t._thenable()},x.prototype=new l,x.prototype._info={name:"JZZ.js",ver:s,version:s,inputs:[],outputs:[]};var w,A=[],k=[],B=[],P=[],E={},F={};function N(){var t,e;for(w._info.engine=rt._type,w._info.version=rt._version,w._info.sysex=rt._sysex,w._info.inputs=[],w._info.outputs=[],A=[],k=[],rt._allOuts={},rt._allIns={},t=0;t<rt._outs.length;t++)e=rt._outs[t],E[e.name]||(e.engine=rt,rt._allOuts[e.name]=e,w._info.outputs.push({id:e.name,name:e.name,manufacturer:e.manufacturer,version:e.version,engine:rt._type}),A.push(e));for(t=0;t<it._outs.length;t++)e=it._outs[t],E[e.name]||(w._info.outputs.push({id:e.name,name:e.name,manufacturer:e.manufacturer,version:e.version,engine:e.type}),A.push(e));for(t=0;t<rt._ins.length;t++)e=rt._ins[t],F[e.name]||(e.engine=rt,rt._allIns[e.name]=e,w._info.inputs.push({id:e.name,name:e.name,manufacturer:e.manufacturer,version:e.version,engine:rt._type}),k.push(e));for(t=0;t<it._ins.length;t++)e=it._ins[t],F[e.name]||(w._info.inputs.push({id:e.name,name:e.name,manufacturer:e.manufacturer,version:e.version,engine:e.type}),k.push(e));if(w._watcher&&w._watcher._handles.length){var r=function(t,n,e,r){if(!function(t,n,e,r){var i;if(t.length!=e.length||n.length!=r.length)return!0;for(i=0;i<t.length;i++)if(t[i].name!=e[i].name)return!0;for(i=0;i<n.length;i++)if(n[i].name!=r[i].name)return!0;return!1}(t,n,e,r))return;var i,o=[],s=[],a=[],u=[],h={};for(i=0;i<t.length;i++)h[t[i].name]=!0;for(i=0;i<e.length;i++)h[e[i].name]||o.push(e[i]);for(h={},i=0;i<e.length;i++)h[e[i].name]=!0;for(i=0;i<t.length;i++)h[t[i].name]||a.push(t[i]);for(h={},i=0;i<n.length;i++)h[n[i].name]=!0;for(i=0;i<r.length;i++)h[r[i].name]||s.push(r[i]);for(h={},i=0;i<r.length;i++)h[r[i].name]=!0;for(i=0;i<n.length;i++)h[n[i].name]||u.push(n[i]);return{inputs:{added:o,removed:a},outputs:{added:s,removed:u}}}(P,B,w._info.inputs,w._info.outputs);if(r){for(n=0;n<r.inputs.removed.length;n++)(e=rt._inMap[r.inputs.removed[n].name])&&e._closeAll();for(n=0;n<r.outputs.removed.length;n++)(e=rt._outMap[r.outputs.removed[n].name])&&e._closeAll();c(function(){tt(r)})}}P=w._info.inputs,B=w._info.outputs}function O(){this._bad||rt._refresh(this)}function D(t,n){var e,r;p(t)&&(t=t(n)),t instanceof Array||(t=[t]);var i=[],o=[],s=n.slice(),a=i;for(e=0;e<t.length;e++)if(void 0===t[e])a=o;else if(t[e]instanceof RegExp)for(r=0;r<s.length;r++)t[e].test(s[r].name)&&(a.push(s[r]),s.splice(r,1),r--);else for(r=0;r<s.length;r++)(t[e]+""==r+""||t[e]===s[r].name||t[e]instanceof Object&&t[e].name===s[r].name)&&(a.push(s[r]),s.splice(r,1),r--);return a==i?i:i.concat(s).concat(o)}function R(t,n){var e;e=n instanceof RegExp?"Port matching "+n+" not found":n instanceof Object||void 0===n?"Port not found":'Port "'+n+'" not found',t._crash(e)}function L(t,n){if(this._bad)t._crash(this._err());else{var e=D(n,A);if(!e.length)return void R(t,n);for(var r=function(t){return function(){t.engine._openOut(this,t.name)}},i=0;i<e.length;i++)e[i]=r(e[i]);t._slip(b,[e]),t._resume()}}function q(t,n){if(this._bad)t._crash(this._err());else{var e=D(n,k);if(!e.length)return void R(t,n);for(var r=function(t){return function(){t.engine._openIn(this,t.name)}},i=0;i<e.length;i++)e[i]=r(e[i]);t._slip(b,[e]),t._resume()}}function U(t,n){this._bad?t._crash():(t._slip(Y,[n]),t._resume())}function j(){l.apply(this),this._handles=[],this._outs=[]}function G(t){this._bad||this._receive(t)}function z(t){return t.isMidi2?new bn(t):It.apply(null,arguments)}function V(t){this._emit(t)}function Z(t){p(t)?M(this._orig._handles,t):M(this._orig._outs,t)}function W(t){void 0===t?(this._orig._handles=[],this._orig._outs=[]):p(t)?S(this._orig._handles,t):S(this._orig._outs,t)}function Q(t,n){this._orig._mpe||(this._orig._mpe=new Cn),this._orig._mpe.setup(t,n)}function J(t){if(t!=parseInt(t)||t<0||t>15)throw RangeError("Bad channel value (must not be less than 0 or more than 15): "+t)}function X(t){l.apply(this),this._sink=t}function H(t){return t.isMidi&&!t.isMidi2?new It(t):bn.apply(null,arguments)}function K(){l.apply(this),this._handles=[],m(this,w,"refresh"),m(this,w,"openMidiOut"),m(this,w,"openMidiIn"),m(this,w,"onChange"),m(this,w,"close")}function Y(t){p(t)&&(this._orig._handles.length||rt._watch(),M(this._orig._handles,t))}function $(t){void 0===t?this._orig._handles=[]:S(this._orig._handles,t),this._orig._handles.length||rt._unwatch()}function tt(n){for(t=0;t<w._watcher._handles.length;t++)w._watcher._handles[t].apply(w,[n])}x.prototype.refresh=function(){return this._push(O,[]),this._thenable()},x.prototype.openMidiOut=function(t){var n=new j;return this._push(O,[]),this._push(L,[n,t]),n._thenable()},x.prototype._openMidiOutNR=function(t){var n=new j;return this._push(L,[n,t]),n._thenable()},x.prototype.openMidiIn=function(t){var n=new j;return this._push(O,[]),this._push(q,[n,t]),n._thenable()},x.prototype._openMidiInNR=function(t){var n=new j;return this._push(q,[n,t]),n._thenable()},x.prototype.onChange=function(t){this._orig._watcher||(this._orig._watcher=new K);var n=this._orig._watcher._image();return this._push(U,[n,t]),n._thenable()},x.prototype._close=function(){rt._close();for(var t=ot.slice(),n=0;n<t.length;n++)t[n]&&(t[n]._close?t[n]._close():t[n].close&&t[n].close())},j.prototype=new l,j.prototype._filter=function(t){if(this._orig._mpe){var n,e=0;this._handles&&this._handles.length&&(e=this._handles.length,n=this._handles[0]),this._outs&&this._outs.length&&(e=this._outs.length,n=this._outs[0]),1!=e||n._mpe||(t=this._orig._mpe.filter(t))}return t},j.prototype._receive=function(t){this._emit(this._filter(t))},j.prototype.send=function(){return this._push(G,[z.apply(null,arguments)]),this._thenable()},j.prototype.note=function(t,n,e,r){return this.noteOn(t,n,e),void 0===this._ch&&void 0===this._master?r>0&&this.wait(r).noteOff(t,n):e>0&&this.wait(e).noteOff(t),this._thenable()},j.prototype._emit=function(t){var n,e;for(n=0;n<this._handles.length;n++)e=z(t),this._handles[n].apply(this,[e._stamp(this)]);for(n=0;n<this._outs.length;n++)(e=z(t))._stamped(this._outs[n])||this._outs[n].send(e._stamp(this))},j.prototype.emit=function(t){return this._push(V,[t]),this._thenable()},j.prototype.connect=function(t){return this._push(Z,[t]),this._thenable()},j.prototype.disconnect=function(t){return this._push(W,[t]),this._thenable()},j.prototype.connected=function(){return this._orig._handles.length+this._orig._outs.length},j.prototype._image=function(){var t=this._dup();return t._gr=this._gr,t._ch=this._ch,t._sxid=this._sxid,t._master=this._master,t._band=this._band,t},j.prototype._sxid=127,j.prototype.sxId=function(t){if(void 0===t&&(t=j.prototype._sxid),t==this._sxid)return this._thenable();t=Nt(t);var n=this._image();return n._sxid=t,this._push(g,[n]),n._thenable()},j.prototype.ch=function(t){if(t==this._ch||void 0===t&&void 0===this._ch)return this._thenable();var n=this._image();return void 0!==t&&(t=Et(t)),n._ch=t,n._master=void 0,n._band=void 0,this._push(g,[n]),n._thenable()},j.prototype.MIDI1=function(){var t=this._image();return t._ch=void 0,t._sxid=j.prototype._sxid,t._master=void 0,t._band=void 0,this._push(g,[t]),t._thenable()},j.prototype.MIDI2=function(){var t=this._image();t._ch=void 0,t._sxid=j.prototype._sxid,t._master=void 0,t._band=void 0;var n=new X(t);return this._push(g,[n]),n._thenable()},j.prototype.mpe=function(t,n){if(t==this._master&&n==this._band||void 0===t&&void 0===this._master)return this._thenable();if(void 0!==t&&Cn.validate(t,n),!n)return this.ch(t);var e=this._image();return e._ch=void 0,e._master=t,e._band=n,this._push(Q,[t,n]),this._push(g,[e]),e._thenable()},X.prototype=new l,X.prototype._sxid=j.prototype._sxid,X.prototype._receive=function(t){this._sink._receive(t)},X.prototype.send=function(){return this._push(G,[H.apply(null,arguments)]),this._thenable()},X.prototype._image=j.prototype._image,X.prototype.connect=function(t){return this._sink.connect(t),this._push(g,[this._sink]),this._thenable()},X.prototype.disconnect=function(t){return this._sink.disconnect(t),this._push(g,[this._sink]),this._thenable()},X.prototype.connected=function(){return this._sink.connected()},X.prototype.sxId=j.prototype.sxId,X.prototype.ch=j.prototype.ch,X.prototype.gr=function(t){if(t==this._gr||void 0===t&&void 0===this._gr)return this._thenable();var n=this._image();return void 0!==t&&(t=Nt(t)),n._gr=t,this._push(g,[n]),n._thenable()},X.prototype.MIDI1=function(){var t=this._sink._image();return this._push(g,[t]),t._thenable()},X.prototype.MIDI2=function(){var t=this._image();return t._gr=void 0,t._ch=void 0,t._sxid=j.prototype._sxid,this._push(g,[t]),t._thenable()},K.prototype=new l,K.prototype.connect=function(t){return this._push(Y,[t]),this._thenable()},K.prototype.disconnect=function(t){return this._push($,[t]),this._thenable()};var nt,et,rt={_outs:[],_ins:[],_close:f},it={_outs:[],_ins:[]},ot=[];function st(){if("undefined"!=typeof module&&module.exports){var t=require("jazz-midi");if(t)return n=t,rt._type="node",rt._main=n,rt._pool=[],rt._newPlugin=function(){return new n.MIDI},void _t()}var n;this._break()}function at(){var t=document.createElement("div");t.style.visibility="hidden",document.body.appendChild(t);var n=document.createElement("object");n.style.visibility="hidden",n.style.width="0px",n.style.height="0px",n.classid="CLSID:1ACE1618-1C7D-4561-AEE1-34842AA85E90",n.type="audio/x-jazz",document.body.appendChild(n),n.isJazz?function(t){rt._type="plugin",rt._main=t,rt._pool=[t],rt._newPlugin=function(){var n=document.createElement("object");return n.style.visibility="hidden",n.style.width="0px",t.style.height="0px",n.classid="CLSID:1ACE1618-1C7D-4561-AEE1-34842AA85E90",n.type="audio/x-jazz",document.body.appendChild(n),n.isJazz?n:void 0},_t()}(n):this._break()}function ut(){if("undefined"!=typeof navigator&&navigator.requestMIDIAccess){nt=navigator,et=navigator.requestMIDIAccess;try{-1!=et.toString().indexOf("JZZ(")&&(et=void 0)}catch(t){}}}function ht(){if(ut(),et){var t=this;return et.call(nt,{}).then(function(n){gt(n),t._resume()},function(n){t._crash(n)}),void this._pause()}this._break()}function ct(){if(ut(),et){var t=this;return et.call(nt,{sysex:!0}).then(function(n){gt(n,!0),t._resume()},function(n){t._crash(n)}),void this._pause()}this._break()}function ft(){var t,n,e=this;this._pause();try{document.addEventListener("jazz-midi-msg",function r(i){t=!0;var o=i.detail;if(!o){if(n||(n=document.getElementById("jazz-midi-msg")),!n)return;try{o=JSON.parse(n.innerText)}catch(t){}n.innerText=""}document.removeEventListener("jazz-midi-msg",r),o&&"version"===o[0]?(function(t,n){function e(){for(var t=0;t<this.clients.length;t++)this._close(this.clients[t])}var r;rt._type="extension",rt._version=n,rt._sysex=!0,rt._pool=[],rt._outs=[],rt._ins=[],rt._inArr=[],rt._outArr=[],rt._inMap={},rt._outMap={},rt._outsW=[],rt._insW=[],rt.refreshClients=[],rt._msg=t,rt._newPlugin=function(){var t={id:rt._pool.length};rt._pool.push(t),t.id?document.dispatchEvent(new CustomEvent("jazz-midi",{detail:["new"]})):t.ready=!0},rt._newPlugin(),rt._refresh=function(t){rt.refreshClients.push(t),t._pause(),c(function(){document.dispatchEvent(new CustomEvent("jazz-midi",{detail:["refresh"]}))})},rt._openOut=function(t,n){var r=rt._outMap[n];if(!r){rt._pool.length<=rt._outArr.length&&rt._newPlugin();var i=rt._pool[rt._outArr.length];r={name:n,clients:[],info:{name:n,manufacturer:rt._allOuts[n].manufacturer,version:rt._allOuts[n].version,type:"MIDI-out",sysex:rt._sysex,engine:rt._type},_start:function(){document.dispatchEvent(new CustomEvent("jazz-midi",{detail:["openout",i.id,n]}))},_close:function(t){rt._closeOut(t)},_closeAll:e,_receive:function(t){if(t.length){var n=t.slice();n.splice(0,0,"play",i.id),document.dispatchEvent(new CustomEvent("jazz-midi",{detail:n}))}}},r.plugin=i,i.output=r,rt._outArr.push(r),rt._outMap[n]=r}t._orig._impl=r,M(r.clients,t._orig),t._info=r.info,t._receive=function(t){r._receive(t)},t._close=function(){r._close(this)},r.open||(t._pause(),r.plugin.ready&&r._start())},rt._openIn=function(t,n){var r=rt._inMap[n];if(!r){rt._pool.length<=rt._inArr.length&&rt._newPlugin();var i=rt._pool[rt._inArr.length];r={name:n,clients:[],info:{name:n,manufacturer:rt._allIns[n].manufacturer,version:rt._allIns[n].version,type:"MIDI-in",sysex:rt._sysex,engine:rt._type},_start:function(){document.dispatchEvent(new CustomEvent("jazz-midi",{detail:["openin",i.id,n]}))},_close:function(t){rt._closeIn(t)},_closeAll:e},r.plugin=i,i.input=r,rt._inArr.push(r),rt._inMap[n]=r}t._orig._impl=r,M(r.clients,t._orig),t._info=r.info,t._close=function(){r._close(this)},r.open||(t._pause(),r.plugin.ready&&r._start())},rt._closeOut=function(t){var n=t._impl;S(n.clients,t._orig),!n.clients.length&&n.open&&(n.open=!1,document.dispatchEvent(new CustomEvent("jazz-midi",{detail:["closeout",n.plugin.id]})))},rt._closeIn=function(t){var n=t._impl;S(n.clients,t._orig),!n.clients.length&&n.open&&(n.open=!1,document.dispatchEvent(new CustomEvent("jazz-midi",{detail:["closein",n.plugin.id]})))},rt._close=function(){rt._unwatch()},rt._watch=function(){rt._insW=rt._ins,rt._outsW=rt._outs,r=setInterval(function(){document.dispatchEvent(new CustomEvent("jazz-midi",{detail:["refresh"]}))},250)},rt._unwatch=function(){clearInterval(r),r=void 0},document.addEventListener("jazz-midi-msg",function(t){var n,e,r,i=t.detail?[t.detail]:void 0;if(!i)for(i=rt._msg.innerText.split("\n"),rt._msg.innerText="",n=0;n<i.length;n++)try{i[n]=JSON.parse(i[n])}catch(t){i[n]=[]}for(n=0;n<i.length;n++){var o=i[n];if(o.length)if("refresh"===o[0]){if(o[1].ins){for(e=0;e<o[1].ins.length;e++)o[1].ins[e].type=rt._type;rt._ins=o[1].ins}if(o[1].outs){for(e=0;e<o[1].outs.length;e++)o[1].outs[e].type=rt._type;rt._outs=o[1].outs}for(N(),e=0;e<rt.refreshClients.length;e++)rt.refreshClients[e]._resume();rt.refreshClients=[]}else if("version"===o[0]){var s=rt._pool[o[1]];s&&(s.ready=!0,s.input&&s.input._start(),s.output&&s.output._start())}else if("openout"===o[0]){if(r=rt._pool[o[1]].output)if(o[2]==r.name){if(r.open=!0,r.clients)for(e=0;e<r.clients.length;e++)r.clients[e]._resume()}else if(r.clients)for(e=0;e<r.clients.length;e++)r.clients[e]._crash()}else if("openin"===o[0]){if(r=rt._pool[o[1]].input)if(o[2]==r.name){if(r.open=!0,r.clients)for(e=0;e<r.clients.length;e++)r.clients[e]._resume()}else if(r.clients)for(e=0;e<r.clients.length;e++)r.clients[e]._crash()}else if("midi"===o[0]&&(r=rt._pool[o[1]].input)&&r.clients)for(e=0;e<r.clients.length;e++){var a=It(o.slice(3));r.clients[e]._emit(a)}}})}(n,o[2]),e._resume()):e._crash()}),document.dispatchEvent(new Event("jazz-midi"))}catch(t){}setTimeout(function(){t||e._crash()},50)}function pt(){this._pause();var t=this;c(function(){t._crash()})}function lt(t){for(var n=[],e=function(t){var n=["node","extension","plugin","webmidi"];if(!t||!t.engine)return n;var e,r,i,o=t.engine instanceof Array?t.engine:[t.engine],s={},a=[],u=[];for(i=0;i<o.length;i++){var h=o[i].toString().toLowerCase();s[h]||(s[h]=!0,"none"===h&&(e=!0),"etc"!==h&&void 0!==h||(r=!0),r?u.push(h):a.push(h),S(n,h))}(r||a.length||u.length)&&(e=!1);return e?[]:a.concat(r?n:u)}(t),r=0;r<e.length;r++)"webmidi"==e[r]?(t&&!0===t.sysex&&n.push(ct),t&&!0===t.sysex&&!0!==t.degrade||n.push(ht)):"node"==e[r]?(n.push(st),n.push(pt)):"extension"==e[r]?n.push(ft):"plugin"==e[r]&&n.push(at);return n.push(dt),n}function dt(){rt._type="none",rt._version=s,rt._sysex=!0,rt._outs=[],rt._ins=[],rt._outMap={},rt._inMap={},rt._refresh=function(){N()},rt._watch=f,rt._unwatch=f,rt._close=f}function _t(){var t;function n(){for(var t=0;t<this.clients.length;t++)this._close(this.clients[t])}rt._inArr=[],rt._outArr=[],rt._inMap={},rt._outMap={},rt._outsW=[],rt._insW=[],rt._version=rt._main.version,rt._sysex=!0,rt._refresh=function(){var t,n;for(rt._outs=[],rt._ins=[],t=0;(n=rt._main.MidiOutInfo(t)).length;t++)rt._outs.push({type:rt._type,name:n[0],manufacturer:n[1],version:n[2]});for(t=0;(n=rt._main.MidiInInfo(t)).length;t++)rt._ins.push({type:rt._type,name:n[0],manufacturer:n[1],version:n[2]});N()},rt._openOut=function(t,e){var r=rt._outMap[e];if(!r){rt._pool.length<=rt._outArr.length&&rt._pool.push(rt._newPlugin()),r={name:e,clients:[],info:{name:e,manufacturer:rt._allOuts[e].manufacturer,version:rt._allOuts[e].version,type:"MIDI-out",sysex:rt._sysex,engine:rt._type},_close:function(t){rt._closeOut(t)},_closeAll:n,_receive:function(t){t.length&&this.plugin.MidiOutRaw(t.slice())}};var i=rt._pool[rt._outArr.length];r.plugin=i,rt._outArr.push(r),rt._outMap[e]=r}if(!r.open){var o=r.plugin.MidiOutOpen(e);if(o!==e)return o&&r.plugin.MidiOutClose(),void t._break();r.open=!0}t._orig._impl=r,M(r.clients,t._orig),t._info=r.info,t._receive=function(t){r._receive(t)},t._close=function(){r._close(this)}},rt._openIn=function(t,e){var r,i=rt._inMap[e];if(!i){rt._pool.length<=rt._inArr.length&&rt._pool.push(rt._newPlugin()),i={name:e,clients:[],info:{name:e,manufacturer:rt._allIns[e].manufacturer,version:rt._allIns[e].version,type:"MIDI-in",sysex:rt._sysex,engine:rt._type},_close:function(t){rt._closeIn(t)},_closeAll:n,handle:function(t,n){for(var e=0;e<this.clients.length;e++){var r=It(n);this.clients[e]._emit(r)}}};i.onmidi=(r=i,function(t,n){r.handle(t,n)});var o=rt._pool[rt._inArr.length];i.plugin=o,rt._inArr.push(i),rt._inMap[e]=i}if(!i.open){var s=i.plugin.MidiInOpen(e,i.onmidi);if(s!==e)return s&&i.plugin.MidiInClose(),void t._break();i.open=!0}t._orig._impl=i,M(i.clients,t._orig),t._info=i.info,t._close=function(){i._close(this)}},rt._closeOut=function(t){var n=t._impl;S(n.clients,t._orig),!n.clients.length&&n.open&&(n.open=!1,n.plugin.MidiOutClose())},rt._closeIn=function(t){var n=t._impl;S(n.clients,t._orig),!n.clients.length&&n.open&&(n.open=!1,n.plugin.MidiInClose())},rt._close=function(){for(var t=0;t<rt._inArr.length;t++)rt._inArr[t].open&&rt._inArr[t].plugin.MidiInClose();rt._unwatch()},rt._watch=function(){t||(t=setInterval(function(){rt._refresh()},250))},rt._unwatch=function(){t&&clearInterval(t),t=void 0}}function gt(t,n){var e;function r(){for(var t=0;t<this.clients.length;t++)this._close(this.clients[t])}rt._type="webmidi",rt._version=43,rt._sysex=!!n,rt._access=t,rt._inMap={},rt._outMap={},rt._outsW=[],rt._insW=[],rt._refresh=function(){rt._outs=[],rt._ins=[],rt._access.outputs.forEach(function(t){rt._outs.push({type:rt._type,name:t.name,manufacturer:t.manufacturer,version:t.version})}),rt._access.inputs.forEach(function(t){rt._ins.push({type:rt._type,name:t.name,manufacturer:t.manufacturer,version:t.version})}),N()},rt._openOut=function(t,n){var e,i=rt._outMap[n];i||(i={name:n,clients:[],info:{name:n,manufacturer:rt._allOuts[n].manufacturer,version:rt._allOuts[n].version,type:"MIDI-out",sysex:rt._sysex,engine:rt._type},_close:function(t){rt._closeOut(t)},_closeAll:r,_receive:function(t){i.dev&&t.length&&this.dev.send(t.slice())}}),rt._access.outputs.forEach(function(t){t.name===n&&(e=t)}),e?(i.dev=e,rt._outMap[n]=i,t._orig._impl=i,M(i.clients,t._orig),t._info=i.info,t._receive=function(t){i._receive(t)},t._close=function(){i._close(this)},i.dev.open&&(t._pause(),i.dev.open().then(function(){t._resume()},function(){t._crash()}))):t._break()},rt._openIn=function(t,n){var e,i,o=rt._inMap[n];if(o||(o={name:n,clients:[],info:{name:n,manufacturer:rt._allIns[n].manufacturer,version:rt._allIns[n].version,type:"MIDI-in",sysex:rt._sysex,engine:rt._type},_close:function(t){rt._closeIn(t)},_closeAll:r,handle:function(t){for(var n=0;n<this.clients.length;n++){var e=It([].slice.call(t.data));this.clients[n]._emit(e)}}}),rt._access.inputs.forEach(function(t){t.name===n&&(e=t)}),e){o.dev=e;o.dev.onmidimessage=(i=o,function(t){i.handle(t)}),rt._inMap[n]=o,t._orig._impl=o,M(o.clients,t._orig),t._info=o.info,t._close=function(){o._close(this)},o.dev.open&&(t._pause(),o.dev.open().then(function(){t._resume()},function(){t._crash()}))}else t._break()},rt._closeOut=function(t){var n=t._impl;S(n.clients,t._orig),n.clients.length||(n.dev&&n.dev.close&&n.dev.close(),n.dev=void 0)},rt._closeIn=function(t){var n=t._impl;S(n.clients,t._orig),n.clients.length||(n.dev&&(n.dev.onmidimessage=null,n.dev.close&&n.dev.close()),n.dev=void 0)},rt._close=function(){rt._unwatch()},rt._watch=function(){rt._access.onstatechange=function(){e=!0,c(function(){e&&(rt._refresh(),e=!1)})}},rt._unwatch=function(){rt._access.onstatechange=void 0}}var mt=function(t){return w||function(t){(w=new x)._options=t,w._push(b,[lt(t)]),w.refresh(),w._resume()}(t),w._thenable()};function vt(){var t=this instanceof vt?this:t=new vt;return vt.prototype.reset.apply(t,arguments),t}function yt(){29.97==this.type&&!this.second&&this.frame<2&&this.minute%10&&(this.frame=2)}function Ct(t){return[[24,25,29.97,30][t[7]>>1&3],(1&t[7])<<4|t[6],t[5]<<4|t[4],t[3]<<4|t[2],t[1]<<4|t[0]]}function bt(t){var n;switch(!t.backwards&&t.quarter>=4?t.decrFrame():t.backwards&&t.quarter<4&&t.incrFrame(),t.quarter>>1){case 0:n=t.frame;break;case 1:n=t.second;break;case 2:n=t.minute;break;default:n=t.hour}return 1&t.quarter?n>>=4:n&=15,7==t.quarter&&(25==t.type?n|=2:29.97==t.type?n|=4:30==t.type&&(n|=6)),!t.backwards&&t.quarter>=4?t.incrFrame():t.backwards&&t.quarter<4&&t.decrFrame(),n|t.quarter<<4}function Mt(t){return 25==t.type?32|t.hour:29.97==t.type?64|t.hour:30==t.type?96|t.hour:t.hour}function St(t){return t<10?"0"+t:t}function xt(t){for(var n=[],e=0;e<t.length;e++)n[e]=St(e?t[e]:31&t[e]);return n.join(":")}function It(t){var n,e=this instanceof It?this:e=new It;if(t instanceof It)return e._from=t._from.slice(),I(t,function(n){"_from"!=n&&(e[n]=t[n])}),e;if(e._from=[],void 0===t)return e;var r=t instanceof Array?t:arguments;for(n=0;n<r.length;n++)i=r[n],1==n&&(e[0]>=128&&e[0]<=175&&(i=It.noteValue(i)),e[0]>=192&&e[0]<=207&&(i=It.programValue(i))),(i!=parseInt(i)||i<0||i>255)&&Bt(r[n]),e.push(i);return e}mt.JZZ=mt,mt.version=s,mt.info=function(){return x.prototype.info()},mt.Widget=function(t){var n=new j;return t instanceof Object&&I(t,function(e){n[e]=t[e]}),n._resume(),n},x.prototype.Widget=mt.Widget,mt.addMidiIn=function(t,n){var e=T(n._info||{});e.name=t,e.type=e.type||"javascript",e.manufacturer=e.manufacturer||"virtual",e.version=e.version||"0.0";var r={_info:function(){return e},_openIn:function(t){t._pause(),t._info=T(e),t._close=function(){n.disconnect(t)},n.connect(t),t._resume()}};return mt.lib.registerMidiIn(t,r)},x.prototype.addMidiIn=mt.addMidiIn,mt.addMidiOut=function(t,n){var e=T(n._info||{});e.name=t,e.type=e.type||"javascript",e.manufacturer=e.manufacturer||"virtual",e.version=e.version||"0.0";var r={_info:function(){return e},_openOut:function(t){t._pause(),t._info=T(e),t._close=function(){t.disconnect()},Z.apply(t,[n]),t._resume()}};return mt.lib.registerMidiOut(t,r)},x.prototype.addMidiOut=mt.addMidiOut,mt.removeMidiOut=function(t){return mt.lib.unregisterMidiOut(t)},x.prototype.removeMidiOut=mt.removeMidiOut,mt.removeMidiIn=function(t){return mt.lib.unregisterMidiIn(t)},x.prototype.removeMidiIn=mt.removeMidiIn,mt.maskMidiIn=function(t){F[t]=!0},x.prototype.maskMidiIn=mt.maskMidiIn,mt.unmaskMidiIn=function(t){delete F[t]},x.prototype.unmaskMidiIn=mt.unmaskMidiIn,mt.maskMidiOut=function(t){E[t]=!0},x.prototype.maskMidiOut=mt.maskMidiOut,mt.unmaskMidiOut=function(t){delete E[t]},x.prototype.unmaskMidiOut=mt.unmaskMidiOut,vt.prototype.reset=function(t){if(t instanceof vt)return this.setType(t.getType()),this.setHour(t.getHour()),this.setMinute(t.getMinute()),this.setSecond(t.getSecond()),this.setFrame(t.getFrame()),this.setQuarter(t.getQuarter()),this;var n=t instanceof Array?t:arguments;return this.setType(n[0]),this.setHour(n[1]),this.setMinute(n[2]),this.setSecond(n[3]),this.setFrame(n[4]),this.setQuarter(n[5]),this},vt.prototype.isFullFrame=function(){return 0==this.quarter||4==this.quarter},vt.prototype.getType=function(){return this.type},vt.prototype.getHour=function(){return this.hour},vt.prototype.getMinute=function(){return this.minute},vt.prototype.getSecond=function(){return this.second},vt.prototype.getFrame=function(){return this.frame},vt.prototype.getQuarter=function(){return this.quarter},vt.prototype.setType=function(t){if(void 0===t||24==t)this.type=24;else if(25==t)this.type=25;else if(29.97==t)this.type=29.97,yt.apply(this);else{if(30!=t)throw RangeError("Bad SMPTE frame rate: "+t);this.type=30}return this.frame>=this.type&&(this.frame=this.type-1),this},vt.prototype.setHour=function(t){if(void 0===t&&(t=0),t!=parseInt(t)||t<0||t>=24)throw RangeError("Bad SMPTE hours value: "+t);return this.hour=t,this},vt.prototype.setMinute=function(t){if(void 0===t&&(t=0),t!=parseInt(t)||t<0||t>=60)throw RangeError("Bad SMPTE minutes value: "+t);return this.minute=t,yt.apply(this),this},vt.prototype.setSecond=function(t){if(void 0===t&&(t=0),t!=parseInt(t)||t<0||t>=60)throw RangeError("Bad SMPTE seconds value: "+t);return this.second=t,yt.apply(this),this},vt.prototype.setFrame=function(t){if(void 0===t&&(t=0),t!=parseInt(t)||t<0||t>=this.type)throw RangeError("Bad SMPTE frame number: "+t);return this.frame=t,yt.apply(this),this},vt.prototype.setQuarter=function(t){if(void 0===t&&(t=0),t!=parseInt(t)||t<0||t>=8)throw RangeError("Bad SMPTE quarter frame: "+t);return this.quarter=t,this},vt.prototype.incrFrame=function(){return this.frame++,this.frame>=this.type&&(this.frame=0,this.second++,this.second>=60&&(this.second=0,this.minute++,this.minute>=60&&(this.minute=0,this.hour=this.hour>=23?0:this.hour+1))),yt.apply(this),this},vt.prototype.decrFrame=function(){return!this.second&&2==this.frame&&29.97==this.type&&this.minute%10&&(this.frame=0),this.frame--,this.frame<0&&(this.frame=29.97==this.type?29:this.type-1,this.second--,this.second<0&&(this.second=59,this.minute--,this.minute<0&&(this.minute=59,this.hour=this.hour?this.hour-1:23))),this},vt.prototype.incrQF=function(){return this.backwards=!1,this.quarter=this.quarter+1&7,0!=this.quarter&&4!=this.quarter||this.incrFrame(),this},vt.prototype.decrQF=function(){return this.backwards=!0,this.quarter=this.quarter+7&7,3!=this.quarter&&7!=this.quarter||this.decrFrame(),this},vt.prototype.read=function(t){if(t instanceof It||(t=It.apply(null,arguments)),240==t[0]&&127==t[1]&&1==t[3]&&1==t[4]&&247==t[9])return this.type=[24,25,29.97,30][t[5]>>5&3],this.hour=31&t[5],this.minute=t[6],this.second=t[7],this.frame=t[8],this.quarter=0,this._=void 0,this._b=void 0,this._f=void 0,!0;if(241==t[0]&&void 0!==t[1]){var n=t[1]>>4,e=15&t[1];return 0==n?7==this._&&(7==this._f&&(this.reset(Ct(this._a)),this.incrFrame()),this.incrFrame()):3==n?4==this._&&this.decrFrame():4==n?3==this._&&this.incrFrame():7==n&&0===this._&&(0===this._b&&(this.reset(Ct(this._a)),this.decrFrame()),this.decrFrame()),this._a||(this._a=[]),this._a[n]=e,this._f=this._f===n-1||0==n?n:void 0,this._b=this._b===n+1||7==n?n:void 0,this._=n,this.quarter=n,!0}return!1},vt.prototype.toString=function(){return xt([this.hour,this.minute,this.second,this.frame])},mt.SMPTE=vt,x.prototype.SMPTE=vt,It.prototype=[],It.prototype.constructor=It,It.prototype.isMidi=function(){return 1};var Tt={};function wt(t){if(t!=parseFloat(t))throw TypeError("Not a number: "+t)}function At(){}It.noteValue=function(t){return void 0===t?void 0:Tt[t.toString().toLowerCase()]},It.programValue=function(t){return t},It.octaveValue=function(t){var n=Tt[t.toString().toLowerCase()];return void 0===n&&(n=Tt[t.toString().toLowerCase()+"1"]),void 0===n?void 0:n%12},It.freq=function(t,n){return void 0===n&&(n=440),wt(n),t!=parseFloat(t)&&(t=Lt(t)),n*Math.pow(2,(t-69)/12)},It.shift=function(t,n){return void 0===n&&(n=440),wt(t),wt(n),12*Math.log2(t/n)},It.midi=function(t,n){return t!=parseFloat(t)?Lt(t):It.shift(t,n)+69},It.to7b=function(t){return wt(t),t<=0?0:t>=1?127:Math.floor(128*t)},It.to14b=function(t){return wt(t),t<=0?0:t>=1?16383:Math.floor(16384*t)},It.to21b=function(t){return void 0===t?2097151:(wt(t),t<=0?0:(t=(Math.floor(t)<<14)+It.to14b(t-Math.floor(t)))<2097151?t:2097150)},It.to32b=function(t){return wt(t),t<=0?0:t>=1?4294967295:Math.floor(4294967296*t)},At.prototype=It,It._sxid=127,It.sxId=function(t){if(void 0===t&&(t=It._sxid),t==this._sxid)return this;t=Nt(t);var n=new At;return n._ch=this._ch,n._sxid=t,n},It.ch=function(t){if(t==this._ch||void 0===t&&void 0===this._ch)return this;var n=new At;return void 0!==t&&(t=Et(t)),n._ch=t,n._sxid=this._sxid,n};var kt={c:0,d:2,e:4,f:5,g:7,a:9,b:11,h:11};for(I(kt,function(t){for(i=0;i<12&&!((r=kt[t]+12*i)>127);i++)Tt[t+i]=r,Tt[t+"♮"+i]=r,r>0&&(Tt[t+"b"+i]=r-1,Tt[t+"♭"+i]=r-1,Tt[t+"bb"+i]=r-2,Tt[t+"♭♭"+i]=r-2,Tt[t+"𝄫"+i]=r-2),r<127&&(Tt[t+"#"+i]=r+1,Tt[t+"♯"+i]=r+1,Tt[t+"##"+i]=r+2,Tt[t+"♯♯"+i]=r+2,Tt[t+"𝄪"+i]=r+2)}),i=0;i<128;i++)Tt[i]=i;function Bt(t){throw RangeError("Bad MIDI value: "+t)}function Pt(t){throw TypeError("Invalid value: "+t)}function Et(t){return J(t),parseInt(t)}function Ft(t){if(t!=parseInt(t)||t<0||t>15)throw RangeError("Expected a 4-bit value: "+t);return parseInt(t)}function Nt(t,n){return(t!=parseInt(t)||t<0||t>127)&&Bt(void 0===n?t:n),parseInt(t)}function Ot(t){return(t!=parseInt(t)||t<0||t>255)&&Bt(t),parseInt(t)}function Dt(t){return(t!=parseInt(t)||t<0||t>16383)&&Bt(t),parseInt(t)}function Rt(t){if(t!=parseInt(t)||t<0||t>65535)throw RangeError("Expected a 16-bit value: "+t);return parseInt(t)}function Lt(t){return Nt(It.noteValue(t),t)}function qt(t){return 127&Dt(t)}function Ut(t){return Dt(t)>>7}function jt(t){return[t>>14,t>>7&127,127&t]}function Gt(t,n){return t!=parseFloat(t)&&Pt(void 0===n?t:n),(t<0||t>1)&&function(t){throw RangeError("Out of range: "+t)}(void 0===n?t:n),parseFloat(t)}function zt(t){return void 0===t||t?127:126}function Vt(t){var n,e,r=[],i={};I(t,function(n){if(e=function(t){return(t!=parseInt(t)||t<0||t>2097151)&&Bt(t),parseInt(t)}(t[n]),(n=Lt(n))in i)throw RangeError("Duplicate MIDI value: "+n);r.push(n),i[n]=e}),r.sort();var o=[r.length];for(n=0;n<r.length;n++)o=o.concat([r[n]],jt(i[r[n]]));return o}function Zt(t){var n={};return I(t,function(e){n[e]=It.to21b(t[e]==parseFloat(t[e])?t[e]:Lt(t[e]))}),n}function Wt(t){var n={};return I(t,function(e){n[e]=It.to21b(It.midi(t[e]))}),n}var Qt={noteOff:function(t,n,e){return void 0===e&&(e=64),[128+Et(t),Lt(n),Nt(e)]},noteOn:function(t,n,e){return void 0===e&&(e=127),[144+Et(t),Lt(n),Nt(e)]},aftertouch:function(t,n,e){return[160+Et(t),Lt(n),Nt(e)]}},Jt={control:function(t,n,e){return[176+Et(t),Nt(n),Nt(e)]},program:function(t,n){return[192+Et(t),Nt(It.programValue(n),n)]},pressure:function(t,n){return[208+Et(t),Nt(n)]},pitchBend:function(t,n,e){return void 0===e?[224+Et(t),qt(n),Ut(n)]:[224+Et(t),Nt(e),Nt(n)]},pitchBendF:function(t,n){return Jt.pitchBend(t,It.to14b((n+1)/2))},bankMSB:function(t,n){return[176+Et(t),0,Nt(n)]},bankLSB:function(t,n){return[176+Et(t),32,Nt(n)]},modMSB:function(t,n){return[176+Et(t),1,Nt(n)]},modLSB:function(t,n){return[176+Et(t),33,Nt(n)]},breathMSB:function(t,n){return[176+Et(t),2,Nt(n)]},breathLSB:function(t,n){return[176+Et(t),34,Nt(n)]},footMSB:function(t,n){return[176+Et(t),4,Nt(n)]},footLSB:function(t,n){return[176+Et(t),36,Nt(n)]},portamentoMSB:function(t,n){return[176+Et(t),5,Nt(n)]},portamentoLSB:function(t,n){return[176+Et(t),37,Nt(n)]},dataMSB:function(t,n){return[176+Et(t),6,Nt(n)]},dataLSB:function(t,n){return[176+Et(t),38,Nt(n)]},volumeMSB:function(t,n){return[176+Et(t),7,Nt(n)]},volumeLSB:function(t,n){return[176+Et(t),39,Nt(n)]},balanceMSB:function(t,n){return[176+Et(t),8,Nt(n)]},balanceLSB:function(t,n){return[176+Et(t),40,Nt(n)]},panMSB:function(t,n){return[176+Et(t),10,Nt(n)]},panLSB:function(t,n){return[176+Et(t),42,Nt(n)]},expressionMSB:function(t,n){return[176+Et(t),11,Nt(n)]},expressionLSB:function(t,n){return[176+Et(t),43,Nt(n)]},damper:function(t,n){return void 0===n&&(n=!0),[176+Et(t),64,n?127:0]},portamento:function(t,n){return void 0===n&&(n=!0),[176+Et(t),65,n?127:0]},sostenuto:function(t,n){return void 0===n&&(n=!0),[176+Et(t),66,n?127:0]},soft:function(t,n){return void 0===n&&(n=!0),[176+Et(t),67,n?127:0]},legato:function(t,n){return void 0===n&&(n=!0),[176+Et(t),68,n?127:0]},hold2:function(t,n){return void 0===n&&(n=!0),[176+Et(t),69,n?127:0]},soundVariation:function(t,n){return[176+Et(t),70,Lt(n)]},filterResonance:function(t,n){return[176+Et(t),71,Lt(n)]},releaseTime:function(t,n){return[176+Et(t),72,Lt(n)]},attackTime:function(t,n){return[176+Et(t),73,Lt(n)]},brightness:function(t,n){return[176+Et(t),74,Lt(n)]},decayTime:function(t,n){return[176+Et(t),75,Lt(n)]},vibratoRate:function(t,n){return[176+Et(t),76,Lt(n)]},vibratoDepth:function(t,n){return[176+Et(t),77,Lt(n)]},vibratoDelay:function(t,n){return[176+Et(t),78,Lt(n)]},ptc:function(t,n){return[176+Et(t),84,Lt(n)]},dataIncr:function(t){return[176+Et(t),96,0]},dataDecr:function(t){return[176+Et(t),97,0]},nrpnLSB:function(t,n){return[176+Et(t),98,Nt(n)]},nrpnMSB:function(t,n){return[176+Et(t),99,Nt(n)]},rpnLSB:function(t,n){return[176+Et(t),100,Nt(n)]},rpnMSB:function(t,n){return[176+Et(t),101,Nt(n)]},allSoundOff:function(t){return[176+Et(t),120,0]},resetAllControllers:function(t){return[176+Et(t),121,0]},localControl:function(t,n){return void 0===n&&(n=!0),[176+Et(t),122,n?127:0]},allNotesOff:function(t){return[176+Et(t),123,0]},omni:function(t,n){return void 0===n&&(n=!0),[176+Et(t),n?125:124,0]},mono:function(t,n){return void 0===n&&(n=1),[176+Et(t),126,Nt(n)]},poly:function(t){return[176+Et(t),127,0]}};function Xt(t,n,e,r){return void 0!==n?[Nt(t),Nt(n),Nt(e),Nt(r)]:((t!=parseInt(t)||t<0||t>65535)&&Pt(t),[(t=parseInt(t))>>12&15,t>>8&15,t>>4&15,15&t])}function Ht(t){return wt(t),(t=Math.round(65536*t+16384))<0?0:t>65535?65535:t}var Kt={mtc:function(t){return[241,bt(t)]},songPosition:function(t,n){return void 0===n?[242,qt(t),Ut(t)]:[242,Nt(n),Nt(t)]},songSelect:function(t){return[243,Nt(t)]},tune:function(){return[246]},clock:function(){return[248]},start:function(){return[250]},continue:function(){return[251]},stop:function(){return[252]},active:function(){return[254]},reset:function(){return[255]}},Yt={sxIdRequest:function(){return[240,126,this._sxid,6,1,247]},sxTuningDumpRequest:function(t,n){return void 0===n?[240,126,this._sxid,8,0,Nt(t),247]:[240,126,this._sxid,8,3,Nt(t),Nt(n),247]},sxFullFrame:function(t){return[240,127,this._sxid,1,1,Mt(t),t.getMinute(),t.getSecond(),t.getFrame(),247]},sxMasterVolume:function(t,n){return void 0===n?[240,127,this._sxid,4,1,qt(t),Ut(t),247]:[240,127,this._sxid,4,1,Nt(n),Nt(t),247]},sxMasterVolumeF:function(t){return Yt.sxMasterVolume.call(this,It.to14b(Gt(t)))},sxMasterFineTuning:function(t,n){return void 0===n?[240,127,this._sxid,4,3,qt(t),Ut(t),247]:[240,127,this._sxid,4,3,Nt(n),Nt(t),247]},sxMasterFineTuningF:function(t){return Yt.sxMasterFineTuning.call(this,It.to14b(Gt((t%1+1)/2,t)))},sxMasterCoarseTuning:function(t){return[240,127,this._sxid,4,4,0,Nt(t),247]},sxMasterCoarseTuningF:function(t){return Yt.sxMasterCoarseTuning.call(this,t-t%1+64)},sxNoteTuning:function(t,n,e,r){return n==parseInt(n)?[240,zt(r),this._sxid,8,7,Nt(t),Nt(n)].concat(Vt(e),[247]):[240,127,this._sxid,8,2,Nt(t)].concat(Vt(n),[247])},sxNoteTuningF:function(t,n,e,r){return n==parseInt(n)?Yt.sxNoteTuning.call(this,t,n,Zt(e),r):Yt.sxNoteTuning.call(this,t,Zt(n))},sxNoteTuningHZ:function(t,n,e,r){return n==parseInt(n)?Yt.sxNoteTuning.call(this,t,n,Wt(e),r):Yt.sxNoteTuning.call(this,t,Wt(n))},sxScaleTuning1:function(t,n,e){return t==parseInt(t)?[240,zt(e),this._sxid,8,8].concat(jt(Rt(t)),function(t){var n=[];if(!(t instanceof Array)||12!=t.length)throw TypeError("Expected an array of size 12");for(var e=0;e<12;e++)n.push(Nt(t[e]));return n}(n),[247]):Yt.sxScaleTuning1.call(this,65535,t,n)},sxScaleTuning1F:function(t,n,e){if(t!=parseInt(t))return Yt.sxScaleTuning1F.call(this,65535,t,n);for(var r=[],i=0;i<n.length;i++){if(n[i]<-.64||n[i]>.63)throw RangeError("Out of range: "+n[i]);r.push(Math.floor(100*n[i]+64))}return Yt.sxScaleTuning1.call(this,t,r,e)},sxScaleTuning2:function(t,n,e){return t==parseInt(t)?[240,zt(e),this._sxid,8,9].concat(jt(Rt(t)),function(t){var n=[];if(!(t instanceof Array)||12!=t.length)throw TypeError("Expected an array of size 12");for(var e=0;e<12;e++)n.push(Ut(t[e])),n.push(qt(t[e]));return n}(n),[247]):Yt.sxScaleTuning2.call(this,65535,t,n)},sxScaleTuning2F:function(t,n,e){if(t!=parseInt(t))return Yt.sxScaleTuning2F.call(this,65535,t,n);for(var r=[],i=0;i<n.length;i++){var o=(n[i]+1)/2;if(o<-1||o>1)throw RangeError("Out of range: "+n[i]);r.push(It.to14b((n[i]+1)/2))}return Yt.sxScaleTuning2.call(this,t,r,e)},sxGM:function(t){return void 0===t&&(t=1),[240,126,this._sxid,9,t?2==t?3:1:2,247]},sxGS:function(t){for(var n=void 0===t?[64,0,127,0]:t instanceof Array?t:arguments,e=0,r=[240,65,this._sxid,66,18],i=0;i<n.length;i++){var o=Nt(n[i]);r.push(o),e+=o}return e%=128,r.push(e?128-e:0),r.push(247),r},sxXG:function(t){var n=void 0===t?[0,0,126,0]:t instanceof Array?t:arguments,e=127==this._sxid?0:this._sxid;e>15&&Bt("Bad Yamaha device number: "+e);for(var r=[240,67,16+e,76],i=0;i<n.length;i++)r.push(Nt(n[i]));return r.push(247),r},sxMidiSoft:function(t,n){var e=[240,0,32,36,0,Nt(t||0)];n=void 0===n?"":""+n;for(var r=0;r<n.length;r++)e.push(Nt(n.charCodeAt(r)));return e.push(247),e},gsMasterVolume:function(t){return Yt.sxGS.call(this,[64,0,4,Nt(t)])},gsMasterVolumeF:function(t){return Yt.gsMasterVolume.call(this,It.to7b(Gt(t)))},gsMasterFineTuning:function(t,n,e,r){return t=Xt(t,n,e,r),Yt.sxGS.call(this,[64,0,0,t[0],t[1],t[2],t[3]])},gsMasterFineTuningF:function(t){return Yt.gsMasterFineTuning.call(this,Ht(t%1))},gsMasterCoarseTuning:function(t){return Yt.sxGS.call(this,[64,0,5,Nt(t)])},gsMasterCoarseTuningF:function(t){return Yt.gsMasterCoarseTuning.call(this,t-t%1+64)},gsOctaveTuning:function(t,n,e){return Yt.sxGS.call(this,[64,16+[1,2,3,4,5,6,7,8,9,0,11,12,13,14,15][Et(t)],64+It.octaveValue(n),Nt(e)])},gsOctaveTuningF:function(t,n,e){if(e<-.64||e>.63)throw RangeError("Out of range: "+e);return Yt.gsOctaveTuning.call(this,t,n,Math.floor(100*e+64))},xgMasterVolume:function(t){return Yt.sxXG.call(this,[0,0,4,Nt(t)])},xgMasterVolumeF:function(t){return Yt.xgMasterVolume.call(this,It.to7b(Gt(t)))},xgMasterFineTuning:function(t,n,e,r){return t=Xt(t,n,e,r),Yt.sxXG.call(this,[0,0,0,t[0],t[1],t[2],t[3]])},xgMasterFineTuningF:function(t){return Yt.xgMasterFineTuning.call(this,Ht(t%1))},xgMasterCoarseTuning:function(t){return Yt.sxXG.call(this,[0,0,6,Nt(t)])},xgMasterCoarseTuningF:function(t){return Yt.xgMasterCoarseTuning.call(this,t-t%1+64)},xgOctaveTuning:function(t,n,e){return Yt.sxXG.call(this,[8,Et(t),65+It.octaveValue(n),Nt(e)])},xgOctaveTuningF:function(t,n,e){if(e<-.64||e>.63)throw RangeError("Out of range: "+e);return Yt.xgOctaveTuning.call(this,t,n,Math.floor(100*e+64))}};Yt.sxScaleTuning=Yt.sxScaleTuning2,Yt.sxScaleTuningF=Yt.sxScaleTuning2F,Yt.sxMasterTranspose=Yt.sxMasterCoarseTuning,Yt.sxMasterTransposeF=Yt.sxMasterCoarseTuningF,Yt.gsMasterTranspose=Yt.gsMasterCoarseTuning,Yt.gsMasterTransposeF=Yt.gsMasterCoarseTuningF,Yt.xgMasterTranspose=Yt.xgMasterCoarseTuning,Yt.xgMasterTransposeF=Yt.xgMasterCoarseTuningF;var $t={bank:function(t,n,e){return void 0===e?[Jt.bankMSB(t,Ut(n)),Jt.bankLSB(t,qt(n))]:[Jt.bankMSB(t,n),Jt.bankLSB(t,e)]},modF:function(t,n){return $t.mod(t,It.to14b(n))},mod:function(t,n,e){return void 0===e?[Jt.modMSB(t,Ut(n)),Jt.modLSB(t,qt(n))]:[Jt.modMSB(t,n),Jt.modLSB(t,e)]},breathF:function(t,n){return $t.breath(t,It.to14b(n))},breath:function(t,n,e){return void 0===e?[Jt.breathMSB(t,Ut(n)),Jt.breathLSB(t,qt(n))]:[Jt.breathMSB(t,n),Jt.breathLSB(t,e)]},footF:function(t,n){return $t.foot(t,It.to14b(n))},foot:function(t,n,e){return void 0===e?[Jt.footMSB(t,Ut(n)),Jt.footLSB(t,qt(n))]:[Jt.footMSB(t,n),Jt.footLSB(t,e)]},portamentoTimeF:function(t,n){return $t.portamentoTime(t,It.to14b(n))},portamentoTime:function(t,n,e){return void 0===e?[Jt.portamentoMSB(t,Ut(n)),Jt.portamentoLSB(t,qt(n))]:[Jt.portamentoMSB(t,n),Jt.portamentoLSB(t,e)]},dataF:function(t,n){return $t.data(t,It.to14b(n))},data:function(t,n,e){return void 0===e?[Jt.dataMSB(t,Ut(n)),Jt.dataLSB(t,qt(n))]:[Jt.dataMSB(t,n),Jt.dataLSB(t,e)]},volumeF:function(t,n){return $t.volume(t,It.to14b(n))},volume:function(t,n,e){return void 0===e?[Jt.volumeMSB(t,Ut(n)),Jt.volumeLSB(t,qt(n))]:[Jt.volumeMSB(t,n),Jt.volumeLSB(t,e)]},balanceF:function(t,n){return $t.balance(t,It.to14b((n+1)/2))},balance:function(t,n,e){return void 0===e?[Jt.balanceMSB(t,Ut(n)),Jt.balanceLSB(t,qt(n))]:[Jt.balanceMSB(t,n),Jt.balanceLSB(t,e)]},panF:function(t,n){return $t.pan(t,It.to14b((n+1)/2))},pan:function(t,n,e){return void 0===e?[Jt.panMSB(t,Ut(n)),Jt.panLSB(t,qt(n))]:[Jt.panMSB(t,n),Jt.panLSB(t,e)]},expressionF:function(t,n){return $t.expression(t,It.to14b(n))},expression:function(t,n,e){return void 0===e?[Jt.expressionMSB(t,Ut(n)),Jt.expressionLSB(t,qt(n))]:[Jt.expressionMSB(t,n),Jt.expressionLSB(t,e)]},nrpn:function(t,n,e){return void 0===e?[Jt.nrpnMSB(t,Ut(n)),Jt.nrpnLSB(t,qt(n))]:[Jt.nrpnMSB(t,n),Jt.nrpnLSB(t,e)]},rpn:function(t,n,e){return void 0===e?[Jt.rpnMSB(t,Ut(n)),Jt.rpnLSB(t,qt(n))]:[Jt.rpnMSB(t,n),Jt.rpnLSB(t,e)]},rpnPitchBendRange:function(t,n,e){return $t.rpn(t,0,0).concat($t.data(t,n,e))},rpnPitchBendRangeF:function(t,n){return $t.rpnPitchBendRange(t,Nt(n-n%1),Math.floor(n%1*100))},rpnFineTuning:function(t,n,e){return $t.rpn(t,0,1).concat($t.data(t,n,e))},rpnFineTuningF:function(t,n){return $t.rpn(t,0,1).concat($t.dataF(t,(n%1+1)/2))},rpnCoarseTuning:function(t,n){return $t.rpn(t,0,2).concat([Jt.dataMSB(t,n)])},rpnCoarseTuningF:function(t,n){return $t.rpn(t,0,2).concat([Jt.dataMSB(t,n-n%1+64)])},rpnTuning:function(t,n,e,r){return $t.rpnCoarseTuning(t,n).concat($t.rpnFineTuning(t,e,r))},rpnTuningF:function(t,n){return $t.rpnCoarseTuningF(t,n).concat($t.rpnFineTuningF(t,n))},rpnTuningA:function(t,n){return $t.rpnTuningF(t,It.shift(n))},rpnSelectTuningProgram:function(t,n){return $t.rpn(t,0,3).concat([Jt.dataMSB(t,n)])},rpnSelectTuningBank:function(t,n){return $t.rpn(t,0,4).concat([Jt.dataMSB(t,n)])},rpnSelectTuning:function(t,n,e){return void 0===e?$t.rpnSelectTuningProgram(t,n):$t.rpnSelectTuningBank(t,n).concat($t.rpnSelectTuningProgram(t,e))},rpnModulationDepthRange:function(t,n,e){return $t.rpn(t,0,5).concat($t.data(t,n,e))},rpnModulationDepthRangeF:function(t,n){return $t.rpnModulationDepthRange(t,Nt(n-n%1),Math.floor(n%1*128))},rpnNull:function(t){return $t.rpn(t,127,127)},mode1:function(t){return[Jt.omni(t,!0),Jt.poly(t)]},mode2:function(t){return[Jt.omni(t,!0),Jt.mono(t)]},mode3:function(t){return[Jt.omni(t,!1),Jt.poly(t)]},mode4:function(t){return[Jt.omni(t,!1),Jt.mono(t)]}};$t.rpnTranspose=$t.rpnCoarseTuningF;var tn={sxMasterTuning:function(t,n,e){return[Yt.sxMasterCoarseTuning.call(this,t),Yt.sxMasterFineTuning.call(this,n,e)]},sxMasterTuningF:function(t){return[Yt.sxMasterCoarseTuningF.call(this,t),Yt.sxMasterFineTuningF.call(this,t)]},gsMasterTuningF:function(t){return[Yt.gsMasterCoarseTuningF.call(this,t),Yt.gsMasterFineTuningF.call(this,t)]},xgMasterTuningF:function(t){return[Yt.xgMasterCoarseTuningF.call(this,t),Yt.xgMasterFineTuningF.call(this,t)]},sxMasterTuningA:function(t){return tn.sxMasterTuningF.call(this,It.shift(t))},gsMasterTuningA:function(t){return tn.gsMasterTuningF.call(this,It.shift(t))},xgMasterTuningA:function(t){return tn.xgMasterTuningF.call(this,It.shift(t))},gsScaleTuning:function(t,n){var e=[];if(12!=n.length)throw RangeError("Wrong input size: "+n.length);for(var r=0;r<12;r++)e.push(Yt.gsOctaveTuning.call(this,t,r,n[r]));return e},gsScaleTuningF:function(t,n){var e=[];if(12!=n.length)throw RangeError("Wrong input size: "+n.length);for(var r=0;r<12;r++)e.push(Yt.gsOctaveTuningF.call(this,t,r,n[r]));return e},xgScaleTuning:function(t,n){var e=[];if(12!=n.length)throw RangeError("Wrong input size: "+n.length);for(var r=0;r<12;r++)e.push(Yt.xgOctaveTuning.call(this,t,r,n[r]));return e},xgScaleTuningF:function(t,n){var e=[];if(12!=n.length)throw RangeError("Wrong input size: "+n.length);for(var r=0;r<12;r++)e.push(Yt.xgOctaveTuningF.call(this,t,r,n[r]));return e}};function nn(t,n){var e=new It;return e.ff=Ot(t),e.dd=void 0===n?"":function(t){t=""+t;for(var n=0;n<t.length;n++)t.charCodeAt(n)>255&&Bt(t[n]);return t}(n),e}var en={smf:function(t){if(t instanceof It)return new It(t);var n=t instanceof Array?t:arguments,e=Ot(n[0]),r="";return 2==n.length?r=hn(n[1]):n.length>2&&(r=hn(Array.prototype.slice.call(n,1))),nn(e,r)},smfSeqNumber:function(t){if(t==parseInt(t)){if(t<0||t>65535)throw RangeError("Sequence number out of range: "+t);t=String.fromCharCode(t>>8)+String.fromCharCode(255&t)}else if(0==(t=""+t).length)t="\0\0";else if(1==t.length)t="\0"+t;else if(t.length>2)throw RangeError("Sequence number out of range"+_n(t));return nn(0,t)},smfText:function(t){return nn(1,mt.lib.toUTF8(t))},smfCopyright:function(t){return nn(2,mt.lib.toUTF8(t))},smfSeqName:function(t){return nn(3,mt.lib.toUTF8(t))},smfInstrName:function(t){return nn(4,mt.lib.toUTF8(t))},smfLyric:function(t){return nn(5,mt.lib.toUTF8(t))},smfMarker:function(t){return nn(6,mt.lib.toUTF8(t))},smfCuePoint:function(t){return nn(7,mt.lib.toUTF8(t))},smfProgName:function(t){return nn(8,mt.lib.toUTF8(t))},smfDevName:function(t){return nn(9,mt.lib.toUTF8(t))},smfChannelPrefix:function(t){if(t==parseInt(t))J(t),t=String.fromCharCode(t);else if(0==(t=""+t).length)t="\0";else if(t.length>1||t.charCodeAt(0)>15)throw RangeError("Channel number out of range"+_n(t));return nn(32,t)},smfMidiPort:function(t){if(t==parseInt(t)){if(t<0||t>127)throw RangeError("Port number out of range: "+t);t=String.fromCharCode(t)}else if(0==(t=""+t).length)t="\0";else if(t.length>1||t.charCodeAt(0)>127)throw RangeError("Port number out of range"+_n(t));return nn(33,t)},smfEndOfTrack:function(t){if(""!=hn(t))throw RangeError("Unexpected data"+_n(hn(t)));return nn(47)},smfTempo:function(t){if(3==(""+t).length)return nn(81,t);if(t==parseInt(t)&&t>0&&t<=16777215)return nn(81,String.fromCharCode(t>>16)+String.fromCharCode(t>>8&255)+String.fromCharCode(255&t));throw RangeError("Out of range"+_n(hn(t)))},smfBPM:function(t){return en.smfTempo(Math.round(6e7/t))},smfSMPTE:function(t){if(t instanceof vt)return nn(84,String.fromCharCode(t.hour)+String.fromCharCode(t.minute)+String.fromCharCode(t.second)+String.fromCharCode(t.frame)+String.fromCharCode(t.quarter%4*25));if(5==(""+t).length)return nn(84,t);var n=t instanceof Array?t:Array.prototype.slice.call(arguments);return n.splice(0,0,30),en.smfSMPTE(new vt(n))},smfTimeSignature:function(t,n,e,r){var i,o,s,a,u=(""+t).match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);if(u){if(i=parseInt(u[1]),o=parseInt(u[2]),i>0&&i<256&&o>0&&!(o&o-1)){for(s=o,o=0,s>>=1;s;s>>=1)o++;return s=n==parseInt(n)?n:24,a=e==parseInt(e)?e:8,nn(88,String.fromCharCode(i)+String.fromCharCode(o)+String.fromCharCode(s)+String.fromCharCode(a))}if(4==(""+t).length)return nn(88,t)}else if(t==parseInt(t)&&n==parseInt(n)){if(t>0&&t<256&&n>0&&!(n&n-1)){for(i=t,o=0,s=n,s>>=1;s;s>>=1)o++;return s=e==parseInt(e)?e:24,a=r==parseInt(r)?r:8,nn(88,String.fromCharCode(i)+String.fromCharCode(o)+String.fromCharCode(s)+String.fromCharCode(a))}if(4==(""+t).length)return nn(88,t);t=t+"/"+n}else if(4==(""+t).length)return nn(88,t);throw RangeError("Wrong time signature"+_n(hn(""+t)))},smfKeySignature:function(t){var n=(t=""+t).match(/^\s*([A-H][b#]?)\s*(|maj|major|dur|m|min|minor|moll)\s*$/i);if(n){var e={CB:0,GB:1,DB:2,AB:3,EB:4,BB:5,F:6,C:7,G:8,D:9,A:10,E:11,B:12,H:12,"F#":13,"C#":14,"G#":15,"D#":16,"A#":17}[n[1].toUpperCase()],r={"":0,MAJ:0,MAJOR:0,DUR:0,M:1,MIN:1,MINOR:1,MOLL:1}[n[2].toUpperCase()];void 0!==e&&void 0!==r&&(r&&(e-=3),(e-=7)>=-7&&e<0?t=String.fromCharCode(256+e)+String.fromCharCode(r):e>=0&&e<=7&&(t=String.fromCharCode(e)+String.fromCharCode(r)))}if(2==t.length&&t.charCodeAt(1)<=1&&(t.charCodeAt(0)<=7||t.charCodeAt(0)<=255&&t.charCodeAt(0)>=249))return nn(89,t);throw RangeError("Incorrect key signature"+_n(t))},smfSequencer:function(t){return nn(127,hn(t))}},rn={};function on(t,n){It[t]=function(){return new It(n.apply(this,arguments))},rn[t]=function(){return this.send(n.apply(this,arguments))}}function sn(t){I(rn,function(n){t.prototype[n]=rn[n]})}I(Kt,function(t){on(t,Kt[t])}),I(Yt,function(t){on(t,Yt[t])}),I(en,function(t){var n,e;n=t,e=en[t],It[n]=function(){return e.apply(this,arguments)},rn[n]=function(){return this.send(e.apply(this,arguments))}}),I(tn,function(t){var n,e;n=t,e=tn[t],It[n]=function(){var t,n=[],r=e.apply(this,arguments);for(t=0;t<r.length;t++)n.push(new It(r[t]));return n},rn[n]=function(){for(var t=e.apply(this,arguments),n=this,r=0;r<t.length;r++)n=n.send(t[r]);return n}}),I(Qt,function(t){var n,e;e=Qt[t],It[n=t]=function(){return new It(e.apply(this,void 0===this._ch?arguments:[this._ch].concat(Array.prototype.slice.call(arguments))))},rn[n]=function(){if(void 0!==this._master){var t=new It(e.apply(this,[this._master].concat(Array.prototype.slice.call(arguments))));return t._mpe=t[1],this.send(t)}return this.send(e.apply(this,void 0===this._ch?arguments:[this._ch].concat(Array.prototype.slice.call(arguments))))}}),I(Jt,function(t){var n,e;n=t,e=Jt[t],It[n]=function(){return new It(e.apply(this,void 0===this._ch?arguments:[this._ch].concat(Array.prototype.slice.call(arguments))))},rn[n]=function(){if(void 0!==this._master){var t,n=Array.prototype.slice.call(arguments);n.length<e.length?n=[this._master].concat(n):(t=Lt(n[0]),n[0]=this._master);var r=new It(e.apply(this,n));return r._mpe=t,this.send(r)}return this.send(e.apply(this,void 0===this._ch?arguments:[this._ch].concat(Array.prototype.slice.call(arguments))))}}),I($t,function(t){var n,e;n=t,e=$t[t],It[n]=function(){var t,n=[],r=e.apply(this,void 0===this._ch?arguments:[this._ch].concat(Array.prototype.slice.call(arguments)));for(t=0;t<r.length;t++)n.push(new It(r[t]));return n},rn[n]=function(){var t,n,r;if(void 0!==this._master){var i,o=Array.prototype.slice.call(arguments);for(o.length<e.length?o=[this._master].concat(o):(i=Lt(o[0]),o[0]=this._master),n=e.apply(this,o),r=this,t=0;t<n.length;t++){var s=It(n[t]);s._mpe=i,r=r.send(s)}return r}for(n=e.apply(this,void 0===this._ch?arguments:[this._ch].concat(Array.prototype.slice.call(arguments))),r=this,t=0;t<n.length;t++)r=r.send(n[t]);return r}}),sn(j);var an={a:10,b:11,c:12,d:13,e:14,f:15,A:10,B:11,C:12,D:13,E:14,F:15};for(e=0;e<16;e++)an[e]=e;function un(t){for(var n=[],e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function hn(t){return t instanceof Array?function(t){for(var n="",e=0;e<t.length;e++)n+=String.fromCharCode(t[e]);return n}(t):void 0===t?"":""+t}function cn(t){return(t<16?"0":"")+t.toString(16)}function fn(t){for(var n=[],e=0;e<t.length;e++)n.push(cn(t[e]));return n.join(" ")}function pn(t){for(var n=[],e=0;e<t.length;e++)e&&e%4==0&&n.push(" "),n.push(cn(t[e]));return n.join("")}function ln(t){for(var n="",e=0;e<t.length;e++)"\n"==t[e]?n+="\\n":"\r"==t[e]?n+="\\r":"\t"==t[e]?n+="\\t":t.charCodeAt(e)<32?n+="\\x"+cn(t.charCodeAt(e)):n+=t[e];return n}function dn(t){return t.length?": "+fn(un(t)):""}function _n(t){return t.length?": "+ln(mt.lib.fromUTF8(t)):""}function gn(t){void 0===t?this._cc={}:this._cc[t]={}}function mn(t){var n,e="";for(n=0;n<t.length&&t[n];n++)e+=String.fromCharCode(t[n]);return mt.lib.fromUTF8(e)}function vn(t){var n,e,r,i,o,s,a,u,h,c="x",f="x";if(t.isMidi2?(r=t[0]>>4,e=c=(15&t[0]).toString(16),this._cc[e]||(this._cc[e]={}),2==r?n=new It(t.slice(1)):3==r?(i=t[1]>>4,o=15&t[1],s=t.slice(2,2+o),0==i&&(n=new It([240].concat(s,[247])),this._cc[e].sx=void 0),1==i&&(this._cc[e].sx=s),2==i&&this._cc[e].sx&&(this._cc[e].sx=this._cc[e].sx.concat(s)),3==i&&this._cc[e].sx&&(s=this._cc[e].sx.concat(s),n=new It([240].concat(s,[247])),this._cc[e].sx=void 0)):4==r?(i=t[1]>>4,e=c+(f=(15&t[1]).toString(16)),this._cc[e]||(this._cc[e]={}),12==i&&(1&t[3]&&(this._cc[e].bm=t[6],this._cc[e].bl=t[7]),t._bm=this._cc[e].bm,t._bl=this._cc[e].bl,mt.MIDI.programName&&t.label(mt.MIDI.programName(t[4],t._bm,t._bl)))):13==r&&(i=t[1]>>6,48&t[1]||(f=(15&t[1]).toString(16)),e=c+f,this._cc[e]||(this._cc[e]={}),s=t.slice(4),0==i&&(t.label(mn(s)),this._cc[e].tx=void 0),1==i&&(this._cc[e].tx=s),2==i&&this._cc[e].tx&&(this._cc[e].tx=this._cc[e].tx.concat(s)),3==i&&this._cc[e].tx&&(s=this._cc[e].tx.concat(s),t.label(mn(s)),this._cc[e].tx=void 0))):n=t,!n||!n.length||n[0]<128)return t;if(255==n[0])return this._clear(),t;if(i=n[0]>>4,f=(15&n[0]).toString(16),e=15==i?c:c+f,this._cc[e]||(this._cc[e]={}),12==i)n._bm=this._cc[e].bm,n._bl=this._cc[e].bl,mt.MIDI.programName&&t.label(mt.MIDI.programName(n[1],n._bm,n._bl));else if(11==i)switch(n[1]){case 0:this._cc[e].bm=n[2];break;case 32:this._cc[e].bl=n[2];break;case 98:this._cc[e].nl=n[2],this._cc[e].rn="n";break;case 99:this._cc[e].nm=n[2],this._cc[e].rn="n";break;case 100:this._cc[e].rl=n[2],this._cc[e].rn="r";break;case 101:this._cc[e].rm=n[2],this._cc[e].rn="r";break;case 6:case 38:case 96:case 97:"r"==this._cc[e].rn&&(n._rm=this._cc[e].rm,n._rl=this._cc[e].rl,t.label(function(t,n){var e=void 0===t?"??":cn(t),r=void 0===n?"??":cn(n),i={"0000":"Pitch Bend Sensitivity","0001":"Channel Fine Tuning","0002":"Channel Coarse Tuning","0003":"Select Tuning Program","0004":"Select Tuning Bank","0005":"Vibrato Depth Range","7f7f":"NONE"}[e+""+r];return"RPN "+e+" "+r+(i?": "+i:"")}(this._cc[e].rm,this._cc[e].rl))),"n"==this._cc[e].rn&&(n._nm=this._cc[e].rm,n._nl=this._cc[e].nl,t.label((u=this._cc[e].nm,h=this._cc[e].nl,"NRPN "+(void 0===u?"??":cn(u))+" "+(void 0===h?"??":cn(h)))))}else n.isFullSysEx()&&(127==n[1]?4==n[3]?(a={1:"Master Volume",2:"Master Balance",3:"Master Fine Tuning",4:"Master Coarse Tuning"}[n[4]])&&t.label(a):8==n[3]&&(a={2:"Note Tuning",7:"Note Tuning, Bank",8:"Scale Tuning, 1 byte format",9:"Scale Tuning, 2 byte format"}[n[4]])&&t.label(a):126==n[1]?6==n[3]?1==n[4]?t.label("Device ID Request"):2==n[4]&&t.label("Device ID Response"):8==n[3]?(a={0:"Bulk Tuning Dump Request",1:"Bulk Tuning Dump",3:"Bulk Tuning Dump Request, Bank",4:"Bulk Tuning Dump, Bank",5:"Scale Tuning Dump, 1 byte format",6:"Scale Tuning Dump, 2 byte format",7:"Note Tuning, Bank",8:"Scale Tuning, 1 byte format",9:"Scale Tuning, 2 byte format"}[n[4]])&&t.label(a):9==n[3]&&(1==n[4]?(t.label("GM1 System On"),this._clear(c),this._cc[c].gm="1"):2==n[4]?(t.label("GM System Off"),this._clear(c),this._cc[c].gm="0"):3==n[4]&&(t.label("GM2 System On"),this._clear(c),this._cc[c].gm="2")):67==n[1]?16==(240&n[2])&&76==n[3]&&(0==n[4]&&0==n[5]&&126==n[6]&&0==n[7]?(t.label("XG System On"),this._clear(c),this._cc[c].gm="Y"):0==n[4]&&0==n[5]&&0==n[6]?t.label("XG Master Tuning"):0==n[4]&&0==n[5]&&4==n[6]?t.label("XG Master Volume"):0==n[4]&&0==n[5]&&6==n[6]?t.label("XG Master Transpose"):8==n[4]&&n[5]<16&&n[6]>=65&&n[6]<=76?t.label("XG Scale Tuning"):t.label("XG Parameter")):65==n[1]&&66==n[3]&&18==n[4]&&(64==n[5]&&(0==n[6]?127==n[7]&&0==n[8]&&65==n[9]?(t.label("GS Reset"),this._clear(c),this._cc[c].gm="R"):0==n[7]?t.label("GS Master Tuning"):4==n[7]?t.label("GS Master Volume"):5==n[7]?t.label("GS Master Transpose"):t.label("GS Parameter"):16==(240&n[6])&&21==n[7]?t.label("GS Drum Part Change"):16==(240&n[6])&&n[7]>=64&&n[7]<=75?t.label("GS Scale Tuning"):t.label("GS Parameter")),65==n[5]&&t.label("GS Parameter")));return t}function yn(){var t=new j;return t._clear=gn,t._read=vn,t._receive=function(t){this._emit(this._read(t))},t.gm=function(t){return void 0===t&&(t="x"),this._cc[t]&&this._cc[t].gm||0},t._clear(),t._resume(),t}function Cn(){var t=this instanceof Cn?this:t=new Cn;return t.reset(),arguments.length&&Cn.prototype.setup.apply(t,arguments),t}function bn(t){var n,e=this instanceof bn?this:e=new bn;if(t instanceof bn)return e._from=t._from.slice(),I(t,function(n){"_from"!=n&&(e[n]=t[n])}),e;e._from=[],void 0===t&&(t=[0,0,0,0]);var r=t instanceof Array?t:arguments;for(e.length=0,n=0;n<r.length;n++)((i=r[n])!=parseInt(i)||i<0||i>255)&&Bt(r[n]),e.push(i);if(e.length!=[4,4,4,8,8,16,4,4,8,8,8,12,12,16,16,16][e[0]>>4])throw RangeError("Wrong UMP size");return e}function Mn(){}It.prototype.getChannel=function(){if(32==this.ff&&1==this.dd.length&&this.dd.charCodeAt(0)<16)return this.dd.charCodeAt(0);var t=this[0];return void 0===t||t<128||t>239?void 0:15&t},It.prototype.setChannel=function(t){if(void 0===(t=an[t]))return this;if(32==this.ff)this.dd=String.fromCharCode(t);else{var n=this[0];void 0!==n&&n>=128&&n<=239&&(this[0]=240&n|t)}return this},It.prototype.getNote=function(){var t=this[0];if(!(void 0===t||t<128||t>175))return this[1]},It.prototype.setNote=function(t){var n=this[0];return void 0===n||n<128||n>175||void 0!==(t=It.noteValue(t))&&(this[1]=t),this},It.prototype.getVelocity=function(){var t=this[0];if(!(void 0===t||t<128||t>159))return this[2]},It.prototype.setVelocity=function(t){var n=this[0];return void 0===n||n<128||n>159||(t=parseInt(t))>=0&&t<128&&(this[2]=t),this},It.prototype.getSysExId=function(){if(240==this[0])return this[2]},It.prototype.setSysExId=function(t){return 240==this[0]&&this.length>2&&(t=parseInt(t))>=0&&t<128&&(this[2]=t),this},It.prototype.getData=function(){if(void 0!==this.dd)return this.dd.toString()},It.prototype.setData=function(t){return this.dd=hn(t),this},It.prototype.getText=function(){if(void 0!==this.dd)return t=this.ff,n=this.dd,function(t,n){return 127==t&&void 0!==n&&67==n.charCodeAt(0)&&123==n.charCodeAt(1)}(t,n)&&1==n.charCodeAt(2)?function(t,n){if(t>=0&&t<=127&&n>=0&&n<=127){var e=15&t,r=t>>4;return e>0&&e<8&&r<7?(e=["C","D","E","F","G","A","B"][e-1]+["bbb","bb","b","","#","##","###"][r],n>34?e+"?":e+["","6","Maj7","Maj7(#11)","(9)","Maj7(9)","6(9)","aug","m","m6","m7","m7b5","m(9)","m7(9)","m7(11)","m+7","m+7(9)","dim","dim7","7","7sus4","7b5","7(9)","7(#11)","7(13)","7(b9)","7(b13)","7(#9)","Maj7aug","7aug","1+8","1+5","sus4","1+2+5","cc"][n]):"-"}return"-"}(this.dd.charCodeAt(3),this.dd.charCodeAt(4)):mt.lib.fromUTF8(this.dd);var t,n;if(this.isMidiSoft()){for(var e=[],r=6;r<this.length-1;r++)e.push(String.fromCharCode(this[r]));return e.join("")}},It.prototype.setText=function(t){return this.dd=mt.lib.toUTF8(t),this},It.prototype.getTempo=function(){if(81==this.ff&&void 0!==this.dd)return 65536*this.dd.charCodeAt(0)+256*this.dd.charCodeAt(1)+this.dd.charCodeAt(2)},It.prototype.getBPM=function(){var t=this.getTempo();if(t)return 6e7/t},It.prototype.getTimeSignature=function(){if(88==this.ff&&void 0!==this.dd)return[this.dd.charCodeAt(0),1<<this.dd.charCodeAt(1)]},It.prototype.getTimeSignature4=function(){if(88==this.ff&&void 0!==this.dd){var t=[this.dd.charCodeAt(0),1<<this.dd.charCodeAt(1)];return 4==this.dd.length&&t.push(this.dd.charCodeAt(2),this.dd.charCodeAt(3)),t}},It.prototype.getKeySignature=function(){if(89==this.ff&&void 0!==this.dd){var t=this.dd.charCodeAt(0),n=this.dd.charCodeAt(1);if(128&t&&(t-=256),t>=-7&&t<=7&&n>=0&&n<=1)return[t,["Cb","Gb","Db","Ab","Eb","Bb","F","C","G","D","A","E","B","F#","C#","G#","D#","A#"][n?t+10:t+7],!!n]}},It.prototype.isNoteOn=function(){var t=this[0];return!(void 0===t||t<144||t>159)&&this[2]>0},It.prototype.isNoteOff=function(){var t=this[0];return!(void 0===t||t<128||t>159)&&(t<144||0==this[2])},It.prototype.isSysEx=function(){return 240==this[0]},It.prototype.isFullSysEx=function(){return 240==this[0]&&247==this[this.length-1]},It.prototype.isMidiSoft=function(){return this.isFullSysEx()&&0==this[1]&&32==this[2]&&36==this[3]&&0==this[4]},It.prototype.isSMF=function(){return this.ff>=0&&this.ff<=127},It.prototype.isEOT=function(){return 47==this.ff},It.prototype.isText=function(){return 1==this.ff},It.prototype.isCopyright=function(){return 2==this.ff},It.prototype.isSeqName=function(){return 3==this.ff},It.prototype.isInstrName=function(){return 4==this.ff},It.prototype.isLyric=function(){return 5==this.ff},It.prototype.isMarker=function(){return 6==this.ff},It.prototype.isCuePoint=function(){return 7==this.ff},It.prototype.isProgName=function(){return 8==this.ff},It.prototype.isDevName=function(){return 9==this.ff},It.prototype.isTempo=function(){return 81==this.ff},It.prototype.isTimeSignature=function(){return 88==this.ff},It.prototype.isKeySignature=function(){return 89==this.ff},It.prototype.isGmReset=function(){return this.match([240,126,[0,0],9,[0,0],247])},It.prototype.isGsReset=function(){return this.match([240,65,[0,0],66,18,64,0,127,0,65,247])},It.prototype.isXgReset=function(){return this.match([240,67,[16,240],76,0,0,126,0,247])},It.prototype.match=function(t){var n,e;for(n=0;n<t.length;n++)if(void 0===(e=t[n][1])){if(this[n]!=t[n])return!1}else if((this[n]&e)!=(t[n][0]&e))return!1;return!0},It.prototype.label=function(t){return this.lbl=this.lbl?this.lbl+", "+t:t,this},It.prototype.toString=function(){return this.lbl?this._str()+" ("+this.lbl+")":this._str()},It.prototype._str=function(){var t,n;if(this.length)t=fn(this);else{if(void 0===this.ff)return"empty";t="ff"+cn(this.ff)}return(n=this._string())?t+" -- "+n:t},It.prototype._string=function(){var t,n="";if(!this.length){if(0==this.ff)n+="Sequence Number: "+function(t){for(var n=0,e=0;e<t.length;e++)n=(n<<8)+t.charCodeAt(e);return n}(this.dd);else if(this.ff>0&&this.ff<10)n+=["","Text","Copyright","Sequence Name","Instrument Name","Lyric","Marker","Cue Point","Program Name","Device Name"][this.ff]+_n(this.dd);else if(32==this.ff)n+="Channel Prefix"+dn(this.dd);else if(33==this.ff)n+="MIDI Port"+dn(this.dd);else if(47==this.ff)n+="End of Track"+dn(this.dd);else if(81==this.ff){n+="Tempo: "+Math.round(100*this.getBPM())/100+" bpm"}else if(84==this.ff)n+="SMPTE Offset: "+xt(un(this.dd));else if(88==this.ff){var e=1<<this.dd.charCodeAt(1);n+="Time Signature: "+this.dd.charCodeAt(0)+"/"+e,n+=" "+this.dd.charCodeAt(2)+" "+this.dd.charCodeAt(3)}else if(89==this.ff){n+="Key Signature: ";var r=this.getKeySignature();r?(n+=r[1],r[2]&&(n+=" min")):n+="invalid"}else if(127==this.ff){if(67==this.dd.charCodeAt(0)&&123==this.dd.charCodeAt(1))return n+="[XF:"+cn(this.dd.charCodeAt(2))+"]",n+=(t={0:"Version",1:"Chord",2:"Rehearsal Mark",3:"Phrase Mark",4:"Max Phrase Mark",5:"Fingering Number",12:"Guide Track Flag",16:"Guitar Info",18:"Chord Voicing",127:"XG Song Data Number"}[this.dd.charCodeAt(2)])?" "+t:"",n+=": ",0==this.dd.charCodeAt(2)?n+this.dd.substring(3,7)+" "+fn(un(this.dd.substring(7))):1==this.dd.charCodeAt(2)?n+this.getText():n+fn(un(this.dd.substring(3)));n+="Sequencer Specific"+dn(this.dd)}else n+="SMF"+dn(this.dd);return n}if(t={241:"MIDI Time Code",242:"Song Position",243:"Song Select",244:"Undefined",245:"Undefined",246:"Tune request",248:"Timing clock",249:"Undefined",250:"Start",251:"Continue",252:"Stop",253:"Undefined",254:"Active Sensing",255:"Reset"}[this[0]])return t;if(this.isMidiSoft())return(t=ln(this.getText()))&&(t=" "+t),"[K:"+cn(this[5])+"]"+t;var i=this[0]>>4;return(t={8:"Note Off",10:"Aftertouch",12:"Program Change",13:"Channel Aftertouch",14:"Pitch Wheel"}[i])?t:9==i?this[2]?"Note On":"Note Off":11!=i?n:(t={0:"Bank Select MSB",1:"Modulation Wheel MSB",2:"Breath Controller MSB",4:"Foot Controller MSB",5:"Portamento Time MSB",6:"Data Entry MSB",7:"Channel Volume MSB",8:"Balance MSB",10:"Pan MSB",11:"Expression Controller MSB",12:"Effect Control 1 MSB",13:"Effect Control 2 MSB",16:"General Purpose Controller 1 MSB",17:"General Purpose Controller 2 MSB",18:"General Purpose Controller 3 MSB",19:"General Purpose Controller 4 MSB",31:"Karaoke",32:"Bank Select LSB",33:"Modulation Wheel LSB",34:"Breath Controller LSB",36:"Foot Controller LSB",37:"Portamento Time LSB",38:"Data Entry LSB",39:"Channel Volume LSB",40:"Balance LSB",42:"Pan LSB",43:"Expression Controller LSB",44:"Effect control 1 LSB",45:"Effect control 2 LSB",48:"General Purpose Controller 1 LSB",49:"General Purpose Controller 2 LSB",50:"General Purpose Controller 3 LSB",51:"General Purpose Controller 4 LSB",64:"Damper Pedal",65:"Portamento",66:"Sostenuto",67:"Soft Pedal",68:"Legato",69:"Hold 2",70:"Sound Variation",71:"Filter Resonance",72:"Release Time",73:"Attack Time",74:"Brightness",75:"Decay Time",76:"Vibrato Rate",77:"Vibrato Depth",78:"Vibrato Delay",79:"Sound Controller 10",80:"General Purpose Controller 5",81:"General Purpose Controller 6",82:"General Purpose Controller 7",83:"General Purpose Controller 8",84:"Portamento Control",88:"High Resolution Velocity Prefix",91:"Effects 1 Depth",92:"Effects 2 Depth",93:"Effects 3 Depth",94:"Effects 4 Depth",95:"Effects 5 Depth",96:"Data Increment",97:"Data Decrement",98:"Non-Registered Parameter Number LSB",99:"Non-Registered Parameter Number MSB",100:"Registered Parameter Number LSB",101:"Registered Parameter Number MSB",120:"All Sound Off",121:"Reset All Controllers",122:"Local Control On/Off",123:"All Notes Off",124:"Omni Mode Off",125:"Omni Mode On",126:"Mono Mode On",127:"Poly Mode On"}[this[1]],this[1]>=64&&this[1]<=69&&(t+=this[2]<64?" Off":" On"),t||(t="Undefined"),t)},It.prototype._stamp=function(t){return this._from.push(t._orig?t._orig:t),this},It.prototype._unstamp=function(t){if(void 0===t)this._from=[];else{t._orig&&(t=t._orig);var n=this._from.indexOf(t);n>-1&&this._from.splice(n,1)}return this},It.prototype._stamped=function(t){t._orig&&(t=t._orig);for(var n=0;n<this._from.length;n++)if(this._from[n]==t)return!0;return!1},mt.MIDI=It,x.prototype.MIDI=It,mt.Context=yn,x.prototype.Context=yn,Cn.validate=function(t){var n=t instanceof Array?t:arguments;if(n[0]!=parseInt(n[0])||n[0]<0||n[0]>14)throw RangeError("Bad master channel value: "+n[0]);if(n[1]!=parseInt(n[1])||n[1]<0||n[0]+n[1]>15)throw RangeError("Bad zone size value: "+n[1])},Cn.prototype.reset=function(){for(var t=0;t<16;t++)this[t]={band:0,master:t}},Cn.prototype.setup=function(t,n){var e;Cn.validate(t,n);var r=t+n;if((this[t].master!=t||this[t].band!=n)&&(n||this[t].band)){for(this[t].band?r<(e=t+this[t].band)&&(r=e):this[t].master==t-1?(e=t-1,r<(e+=this[e].band)&&(r=e),this[t-1]={band:0,master:t-1}):this[t].master!=t&&(e=this[t].master,r<(e+=this[e].band)&&(r=e),this[this[t].master].band=t-this[t].master-1),this[t].master=t,this[t].band=n,e=t+1;e<=t+n;e++)this[e].band&&r<e+this[e].band&&(r=e+this[e].band),this[e]={band:0,master:t};for(;e<=r;e++)this[e]={band:0,master:e}}},Cn.prototype.filter=function(t){var n=t.getChannel();if(!this[n]||!this[this[n].master].band)return t;var e,r,i,o=this[n].master,s=this[o].band;if(void 0!==t._mpe){for(i=256,e=o+1;e<=o+s;e++)if(this[e].notes){for(i>this[e].notes.length&&(n=e,i=this[e].notes.length),r=0;r<this[e].notes.length;r++)if(this[e].notes[r]==t._mpe){n=e,i=-1;break}}else i>0&&(n=e,i=0);t.setChannel(n),t._mpe=void 0}return n==o||(t.isNoteOn()?(this[n].notes||(this[n].notes=[]),M(this[n].notes,t.getNote())):t.isNoteOff()&&this[n].notes&&S(this[n].notes,t.getNote())),t},mt.MPE=Cn,bn.prototype=[],bn.prototype.constructor=bn,bn.prototype.isMidi=function(){return 2},bn.prototype.isMidi2=!0,bn.prototype.dump=function(){var t,n="";for(t=0;t<this.length;t++)n+=String.fromCharCode(this[t]);return n},Mn.prototype=bn,bn._sxid=127,bn.sxId=function(t){if(void 0===t&&(t=bn._sxid),t==this._sxid)return this;t=Nt(t);var n=new Mn;return n._ch=this._ch,n._gr=this._gr,n._sxid=t,n},bn.ch=function(t){if(t==this._ch||void 0===t&&void 0===this._ch)return this;var n=new Mn;return void 0!==t&&(t=Et(t)),n._ch=t,n._gr=this._gr,n._sxid=this._sxid,n},bn.gr=function(t){if(t==this._gr||void 0===t&&void 0===this._gr)return this;var n=new Mn;return void 0!==t&&(t=Ft(t)),n._ch=this._ch,n._gr=t,n._sxid=this._sxid,n},bn.prototype.getGroup=function(){if(this[0]){var t=this[0]>>4;return 1==t||2==t||3==t||4==t||5==t||13==t?15&this[0]:void 0}};var Sn=[0,0,0,0,0,0,0,0,0,0,0,0,0];function xn(t,n,e,r){return void 0!==n?[Ot(t),Ot(n),Ot(e),Ot(r)]:(t=function(t){return(t!=parseInt(t)||t<0||t>4294967295)&&Bt(t),parseInt(t)}(t),[t>>24&255,t>>16&255,t>>8&255,255&t])}function In(t){return(t=Math.floor(4294967296*t))>4294967295?4294967295:t<0?0:t}var Tn={noop:function(){return[0,0,0,0]},umpClock:function(t){return[0,16,(t=Rt(t))>>8,255&t]},umpTimestamp:function(t){return[0,32,(t=Rt(t))>>8,255&t]},umpTicksPQN:function(t){return[0,48,(t=Rt(t))>>8,255&t]},umpDelta:function(t){return[0,64+((t=function(t){if(t!=parseInt(t)||t<0||t>1048575)throw RangeError("Expected a 20-bit value: "+t);return parseInt(t)}(t=t||0))>>16),t>>8&255,255&t]},umpStartClip:function(){return[240,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},umpEndClip:function(){return[240,33,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},wn={umpTempo:function(t,n){return[208+Ft(t),16,0,0].concat(xn(n),[0,0,0,0,0,0,0,0])},umpBPM:function(t,n){return wn.umpTempo(t,Math.round(6e9/n))},umpTimeSignature:function(t,n,e){var r,i,o,s=(""+n).match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);if(s?(r=parseInt(s[1]),i=parseInt(s[2])):n==parseInt(n)&&e==parseInt(e)&&(r=parseInt(n),i=parseInt(e)),r>0&&r<256&&i>0&&!(i&i-1)){for(o=0,i>>=1;i;i>>=1)o++;if((i=Math.round(32*r/(1<<o)))<256)return[208+Ft(t),16,0,1,r,o,i,0,0,0,0,0,0,0,0,0]}throw RangeError("Wrong time signature "+n+(void 0===e?"":"/"+e))}},An={umpMetadata:function(t,n){return Pn.umpCustomText(t,0,1,1,0,n)},umpProjectName:function(t,n){return Pn.umpCustomText(t,0,1,1,1,n)},umpCompositionName:function(t,n){return Pn.umpCustomText(t,0,1,1,2,n)},umpClipName:function(t,n){return Pn.umpCustomText(t,0,1,1,3,n)},umpCopyright:function(t,n){return Pn.umpCustomText(t,0,1,1,4,n)},umpComposerName:function(t,n){return Pn.umpCustomText(t,0,1,1,5,n)},umpLyricistName:function(t,n){return Pn.umpCustomText(t,0,1,1,6,n)},umpArrangerName:function(t,n){return Pn.umpCustomText(t,0,1,1,7,n)},umpPublisherName:function(t,n){return Pn.umpCustomText(t,0,1,1,8,n)},umpPerformerName:function(t,n){return Pn.umpCustomText(t,0,1,1,9,n)},umpAccPerformerName:function(t,n){return Pn.umpCustomText(t,0,1,1,10,n)},umpRecordingDate:function(t,n){return Pn.umpCustomText(t,0,1,1,11,n)},umpRecordingLocation:function(t,n){return Pn.umpCustomText(t,0,1,1,12,n)},umpText:function(t,n){return Pn.umpCustomText(t,0,1,2,0,n)},umpLyrics:function(t,n){return Pn.umpCustomText(t,0,1,2,1,n)},umpLyricsLanguage:function(t,n){return Pn.umpCustomText(t,0,1,2,2,n)},umpRuby:function(t,n){return Pn.umpCustomText(t,0,1,2,3,n)},umpRubyLanguage:function(t,n){return Pn.umpCustomText(t,0,1,2,4,n)},umpData:function(t,n,e){var r;void 0===e&&(e=n,n=0);var i=Nn(function(t){var n,e=[];if("string"==typeof t)for(n=0;n<t.length;n++)e.push(t.charCodeAt(n));else for(n=0;n<t.length;n++)e.push(t[n]);for(n=0;n<e.length;n++)if(e[n]!=parseInt(e[n])||e[n]<0||e[n]>255)throw RangeError("Bad data");return e}(e),13);for(r=0;r<i.length;r++)i[r]=[80+Ft(t),16*Fn(i.length,r)+i[r].length,Ot(n)].concat(i[r],Sn).slice(0,16);return i}},kn=[0,6,32,38,98,99,100,101],Bn={umpNoteOn:function(t,n,e,r,i,o){return void 0===r&&(r=65535),i=i||0,o=o||0,r=Rt(r),o=Rt(o),[64+Ft(t),144+Et(n),Lt(e),Ot(i),r>>8,255&r,o>>8,255&o]},umpNoteOff:function(t,n,e,r,i,o){return i=i||0,o=o||0,r=Rt(r=r||0),o=Rt(o),[64+Ft(t),128+Et(n),Lt(e),Ot(i),r>>8,255&r,o>>8,255&o]},umpAftertouch:function(t,n,e,r,i,o,s){return[64+Ft(t),160+Et(n),Lt(e),0].concat(xn(r,i,o,s))},umpAftertouchF:function(t,n,e,r){return Bn.umpAftertouch(t,n,e,In(r))},umpControl:function(t,n,e,r,i,o,s){return kn.includes(e)&&Bt(e),[64+Ft(t),176+Et(n),Nt(e),0].concat(xn(r,i,o,s))},umpPortamento:function(t,n,e){return[64+Ft(t),176+Et(n),84,0,Lt(e),0,0,0]},umpPressure:function(t,n,e,r,i,o){return[64+Ft(t),208+Et(n),0,0].concat(xn(e,r,i,o))},umpPressureF:function(t,n,e){return Bn.umpPressure(t,n,In(e))},umpProgram:function(t,n,e,r,i){return void 0===r&&void 0===i?[64+Ft(t),192+Et(n),0,0,Lt(e),0,0,0]:void 0===i?[64+Ft(t),192+Et(n),0,1,Lt(e),0,Ut(r),qt(r)]:[64+Ft(t),192+Et(n),0,1,Lt(e),0,Nt(r),Nt(i)]},umpPitchBend:function(t,n,e,r,i,o){return[64+Ft(t),224+Et(n),0,0].concat(xn(e,r,i,o))},umpPitchBendF:function(t,n,e){return Bn.umpPitchBend(t,n,In((e+1)/2))},umpPnPitchBend:function(t,n,e,r,i,o,s){return[64+Ft(t),96+Et(n),Lt(e),0].concat(xn(r,i,o,s))},umpPnPitchBendF:function(t,n,e,r){return Bn.umpPnPitchBend(t,n,e,In((r+1)/2))},umpRPN:function(t,n,e,r,i,o,s,a){return[64+Ft(t),32+Et(n),Nt(e),Nt(r)].concat(xn(i,o,s,a))},umpNRPN:function(t,n,e,r,i,o,s,a){return[64+Ft(t),48+Et(n),Nt(e),Nt(r)].concat(xn(i,o,s,a))},umpPnRPN:function(t,n,e,r,i,o,s,a){return[64+Ft(t),0+Et(n),Lt(e),Ot(r)].concat(xn(i,o,s,a))},umpPnNRPN:function(t,n,e,r,i,o,s,a){return[64+Ft(t),16+Et(n),Lt(e),Ot(r)].concat(xn(i,o,s,a))},umpFineTuning:function(t,n,e,r,i,o){return Bn.umpRPN(t,n,0,1,e,r,i,o)},umpFineTuningF:function(t,n,e){return Bn.umpFineTuning(t,n,It.to32b(Gt((e%1+1)/2,e)))},umpCoarseTuning:function(t,n,e){return[64+Ft(t),32+Et(n),0,2,2*Nt(e),0,0,0]},umpCoarseTuningF:function(t,n,e){return Bn.umpCoarseTuning(t,n,e-e%1+64)},umpTuningProgram:function(t,n,e){return[64+Ft(t),32+Et(n),0,3,2*Nt(e),0,0,0]},umpTuningBank:function(t,n,e){return[64+Ft(t),32+Et(n),0,4,2*Nt(e),0,0,0]},umpPnManagement:function(t,n,e,r){for(var i=r.toString().split(""),o=0,s=0;s<i.length;s++)if("S"!=i[s]||1&o){if("D"!=i[s]||2&o){o=r;break}o|=2}else o|=1;return[64+Ft(t),240+Et(n),Lt(e),Ot(o),0,0,0,0]}};Bn.umpPnPressure=Bn.umpAftertouch,Bn.umpPnPressureF=Bn.umpAftertouchF,Bn.umpTranspose=Bn.umpCoarseTuningF;var Pn={umpTuningF:function(t,n,e){return[Bn.umpCoarseTuningF(t,n,e),Bn.umpFineTuningF(t,n,e)]},umpTuningA:function(t,n,e){return Pn.umpTuningF(t,n,It.shift(e))},umpCustomText:function(t,n,e,r,i,o){var s,a=[];for(o=mt.lib.toUTF8(""+o),s=0;s<o.length;s++)a.push(o.charCodeAt(s));for(a=Nn(a,12),s=0;s<a.length;s++)a[s]=[208+Ft(t),64*Fn(a.length,s)+(e?16:0)+Et(n),r,i].concat(a[s],Sn).slice(0,16);return a},umpCMetadata:function(t,n,e){return Pn.umpCustomText(t,n,0,1,0,e)},umpCProjectName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,1,e)},umpCCompositionName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,2,e)},umpCClipName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,3,e)},umpCCopyright:function(t,n,e){return Pn.umpCustomText(t,n,0,1,4,e)},umpCComposerName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,5,e)},umpCLyricistName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,6,e)},umpCArrangerName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,7,e)},umpCPublisherName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,8,e)},umpCPerformerName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,9,e)},umpCAccPerformerName:function(t,n,e){return Pn.umpCustomText(t,n,0,1,10,e)},umpCRecordingDate:function(t,n,e){return Pn.umpCustomText(t,n,0,1,11,e)},umpCRecordingLocation:function(t,n,e){return Pn.umpCustomText(t,n,0,1,12,e)},umpCText:function(t,n,e){return Pn.umpCustomText(t,n,0,2,0,e)},umpCLyrics:function(t,n,e){return Pn.umpCustomText(t,n,0,2,1,e)},umpCLyricsLanguage:function(t,n,e){return Pn.umpCustomText(t,n,0,2,2,e)},umpCRuby:function(t,n,e){return Pn.umpCustomText(t,n,0,2,3,e)},umpCRubyLanguage:function(t,n,e){return Pn.umpCustomText(t,n,0,2,4,e)}},En={};function Fn(t,n){return 1==t?0:0==n?1:n==t-1?3:2}function Nn(t,n){for(var e=[],r=t;r.length;r=r.slice(n))e.push(r.slice(0,n));return e.length?e:[[]]}function On(t,n){for(var e=Nn(n.slice(1,n.length-1),6),r=0;r<e.length;r++)e[r]=new bn([48+t,16*Fn(e.length,r)+e[r].length].concat(e[r],Sn).slice(0,8));return e}function Dn(t,n){bn[t]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1))),new bn([32+Ft(t[0])].concat(n.apply(this,t.slice(1)),Sn).slice(0,4))},En[t]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1))),this.send([32+Ft(t[0])].concat(n.apply(this,t.slice(1)),Sn).slice(0,4))}}function Rn(t){I(En,function(n){t.prototype[n]=En[n]})}function Ln(t,n){var e=256*t+n;return e?e>>9||1:0}function qn(t,n,e,r){return 16777216*t+65536*n+256*e+r>>25&127}function Un(t,n){return t.gr=n,t}function jn(t){if(t.isMidi2){var n,e,r,i=t[0]>>4,o=15&t[0];if(1==i||2==i)this._emit(Un(new It(t.slice(1)),o));else if(3==i)e=t[1]>>4,n=15&t[1],0==e?(this._emit(Un(new It([240].concat(t.slice(2,2+n),[247])),o)),this._sx[o]=void 0):1==e?this._sx[o]=t.slice(2,2+n):2==e?this._sx[o]&&(this._sx[o]=this._sx[o].concat(t.slice(2,2+n))):3==e&&(this._sx[o]&&this._emit(Un(new It([240].concat(this._sx[o],t.slice(2,2+n),[247])),o)),this._sx[o]=void 0);else if(4==i){if(n=t[1]>>4,e=15&t[1],2==n||3==n?(this._emit(Un(new It([176+e,2==n?101:99,t[2]]),o)),this._emit(Un(new It([176+e,2==n?100:98,t[3]]),o)),this._emit(Un(new It([176+e,6,t[4]>>1]),o)),this._emit(Un(new It([176+e,38,64*(1&t[4])+(t[4]>>2)]),o))):8!=n&&9!=n||this._emit(Un(new It([t[1],t[2],Ln(t[4],t[5])]),o)),10==n&&this._emit(Un(new It([t[1],t[2],qn(t[4],t[5],t[6],t[7])]),o)),11==n){if(kn.includes(t[2]))return;this._emit(Un(new It([t[1],t[2],qn(t[4],t[5],t[6],t[7])]),o))}13==n&&this._emit(Un(new It([t[1],qn(t[4],t[5],t[6],t[7])]),o)),14==n?(r=16777216*t[4]+65536*t[5]+256*t[6]+t[4]>>18,this._emit(Un(new It([t[1],127&r,r>>7&127]),o))):12==n&&(t[3]&&(this._emit(Un(new It([176+e,0,t[6]]),o)),this._emit(Un(new It([176+e,32,t[7]]),o))),this._emit(Un(new It([t[1],t[4]]),o)))}}else this._emit(t)}function Gn(t){if(t.isMidi2)this._emit(t);else{var n=t.gr>=0&&t.gr<=15?t.gr:0;if(t[0]>=128&&t[0]<240)this._emit(mt.MIDI2([32+n].concat(t.slice(),Sn).slice(0,4)));else if(t[0]>240&&t[0]<=255&&247!=t[0])this._emit(mt.MIDI2([16+n].concat(t.slice(),Sn).slice(0,4)));else if(t.isFullSysEx())for(var e=On(n,t.slice()),r=0;r<e.length;r++)this._emit(mt.MIDI2(e[r]))}}I(Tn,function(t){var n,e;e=Tn[t],bn[n=t]=function(){return new bn(e.apply(this,arguments))},En[n]=function(){return this.send(e.apply(this,arguments))}}),I(wn,function(t){var n,e;n=t,e=wn[t],bn[n]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),new bn(e.apply(this,t))},En[n]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),this.send(e.apply(this,t))}}),I(An,function(t){var n,e;e=An[t],bn[n=t]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t));for(var n=e.apply(this,t),r=0;r<n.length;r++)n[r]=new bn(n[r]);return n},En[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t));for(var n=e.apply(this,t),r=0;r<n.length;r++)this.send(n[r]);return this}}),I(Bn,function(t){var n,e;n=t,e=Bn[t],bn[n]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1))),new bn(e.apply(this,t))},En[n]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1))),this.send(e.apply(this,t))}}),I(Pn,function(t){var n,e;n=t,e=Pn[t],bn[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1)));for(var n=e.apply(this,t),r=0;r<n.length;r++)n[r]=new bn(n[r]);return n},En[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1)));for(var n=e.apply(this,t),r=0;r<n.length;r++)this.send(n[r]);return this}}),I(Kt,function(t){var n,e;e=Kt[t],bn[n=t]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),new bn([16+Ft(t[0])].concat(e.apply(this,t.slice(1)),Sn).slice(0,4))},En[n]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),this.send([16+Ft(t[0])].concat(e.apply(this,t.slice(1)),Sn).slice(0,4))}}),I(Qt,function(t){Dn(t,Qt[t])}),I(Jt,function(t){Dn(t,Jt[t])}),I($t,function(t){var n,e;n=t,e=$t[t],bn[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1)));for(var n=e.apply(this,t.slice(1)),r=0;r<n.length;r++)n[r]=new bn([32+Ft(t[0])].concat(n[r],Sn).slice(0,4));return n},En[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t)),void 0!==this._ch&&(t=[t[0]].concat([this._ch]).concat(t.slice(1)));for(var n=e.apply(this,t.slice(1)),r=this,i=0;i<n.length;i++)r=r.send([32+Ft(t[0])].concat(n[i],Sn).slice(0,4));return r}}),I(Yt,function(t){var n,e;n=t,e=Yt[t],bn[n]=function(){var t=Array.prototype.slice.call(arguments);return void 0!==this._gr&&(t=[this._gr].concat(t)),On(Ft(t[0]),e.apply(this,t.slice(1)))},En[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t));for(var n=On(Ft(t[0]),e.apply(this,t.slice(1))),r=this,i=0;i<n.length;i++)r=r.send(n[i]);return r}}),I(tn,function(t){var n,e;n=t,e=tn[t],bn[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t));for(var n=e.apply(this,t.slice(1)),r=[],i=0;i<n.length;i++)r=r.concat(On(Ft(t[0]),n[i]));return r},En[n]=function(){var t=Array.prototype.slice.call(arguments);void 0!==this._gr&&(t=[this._gr].concat(t));for(var n=e.apply(this,t.slice(1)),r=this,i=0;i<n.length;i++)for(var o=On(Ft(t[0]),n[i]),s=0;s<o.length;s++)r=r.send(o[s]);return r}}),Rn(X),bn.prototype.getTempo=function(){if(this.isTempo())return(this[4]<<24)+(this[5]<<16)+(this[6]<<8)+this[7]},bn.prototype.getBPM=function(){var t=this.getTempo();if(t)return Math.round(6e9/t)},bn.prototype.getTimeSignature=function(){if(this.isTimeSignature())return[this[4],1<<this[5]]},bn.prototype.getTicksPQN=function(){if(this.isTicksPQN())return(this[2]<<8)+this[3]},bn.prototype.getDelta=function(){if(this.isDelta())return((15&this[1])<<16)+(this[2]<<8)+this[3]},bn.prototype.getStatus=function(){return this.isFlex()?this[1]>>6:this.isData()||this.isSX()?this[1]>>4:void 0},bn.prototype.isTempo=function(){return this[0]>>4==13&&this[1]>>4==1&&0==this[2]&&0==this[3]},bn.prototype.isTimeSignature=function(){return this[0]>>4==13&&this[1]>>4==1&&0==this[2]&&1==this[3]},bn.prototype.isTicksPQN=function(){return 0==this[0]&&this[1]>>4==3},bn.prototype.isDelta=function(){return 0==this[0]&&this[1]>>4==4},bn.prototype.isStartClip=function(){return this.match([240,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0])},bn.prototype.isEndClip=function(){return this.match([240,33,0,0,0,0,0,0,0,0,0,0,0,0,0,0])},bn.prototype.isData=function(){return 80==(240&this[0])},bn.prototype.isFlex=function(){return 208==(240&this[0])},bn.prototype.isText=function(){return 208==(240&this[0])&&(1==this[2]||2==this[2])},bn.prototype.isSX=function(){return 48==(240&this[0])},bn.prototype.isNoteOn=function(){var t=(this[0]||0)>>4,n=(this[1]||0)>>4;return 4==t?9==n:2==t&&(9==n&&!!this[3])},bn.prototype.isNoteOff=function(){var t=(this[0]||0)>>4,n=(this[1]||0)>>4;return 4==t?8==n:2==t&&(8==n||9==n&&!this[3])},bn.prototype.label=It.prototype.label,bn.prototype.toString=It.prototype.toString,bn.prototype._str=function(){var t=this._string();return t?pn(this)+" -- "+t:pn(this)},bn.prototype._string=function(){var t,n,e,r=this[0]>>4;return 1==r||2==r?new It(this.slice(1))._string():(0==r?n=["NOOP","JR Clock","JR Timestamp","Ticks Per Quarter Note","Delta Ticks"][t=this[1]>>4]:3==r?n="SysEx":4==r?(n={0:"Registered Per-Note Controller",1:"Assignable Per-Note Controller",2:"Registered Controller",3:"Assignable Controller",4:"Relative Registered Controller",5:"Relative Assignable Controller",6:"Per-Note Pitch Bend",8:"Note Off",9:"Note On",10:"Poly Pressure",11:"Control Change",12:"Program Change",13:"Channel Pressure",14:"Pitch Bend",15:"Per-Note Management"}[t=this[1]>>4],11==t&&(n={84:"Portamento"}[this[2]]||n),2==t&&(e={"0000":"Pitch Bend Sensitivity","0001":"Fine Tuning","0002":"Coarse Tuning","0003":"Select Tuning Program","0004":"Select Tuning Bank","0005":"Vibrato Depth Range","7f7f":"NONE"}[cn(this[2])+""+cn(this[3])])&&(n+=": "+e)):5==r?n="Data":13==r&&(0==(t=this[2])?(n={0:"Tempo ",1:"Time Signature ",2:"Metronome",5:"Key Signature",6:"Chord Name"}[t=this[3]],0==t?n+=this.getBPM()+" BPM":1==t&&(n+=this.getTimeSignature().join("/"))):1==t?n={0:"Metadata",1:"Project Name",2:"Composition Name",3:"Clip Name",4:"Copyright",5:"Composer Name",6:"Lyricist Name",7:"Arranger Name",8:"Publisher Name",9:"Primary Performer Name",10:"Accompanying Performer Name",11:"Recording Date",12:"Recording Location"}[t=this[3]]||"Unknown Text":2==t&&(n={0:"Text",1:"Lyrics",2:"Lyrics Language",3:"Ruby",4:"Ruby Language"}[t=this[3]]||"Unknown Text")),15==r&&(n={32:"Start of Clip",33:"End of Clip"}[this[1]]),n)},bn.prototype._stamp=It.prototype._stamp,bn.prototype._unstamp=It.prototype._unstamp,bn.prototype._stamped=It.prototype._stamped,bn.prototype.match=It.prototype.match,mt.UMP=bn,x.prototype.UMP=bn,mt.MIDI2=bn,x.prototype.MIDI2=bn,mt.M2M1=function(){var t=new j;return t._sx=[],t._receive=jn,t._resume(),t.MIDI2()},x.prototype.M2M1=mt.M2M1,mt.M1M2=function(){var t=new j;return t._receive=Gn,t._resume(),t},x.prototype.M1M2=mt.M1M2,(mt.lib={}).now=h,mt.lib.schedule=c,mt.lib.R=l;var zn,Vn,Zn=[],Wn=0;try{var Qn=URL.createObjectURL(new Blob(["(",function(){!function t(){postMessage({}),setTimeout(t,0)}()}.toString(),")()"],{type:"application/javascript"})),Jn=function(){for(var t=Zn.length,n=0;n<t;n++)Zn.shift()();++Wn>20&&zn&&(zn.terminate(),zn=void 0)},Xn=function(t){Zn.push(t),Wn=0,zn||((zn=new Worker(Qn)).onmessage=Jn)};Xn(function(){mt.lib.schedule=Xn})}catch(t){}mt.lib.openMidiOut=function(t,n){var e=new j;return n._openOut(e),e._info=n._info(t),e},mt.lib.openMidiIn=function(t,n){var e=new j;return n._openIn(e),e._info=n._info(t),e},mt.lib.registerMidiOut=function(t,n){for(var e=n._info(t),r=0;r<it._outs.length;r++)if(it._outs[r].name==e.name)return!1;return e.engine=n,it._outs.push(e),w&&(N(),w._bad&&(w._repair(),w._resume())),!0},mt.lib.registerMidiIn=function(t,n){for(var e=n._info(t),r=0;r<it._ins.length;r++)if(it._ins[r].name==e.name)return!1;return e.engine=n,it._ins.push(e),w&&(N(),w._bad&&(w._repair(),w._resume())),!0},mt.lib.unregisterMidiOut=function(t){for(var n=0;n<it._outs.length;n++)if(it._outs[n].name==t)return it._outs.splice(n,n+1),w&&N(),!0;return!1},mt.lib.unregisterMidiIn=function(t){for(var n=0;n<it._ins.length;n++)if(it._ins[n].name==t)return it._ins.splice(n,n+1),w&&N(),!0;return!1},mt.lib.plug=function(t){for(var n=0;n<ot.length;n++)if(ot[n]==t)return;ot.push(t)},mt.lib.unplug=function(t){for(var n=0;n<ot.length;n++)if(ot[n]==t)return void ot.splice(n,1)},mt.lib.copyMidiHelpers=sn,mt.lib.copyMidi2Helpers=Rn,mt.lib.copyUmpHelpers=Rn,mt.lib.getAudioContext=function(){return function(){if(!Vn&&"undefined"!=typeof window){var t=window.AudioContext||window.webkitAudioContext;if(t){(Vn=new t)&&!Vn.createGain&&(Vn.createGain=Vn.createGainNode);var n=function(){if("running"!=Vn.state){Vn.resume();var t=Vn.createOscillator(),e=Vn.createGain();try{e.gain.value=0}catch(t){}e.gain.setTargetAtTime(0,Vn.currentTime,.01),t.connect(e),e.connect(Vn.destination),t.start||(t.start=t.noteOn),t.stop||(t.stop=t.noteOff),t.start(.1),t.stop(.11)}else"undefined"!=typeof document&&(document.removeEventListener("touchstart",n),document.removeEventListener("touchend",n),document.removeEventListener("mousedown",n),document.removeEventListener("keydown",n))};"undefined"!=typeof document&&(document.addEventListener("touchstart",n),document.addEventListener("touchend",n),document.addEventListener("mousedown",n),document.addEventListener("keydown",n)),n()}}}(),Vn},mt.lib.closeAudioContext=function(){Vn&&Vn.close(),Vn=void 0};var Hn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";mt.lib.fromBase64=function(t){var n,e,r,i,o,s,a="",u=0;for(t=t.replace(/[^A-Za-z0-9+/=]/g,"");u<t.length;)n=Hn.indexOf(t.charAt(u++))<<2|(i=Hn.indexOf(t.charAt(u++)))>>4,e=(15&i)<<4|(o=Hn.indexOf(t.charAt(u++)))>>2,r=(3&o)<<6|(s=Hn.indexOf(t.charAt(u++))),a+=String.fromCharCode(n),64!=o&&(a+=String.fromCharCode(e)),64!=s&&(a+=String.fromCharCode(r));return a},mt.lib.toBase64=function(t){var n,e,r,i,o,s=0,a=0,u="",h=[];if(!t)return t;do{n=(o=t.charCodeAt(s++)<<16|t.charCodeAt(s++)<<8|t.charCodeAt(s++))>>18&63,e=o>>12&63,r=o>>6&63,i=63&o,h[a++]=Hn.charAt(n)+Hn.charAt(e)+Hn.charAt(r)+Hn.charAt(i)}while(s<t.length);u=h.join("");var c=t.length%3;return c?u.slice(0,c-3)+"===".slice(c):u},mt.lib.fromUTF8=function(t){t=void 0===t?"":""+t;var n,e,r,i="";for(n=0;n<t.length;n++){if((e=t.charCodeAt(n))>255)return t;if(e<128)i+=t[n];else if(192==(224&e)){if(e=(31&e)<<6,++n>=t.length)return t;if(128!=(192&(r=t.charCodeAt(n))))return t;e+=63&r,i+=String.fromCharCode(e)}else if(224==(240&e)){if(e=(15&e)<<12,++n>=t.length)return t;if(128!=(192&(r=t.charCodeAt(n))))return t;if(e+=(63&r)<<6,++n>=t.length)return t;if(128!=(192&(r=t.charCodeAt(n))))return t;e+=63&r,i+=String.fromCharCode(e)}else if(240==(248&e)){if(e=(7&e)<<18,++n>=t.length)return t;if(128!=(192&(r=t.charCodeAt(n))))return t;if(e+=(63&r)<<12,++n>=t.length)return t;if(128!=(192&(r=t.charCodeAt(n))))return t;if(e+=(63&r)<<6,++n>=t.length)return t;if(128!=(192&(r=t.charCodeAt(n))))return t;if((e+=63&r)>1114111)return t;e-=65536,i+=String.fromCharCode(55296+(e>>10)),i+=String.fromCharCode(56320+(1023&e))}}return i},mt.lib.toUTF8=function(t){t=void 0===t?"":""+t;var n,e,r="";for(n=0;n<t.length;n++)(e=t.charCodeAt(n))<128?r+=t[n]:e<2048?(r+=String.fromCharCode(192+(e>>6)),r+=String.fromCharCode(128+(63&e))):e<65536?(r+=String.fromCharCode(224+(e>>12)),r+=String.fromCharCode(128+(e>>6&63)),r+=String.fromCharCode(128+(63&e))):(r+=String.fromCharCode(240+(e>>18)),r+=String.fromCharCode(128+(e>>12&63)),r+=String.fromCharCode(128+(e>>6&63)),r+=String.fromCharCode(128+(63&e)));return r};var Kn=[],Yn={},$n={},te=o.Promise;function ne(t,n,e){this.name=t,this.message=n,this.code=e}function ee(t,n){this.bubbles=!1,this.cancelBubble=!1,this.cancelable=!1,this.currentTarget=n,this.defaultPrevented=!1,this.eventPhase=0,this.path=[],this.port=t,this.returnValue=!0,this.srcElement=n,this.target=n,this.timeStamp=h(),this.type="statechange"}function re(t,n){this.bubbles=!1,this.cancelBubble=!1,this.cancelable=!1,this.currentTarget=t,this.data=n,this.defaultPrevented=!1,this.eventPhase=0,this.path=[],this.receivedTime=h(),this.returnValue=!0,this.srcElement=t,this.target=t,this.timeStamp=this.receivedTime,this.type="midimessage"}function ie(t,n){t&&(t.onstatechange&&t.onstatechange(new ee(t,t)),n.onstatechange&&n.onstatechange(new ee(t,n)))}function oe(t,n){var e=this,r=!1,i=null,o=null;this.type="input",this.id=n.id,this.name=n.name,this.manufacturer=n.man,this.version=n.ver,Object.defineProperty(this,"state",{get:function(){return n.connected?"connected":"disconnected"},enumerable:!0}),Object.defineProperty(this,"connection",{get:function(){return r?n.proxy?"open":"pending":"closed"},enumerable:!0}),Object.defineProperty(this,"onmidimessage",{get:function(){return o},set:function(t){p(t)?(o=t,r||e.open().then(f,f)):o=null},enumerable:!0}),Object.defineProperty(this,"onstatechange",{get:function(){return i},set:function(t){i=p(t)?t:null},enumerable:!0}),this.open=function(){return new te(function(i,o){r?i(e):n.open().then(function(){r||(r=!0,ie(e,t)),i(e)},function(){o(new ne("InvalidAccessError","Port is not available",15))})})},this.close=function(){return new te(function(i){r&&(r=!1,n.close(),ie(e,t)),i(e)})},Object.freeze(this)}function se(t){for(var n,e;t.length;){for(n=0;n<t.length&&!(t[n]==parseInt(t[n])&&t[n]>=128&&t[n]<=255&&247!=t[n]);n++);if(t.splice(0,n),!t.length)return;if(240==t[0]){for(n=1;n<t.length&&247!=t[n];n++);if(n==t.length)return;return t.splice(0,n+1)}if((e=ue(t[0])+1)>t.length)return;for(n=1;n<e&&!(t[n]!=parseInt(t[n])||t[n]<0||t[n]>=128);n++);if(n==e)return t.splice(0,n);t.splice(0,n)}}function ae(n,e,r,i){var o=this;this.id=n,this.name=e,this.man=r,this.ver=i,this.connected=!0,this.ports=[],this.pending=[],this.proxy=void 0,this.queue=[],this.onmidi=function(n){var e;for(o.queue=o.queue.concat(n.slice()),e=se(o.queue);e;e=se(o.queue))for(t=0;t<o.ports.length;t++)o.ports[t][0].onmidimessage&&(240!=e[0]||o.ports[t][1])&&o.ports[t][0].onmidimessage(new re(o,new Uint8Array(e)))}}function ue(t){return t>=128&&t<=191||t>=224&&t<=239||242==t?2:t>=192&&t<=223||241==t||243==t?1:0}"function"!=typeof te&&((te=function(t){this.executor=t}).prototype.then=function(t,n){"function"!=typeof t&&(t=f),"function"!=typeof n&&(n=f),this.executor(t,n)}),ae.prototype.open=function(){var t=this;return new te(function(n,e){var r;t.proxy||!t.connected?n():(t.pending.push([n,e]),1==t.pending.length&&mt().openMidiIn(t.name).or(function(){for(r=0;r<t.pending.length;r++)t.pending[r][1]();t.pending=[]}).and(function(){for(t.proxy=this,t.proxy.connect(t.onmidi),r=0;r<t.pending.length;r++)t.pending[r][0]();t.pending=[]}))})},ae.prototype.close=function(){var t;if(this.proxy){for(t=0;t<this.ports.length;t++)if("open"==this.ports[t].connection)return;this.proxy.close(),this.proxy=void 0}},ae.prototype.disconnect=function(){this.connected=!1,this.proxy&&(this.proxy.close(),this.proxy=void 0)},ae.prototype.reconnect=function(){var t,n,e=this,r=[];for(this.connected=!0,t=0;t<Kn.length;t++)"closed"==(n=Kn[t].inputs.get(this.id)).connection?ie(n,Kn[t]):r.push([n,Kn[t]]);r.length&&mt()._openMidiInNR(e.name).or(function(){for(t=0;t<r.length;t++)r[t][0].close()}).and(function(){for(e.proxy=this,e.proxy.connect(e.onmidi),t=0;t<r.length;t++)ie(r[t][0],r[t][1])})};var he="Failed to execute 'send' on 'MIDIOutput': ";function ce(t,n){var e=this,r=!1,i=null;this.type="output",this.id=n.id,this.name=n.name,this.manufacturer=n.man,this.version=n.ver,Object.defineProperty(this,"state",{get:function(){return n.connected?"connected":"disconnected"},enumerable:!0}),Object.defineProperty(this,"connection",{get:function(){return r?n.proxy?"open":"pending":"closed"},enumerable:!0}),Object.defineProperty(this,"onstatechange",{get:function(){return i},set:function(t){i=p(t)?t:null},enumerable:!0}),this.open=function(){return new te(function(i,o){r?i(e):n.open().then(function(){r||(r=!0,ie(e,t)),i(e)},function(){o(new ne("InvalidAccessError","Port is not available",15))})})},this.close=function(){return new te(function(i){r&&(r=!1,e.clear(),n.close(),ie(e,t)),i(e)})},this.clear=function(){},this.send=function(i,o){if(function(t,n){var e,r,i,o=[];for(e=0;e<t.length;e++)if(t[e]!=parseInt(t[e])||t[e]<0||t[e]>255)throw TypeError(he+t[e]+" is not a UInt8 value.");for(r=0,e=0;e<t.length;e++)if(r){if(t[e]>127)throw TypeError(he+"Unexpected status byte at index "+e+" ("+t[e]+").");i.push(t[e]),r--}else{if(t[e]<128)throw TypeError(he+"Running status is not allowed at index "+e+" ("+t[e]+").");if(247==t[e])throw TypeError(he+"Unexpected end of system exclusive message at index "+e+" ("+t[e]+").");if(i=[t[e]],o.push(i),240==t[e]){if(!n)throw new ne("InvalidAccessError",he+"System exclusive messag is not allowed at index "+e+" ("+t[e]+").",15);for(r=-1;e<t.length;e++)if(i.push(t[e]),247==t[e]){r=0;break}}else r=ue(t[e])}if(r)throw TypeError(he+"Message is incomplete")}(i,t.sysexEnabled),!n.connected)throw new ne("InvalidStateError","Port is not connected",11);if(r){var s=h();o>s?setTimeout(function(){n.proxy.send(i)},o-s):n.proxy.send(i)}else this.open().then(function(){e.send(i,o)},f)},Object.freeze(this)}function fe(t,n,e,r){this.id=t,this.name=n,this.man=e,this.ver=r,this.connected=!0,this.ports=[],this.pending=[],this.proxy=void 0}function pe(t){this.has=function(n){return t.hasOwnProperty(n)&&t[n].connected},this.keys=function(){try{var n=new Map;for(var e in t)this.has(e)&&n.set(e,this.get(e));return n.keys()}catch(t){}},this.values=function(){try{var n=new Map;for(var e in t)this.has(e)&&n.set(e,this.get(e));return n.values()}catch(t){}},this.entries=function(){try{var n=new Map;for(var e in t)this.has(e)&&n.set(e,this.get(e));return n.entries()}catch(t){}},this.forEach=function(n,e){for(var r in void 0===e&&(e=this),t)this.has(r)&&n.call(e,this.get(r),r,this)},Object.defineProperty(this,"size",{get:function(){var n=0;for(var e in t)this.has(e)&&n++;return n},enumerable:!0})}function le(t,n){this.get=function(e){if($n.hasOwnProperty(e)&&$n[e].connected)return n[e]||(n[e]=new oe(t,$n[e]),$n[e].ports.push([n[e],t.sysexEnabled])),n[e]},Object.freeze(this)}function de(t,n){this.get=function(e){if(Yn.hasOwnProperty(e)&&Yn[e].connected)return n[e]||(n[e]=new ce(t,Yn[e]),Yn[e].ports.push([n[e],t.sysexEnabled])),n[e]},Object.freeze(this)}function _e(t){var n,e,r,i;for(n=0;n<t.inputs.added.length;n++)r=t.inputs.added[n],$n.hasOwnProperty(r.id)||($n[r.id]=new ae(r.id,r.name,r.manufacturer,r.version)),$n[r.id].reconnect();for(n=0;n<t.outputs.added.length;n++)r=t.outputs.added[n],Yn.hasOwnProperty(r.id)||(Yn[r.id]=new fe(r.id,r.name,r.manufacturer,r.version)),Yn[r.id].reconnect();for(n=0;n<t.inputs.removed.length;n++)if(r=t.inputs.removed[n],$n.hasOwnProperty(r.id)){for(i=[],e=0;e<Kn.length;e++)i.push([Kn[e].inputs.get(r.id),Kn[e]]);for($n[r.id].disconnect(),e=0;e<i.length;e++)ie(i[e][0],i[e][1])}for(n=0;n<t.outputs.removed.length;n++)if(r=t.outputs.removed[n],Yn.hasOwnProperty(r.id)){for(i=[],e=0;e<Kn.length;e++)i.push([Kn[e].outputs.get(r.id),Kn[e]]);for(Yn[r.id].disconnect(),e=0;e<i.length;e++)ie(i[e][0],i[e][1])}}function ge(t){var n,e,r=null;this.sysexEnabled=t,this.inputs=new le(this,{}),this.outputs=new de(this,{}),Object.defineProperty(this,"onstatechange",{get:function(){return r},set:function(t){r=p(t)?t:null},enumerable:!0}),Object.freeze(this);var i=w._info;for(n=0;n<i.inputs.length;n++)e=i.inputs[n],$n.hasOwnProperty(e.id)||($n[e.id]=new ae(e.id,e.name,e.manufacturer,e.version));for(n=0;n<i.outputs.length;n++)e=i.outputs[n],Yn.hasOwnProperty(e.id)||(Yn[e.id]=new fe(e.id,e.name,e.manufacturer,e.version));Kn.length||mt().onChange(_e),Kn.push(this)}return fe.prototype.open=function(){var t=this;return new te(function(n,e){var r;t.proxy||!t.connected?n():(t.pending.push([n,e]),1==t.pending.length&&mt().openMidiOut(t.name).or(function(){for(r=0;r<t.pending.length;r++)t.pending[r][1]();t.pending=[]}).and(function(){for(t.proxy=this,r=0;r<t.pending.length;r++)t.pending[r][0]();t.pending=[]}))})},fe.prototype.close=function(){var t;if(this.proxy){for(t=0;t<this.ports.length;t++)if("open"==this.ports[t].connection)return;this.proxy.close(),this.proxy=void 0}},fe.prototype.disconnect=function(){this.connected=!1,this.proxy&&(this.proxy.close(),this.proxy=void 0)},fe.prototype.reconnect=function(){var t,n,e=this,r=[];for(this.connected=!0,t=0;t<Kn.length;t++)"closed"==(n=Kn[t].outputs.get(this.id)).connection?ie(n,Kn[t]):r.push([n,Kn[t]]);r.length&&mt()._openMidiOutNR(e.name).or(function(){for(t=0;t<r.length;t++)r[t][0].close()}).and(function(){for(e.proxy=this,t=0;t<r.length;t++)ie(r[t][0],r[t][1])})},le.prototype=new pe($n),le.prototype.constructor=le,de.prototype=new pe(Yn),de.prototype.constructor=de,mt.requestMIDIAccess=function(t){return new te(function(n,e){mt.JZZ(t).or(function(){}).and(function(){var r=!(!t||!t.sysex);if(r&&!this.info().sysex)e(new ne("SecurityError","Sysex is not allowed",18));else{var i=new ge(r);n(i)}})})},"undefined"==typeof navigator||navigator.requestMIDIAccess||(navigator.requestMIDIAccess=mt.requestMIDIAccess),mt.close=function(){rt._close&&rt._close()},mt}),function(t,n){"object"==typeof exports&&"undefined"!=typeof module?(n.SMF=n,module.exports=n):"function"==typeof define&&define.amd?define("JZZ.midi.SMF",["JZZ"],n):n(JZZ)}(0,function(t){if(!t.MIDI.SMF){var n="1.9.9",e=t.lib.now;p.version=function(){return n},p.num4=u,p.prototype=[],p.prototype.constructor=p,p.prototype.copy=function(){var t=new p;t.type=this.type,t.ppqn=this.ppqn,t.fps=this.fps,t.ppf=this.ppf,t.rmi=this.rmi,t.ntrk=this.ntrk;for(var n=0;n<this.length;n++)t.push(this[n].copy());return t},p.prototype._complain=function(t,n,e){this._warn||(this._warn=[]),this._warn.push(l(t,n,e))},p.prototype.load=function(t){var n=0;"RIFF"==t.substring(0,4)&&"RMIDdata"==t.substring(8,16)&&(this.rmi=!0,n=20,t=t.substring(20,20+t.charCodeAt(16)+256*t.charCodeAt(17)+65536*t.charCodeAt(18)+16777216*t.charCodeAt(19))),function(t,n,e){if(n.substring(0,8)!=r){var i=n.indexOf(r);-1!=i?(n=n.substring(i),t._complain(e,"Extra leading characters",i),e+=i):o("Not a MIDI file")}t._off=e,t.type=16*n.charCodeAt(8)+n.charCodeAt(9),t._off_type=e+8,t.ntrk=16*n.charCodeAt(10)+n.charCodeAt(11),t._off_ntrk=e+10,n.charCodeAt(12)>127?(t.fps=256-n.charCodeAt(12),t.ppf=n.charCodeAt(13),t._off_fps=e+12,t._off_ppf=e+13):(t.ppqn=256*n.charCodeAt(12)+n.charCodeAt(13),t._off_ppqn=e+12);t.type>2?t._complain(8+e,"Invalid MIDI file type",t.type):0==t.type&&t.ntrk>1&&t._complain(10+e,"Wrong number of tracks for the type 0 MIDI file",t.ntrk);t.ppf||t.ppqn||o("Invalid MIDI header");var s=0,a=14;for(;a<n.length-8;){var u=a+e,h=n.substring(a,a+4);"MTrk"==h&&s++;var c=(n.charCodeAt(a+4)<<24)+(n.charCodeAt(a+5)<<16)+(n.charCodeAt(a+6)<<8)+n.charCodeAt(a+7);c<=0&&(c=n.length-a-8,t._complain(a+e+4,"Invalid track length",n.charCodeAt(a+4)+"/"+n.charCodeAt(a+5)+"/"+n.charCodeAt(a+6)+"/"+n.charCodeAt(a+7))),a+=8;var f=n.substring(a,a+c);t.push(new C(h,f,u)),"MThd"==h&&t._complain(u,"Unexpected chunk type","MThd"),a+=c}s!=t.ntrk&&(t._complain(e+10,"Incorrect number of tracks",t.ntrk),t.ntrk=s);t.ntrk||o("No MIDI tracks");(!t.type&&t.ntrk>1||t.type>2)&&(t.type=1);a<n.length&&t._complain(e+a,"Extra trailing characters",n.length-a);a>n.length&&t._complain(e+n.length,"Incomplete data",a-n.length)}(this,t,n)};var r="MThd"+String.fromCharCode(0)+String.fromCharCode(0)+String.fromCharCode(0)+String.fromCharCode(6);d.prototype.toString=function(){var t=[];return void 0!==this.off&&t.push("offset "+this.off),void 0!==this.track&&t.push("track "+this.track),void 0!==this.tick&&t.push("tick "+this.tick),t.push("--"),t.push(this.msg),void 0!==this.data&&t.push("("+this.data+")"),t.join(" ")},p.prototype.tracks=function(){for(var t=0,n=0;n<this.length;n++)this[n]instanceof S&&t++;return t},p.prototype.validate=function(){var t,n,e,r=[];if(this._warn)for(t=0;t<this._warn.length;t++)r.push(d(this._warn[t]));var i=y(this);for(n=0,t=0;t<this.length;t++)this[t]instanceof S&&(this[t]._validate(r,n),n++);var o={};for(_(r,o),t=0;t<i.length;t++)(e=w(i[t],1==this.type))&&(e.track=i[t].track,r.push(e)),g(r,o,i[t]);if(_(r,o),r.sort(function(t,n){return(t.off||0)-(n.off||0)||(t.track||0)-(n.track||0)||(t.tick||0)-(n.tick||0)}),r.length){for(t=0;t<r.length;t++)r[t]=d(r[t]);return r}},p.prototype.dump=function(t){var n="";if(t)return"RIFF"+h((n=this.dump()).length+12)+"RMIDdata"+h(n.length)+n;this.ntrk=0;for(var e=0;e<this.length;e++)this[e]instanceof S&&this.ntrk++,n+=this[e].dump();return n=(this.ppqn?a(this.ppqn):String.fromCharCode(256-this.fps)+String.fromCharCode(this.ppf))+n,n=r+String.fromCharCode(0)+String.fromCharCode(this.type)+a(this.ntrk)+n},p.prototype.toBuffer=function(t){return Buffer.from(this.dump(t),"binary")},p.prototype.toUint8Array=function(t){for(var n=this.dump(t),e=new ArrayBuffer(n.length),r=new Uint8Array(e),i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r},p.prototype.toArrayBuffer=function(t){return this.toUint8Array(t).buffer},p.prototype.toInt8Array=function(t){return new Int8Array(this.toArrayBuffer(t))},p.prototype.toString=function(){var t;for(this.ntrk=0,t=0;t<this.length;t++)this[t]instanceof S&&this.ntrk++;var n=["SMF:","  type: "+this.type];for(this.ppqn?n.push("  ppqn: "+this.ppqn):n.push("  fps: "+this.fps,"  ppf: "+this.ppf),n.push("  tracks: "+this.ntrk),t=0;t<this.length;t++)n.push(this[t].toString());return n.join("\n")},p.prototype.annotate=function(){for(var n=y(this),e=t.Context(),r=0;r<n.length;r++)n[r].lbl&&(n[r].lbl=void 0),e._read(n[r]);return this},p.prototype.player=function(){var n,e,r=new B;r.ppqn=this.ppqn,r.fps=this.fps,r.ppf=this.ppf;var i=y(this);if(2==this.type){var o=0,s=0,a=0;for(n=0;n<i.length;n++)o!=(e=t.MIDI(i[n])).track&&(o=e.track,s=a),a=e.tt+s,e.tt=a,r._data.push(e)}else for(n=0;n<i.length;n++)e=t.MIDI(i[n]),r._data.push(e);return r._type=this.type,r._tracks=this.tracks(),r._timing(),r},p.Chunk=C,C.prototype=[],C.prototype.constructor=C,C.prototype.copy=function(){return new C(this.type,this.data)},C.prototype.sub={MTrk:function(t,n,e){return new S(n,e)}},C.prototype.dump=function(){return this.type+u(this.data.length)+this.data},C.prototype.toString=function(){return this.type+": "+this.data.length+" bytes"},p.MTrk=S,S.prototype=[],S.prototype.constructor=S,S.prototype.type="MTrk",S.prototype.copy=function(){var n=new S;n.length=0;for(var e=0;e<this.length;e++)n.push(new t.MIDI(this[e]));return n},S.prototype._validate=function(t,n){var e,r;if(this._warn)for(e=0;e<this._warn.length;e++)(r=d(this._warn[e])).track=n,t.push(r)},S.prototype._complain=function(t,n,e,r){this._warn||(this._warn=[]),this._warn.push(l(t,n,e,r))},S.prototype.dump=function(){var t,n,e="",r=0,i="";for(t=0;t<this.length;t++)if(e+=s(this[t].tt-r),r=this[t].tt,void 0!==this[t].dd)e+="ÿ",e+=String.fromCharCode(this[t].ff),e+=s(this[t].dd.length),e+=this[t].dd;else if(240==this[t][0]||247==this[t][0])for(e+=String.fromCharCode(this[t][0]),e+=s(this[t].length-1),n=1;n<this[t].length;n++)e+=String.fromCharCode(this[t][n]);else for(this[t][0]!=i&&(i=this[t][0],e+=String.fromCharCode(this[t][0])),n=1;n<this[t].length;n++)e+=String.fromCharCode(this[t][n]);return"MTrk"+u(e.length)+e},S.prototype.toString=function(){for(var t=["MTrk:"],n=0;n<this.length;n++)t.push(this[n].tt+": "+this[n].toString());return t.join("\n  ")},S.prototype.add=function(n,e){var r,i;n=parseInt(n),(isNaN(n)||n<0)&&o("Invalid parameter");var s=[];try{s.push(t.MIDI(e))}catch(n){for(r=0;r<e.length;r++)s.push(t.MIDI(e[r]))}for(s.length||o("Not a MIDI message"),r=0;r<s.length;r++)A(s[r]);if(this[this._orig.length-1].tt<n&&(this[this._orig.length-1].tt=n),47==e.ff||e[0]>240&&247!=e[0])return this;for(r=0;r<this._orig.length-1&&!(this._orig[r].tt>n);r++);for(i=0;i<s.length;i++)(e=s[i]).tt=n,this._orig.splice(r,0,e),r++;return this},S.prototype._sxid=127,S.prototype._image=function(){var t=function(){};t.prototype=this._orig;var n=new t;return n._ch=this._ch,n._sxid=this._sxid,n._tick=this._tick,n},S.prototype.send=function(t){return this._orig.add(this._tick,t),this},S.prototype.tick=function(t){if(t!=parseInt(t)||t<0)throw RangeError("Bad tick value: "+t);if(!t)return this;var n=this._image();return n._tick=this._tick+t,n},S.prototype.sxId=function(t){if(void 0===t&&(t=S.prototype._sxid),t==this._sxid)return this;if(t!=parseInt(t)||t<0||t>127)throw RangeError("Bad MIDI value: "+t);var n=this._image();return n._sxid=t,n},S.prototype.ch=function(t){if(t==this._ch||void 0===t&&void 0===this._ch)return this;if(void 0!==t&&(t!=parseInt(t)||t<0||t>15))throw RangeError("Bad channel value: "+t+" (must be from 0 to 15)");var n=this._image();return n._ch=t,n},S.prototype.note=function(t,n,e,r){return this.noteOn(t,n,e),void 0===this._ch?r>0&&this.tick(r).noteOff(t,n):e>0&&this.tick(e).noteOff(t),this},t.lib.copyMidiHelpers(S),B.prototype.onEnd=function(){},B.prototype.loop=function(t){t==parseInt(t)&&t>0?this._loop=t:this._loop=t?-1:0},B.prototype.play=function(){this.event=void 0,this.playing=!0,this.paused=!1,this._ptr=0,this._pos=0,this._p0=0,this._t0=e(),this._list=this._hdr,this.tick()},B.prototype.stop=function(){this._pos=0,this.playing=!1,this.event="stop",this.paused=void 0},B.prototype.pause=function(){this.event="pause"},B.prototype.resume=function(){this.playing||(this.paused?(this.event=void 0,this._t0=e(),this.playing=!0,this.paused=!1,this.tick()):this.play())},B.prototype.sndOff=function(){var n;for(n=0;n<16;n++)this._emit(t.MIDI.allSoundOff(n));for(n=0;n<16;n++)this._emit(t.MIDI.resetAllControllers(n))},B.prototype._filter=P,B.prototype.filter=function(t){this._filter=t instanceof Function?t:P},B.prototype._receive=function(t){t.isTempo()&&this.ppqn&&(this._mul=this.ppqn*(t.isMidi2?1e5:1e3)/(t.getTempo()||1),this.mul=this._mul*this._speed,this._t0=e(),this._p0=this._pos),this._emit(t)},B.prototype.tick=function(){var n,r=e();for(this._pos=this._p0+(r-this._t0)*this.mul;this._ptr<this._list.length&&!((n=this._list[this._ptr]).tt>this._pos);this._ptr++)this._filter(n);this._ptr>=this._list.length&&(this._list==this._hdr?(this._list=this._data,this._ptr=0,this._p0=0,this._t0=r):(this._loop&&-1!=this._loop&&this._loop--,this._loop?(this._ptr=0,this._p0=0,this._t0=r):this.stop(),this.onEnd())),"stop"==this.event&&(this.playing=!1,this.paused=!1,this._pos=0,this._ptr=0,this.sndOff(),this.event=void 0),"pause"==this.event&&(this.playing=!1,this.paused=!0,this._pos>=this._duration&&(this._pos=this._duration-1),this._p0=this._pos,this.sndOff(),this.event=void 0),this.playing&&t.lib.schedule(this._tick)},B.prototype.trim=function(){var t,n,e,r=[];for(n=0,t=0;t<this._data.length;t++)if((e=this._data[t]).length||1==e.ff||5==e.ff)for(;n<=t;n++)r.push(this._data[n]);var i=(t?this._data[t-1].tt:0)-(n?this._data[n-1].tt:0);return this._data=r,this._timing(),i},B.prototype._timing=function(){var t,n,e,r;if(this._duration=this._data.length?this._data[this._data.length-1].tt:0,this._ttt=[],this.ppqn){for(this._mul=this.ppqn/500,n=this._mul,t=0;t<this._hdr.length;t++)(r=this._hdr[t]).isTempo()&&(n=1e5*this.ppqn/(r.getTempo()||1));for(e=0,this._durationMS=0,this._ttt.push({t:0,m:n,ms:0}),t=0;t<this._data.length;t++)(r=this._data[t]).isTempo()&&(this._durationMS+=(r.tt-e)/n,e=r.tt,n=this.ppqn*(r.isMidi2?1e5:1e3)/(r.getTempo()||1),this._ttt.push({t:e,m:n,ms:this._durationMS}));this._durationMS+=(this._duration-e)/n}else this._mul=this.fps*this.ppf/1e3,this._ttt.push({t:0,m:this._mul,ms:0}),this._durationMS=this._duration/this._mul;this._speed=1,this.mul=this._mul,this._ttt.push({t:this._duration,m:0,ms:this._durationMS}),this._durationMS||(this._durationMS=1)},B.prototype.speed=function(t){return void 0!==t&&((isNaN(parseFloat(t))||t<=0)&&(t=1),this._speed=t,this.mul=this._mul*this._speed,this._p0=this._pos-(e()-this._t0)*this.mul),this._speed},B.prototype.type=function(){return this._type},B.prototype.tracks=function(){return this._tracks},B.prototype.duration=function(){return this._duration},B.prototype.durationMS=function(){return this._durationMS},B.prototype.position=function(){return this._pos},B.prototype.positionMS=function(){return this.tick2ms(this._pos)},B.prototype.jump=function(t){isNaN(parseFloat(t))&&o("Not a number: "+t),t<0&&(t=0),t>=this._duration&&(t=this._duration-1),this._goto(t)},B.prototype.jumpMS=function(t){isNaN(parseFloat(t))&&o("Not a number: "+t),t<0&&(t=0),t>=this._durationMS&&(t=this._durationMS-1),this._goto(this._ms2t(t))},B.prototype._t2ms=function(t){if(!t)return 0;var n;for(n=0;this._ttt[n].t<t;n++);return n--,this._ttt[n].ms+(t-this._ttt[n].t)/this._ttt[n].m},B.prototype._ms2t=function(t){if(!t)return 0;var n;for(n=0;this._ttt[n].ms<t;n++);return n--,this._ttt[n].t+(t-this._ttt[n].ms)*this._ttt[n].m},B.prototype._goto=function(t){this._pos=t,this.playing||(this.paused=!!t),this._toPos(),this.playing&&this.sndOff()},B.prototype._toPos=function(){var t,n;for(t=0;t<this._hdr.length;t++)(n=this._hdr[t]).isTempo()&&(this._mul=1e5*this.ppqn/(n.getTempo()||1));for(this._ptr=0;this._ptr<this._data.length&&!((n=this._data[this._ptr]).tt>=this._pos);this._ptr++)n.isTempo()&&this.ppqn&&(this._mul=this.ppqn*(n.isMidi2?1e5:1e3)/(n.getTempo()||1));this._list=this._data,this.mul=this._mul*this._speed,this._t0=e(),this._p0=this._pos},B.prototype.tick2ms=function(t){return isNaN(parseFloat(t))&&o("Not a number: "+t),t<=0?0:t>=this._duration?this._durationMS:this._t2ms(t)},B.prototype.ms2tick=function(t){return isNaN(parseFloat(t))&&o("Not a number: "+t),t<=0?0:t>=this._durationMS?this._duration:this._ms2t(t)},t.MIDI.SMF=p,F.version=function(){return n},F.prototype=[],F.prototype.constructor=F,F.prototype.copy=function(n){for(var e=0;e<n.length;e++)n[e].isSMF()||(n[e].isFullSysEx()?this.push(t.MIDI(n[e])):E())},F.prototype.validate=function(){return[]},F.prototype.dump=function(){var t,n,e="";for(t=0;t<this.length;t++)for(n=0;n<this[t].length;n++)e+=String.fromCharCode(this[t][n]);return e},F.prototype.toBuffer=function(){return Buffer.from(this.dump(),"binary")},F.prototype.toUint8Array=function(){for(var t=this.dump(),n=new ArrayBuffer(t.length),e=new Uint8Array(n),r=0;r<t.length;r++)e[r]=t.charCodeAt(r);return e},F.prototype.toArrayBuffer=function(){return this.toUint8Array().buffer},F.prototype.toInt8Array=function(){return new Int8Array(this.toArrayBuffer())},F.prototype.toString=function(){var t,n=["SYX:"];for(t=0;t<this.length;t++)n.push(this[t].toString());return n.join("\n  ")},F.prototype.annotate=function(){for(var n=t.Context(),e=0;e<this.length;e++)this[e].lbl&&(this[e].lbl=void 0),n._read(this[e]);return this},F.prototype.player=function(){var n,e=new B;for(e.ppqn=96,n=0;n<this.length;n++){var r=t.MIDI(this[n]);r.tt=0,e._data.push(r)}return e._type="syx",e._tracks=1,e._timing(),e.sndOff=function(){},e},F.prototype._sxid=127,F.prototype._image=function(){var t=function(){};t.prototype=this._orig;var n=new t;return n._ch=this._ch,n._sxid=this._sxid,n},F.prototype.add=function(n){return(n=t.MIDI(n)).isFullSysEx()&&this._orig.push(n),this},F.prototype.send=function(t){return this.add(t)},F.prototype.sxId=function(t){if(void 0===t&&(t=F.prototype._sxid),t==this._sxid)return this;if(t!=parseInt(t)||t<0||t>127)throw RangeError("Bad MIDI value: "+t);var n=this._image();return n._sxid=t,n},F.prototype.ch=function(t){if(t==this._ch||void 0===t&&void 0===this._ch)return this;if(void 0!==t&&(t!=parseInt(t)||t<0||t>15))throw RangeError("Bad channel value: "+t+" (must be from 0 to 15)");var n=this._image();return n._ch=t,n},t.lib.copyMidiHelpers(F),t.MIDI.SYX=F,N.version=function(){return n},N.prototype=[],N.prototype.constructor=N,N.prototype._sxid=127;var i="SMF2CLIP";N.prototype._image=function(){var t=function(){};t.prototype=this._orig;var n=new t;return n._gr=this._gr,n._ch=this._ch,n._sxid=this._sxid,n._tick=this._tick,n},N.prototype.send=function(t){return this.add(this._tick,t)},N.prototype.tick=function(t){if(t!=parseInt(t)||t<0)throw RangeError("Bad tick value: "+t);if(!t)return this;var n=this._image();return n._tick=this._tick+t,n},N.prototype.add=function(n,e){var r,i,s;n=parseInt(n),(isNaN(n)||n<0)&&o("Invalid parameter");var a=function(n){var e;n&&n.length||o("Not a MIDI message");var r=[];try{r.push(t.UMP(n))}catch(i){for(e=0;e<n.length;e++)n[e]&&n[e].length||o("Not a MIDI message"),r.push(t.UMP(n[e]))}return r}(e),u=this;for(this.length&&(s=this._orig[this._orig.length-1]),s&&!s.isEndClip()&&(s=void 0),s&&s.tt<n&&(s.tt=n),r=0;r<a.length;r++)if(!(e=a[r]).isStartClip()&&!e.isEndClip())if(e.isDelta())n+=e.getDelta(),s&&s.tt<n&&(s.tt=n),u=u.tick(e.getDelta());else{for(e.tt=n,i=0;i<this._orig.length&&!(this._orig[i].tt>n||this._orig[i]==s);i++);this._orig.splice(i,0,e)}return u},N.prototype.sxId=function(t){if(void 0===t&&(t=N.prototype._sxid),t==this._sxid)return this;if(t!=parseInt(t)||t<0||t>127)throw RangeError("Bad MIDI value: "+t);var n=this._image();return n._sxid=t,n},N.prototype.gr=function(t){if(t==this._gr||void 0===t&&void 0===this._gr)return this;if(void 0!==t&&(t!=parseInt(t)||t<0||t>15))throw RangeError("Bad channel value: "+t+" (must be from 0 to 15)");var n=this._image();return n._gr=t,n},N.prototype.ch=function(t){if(t==this._ch||void 0===t&&void 0===this._ch)return this;if(void 0!==t&&(t!=parseInt(t)||t<0||t>15))throw RangeError("Bad channel value: "+t+" (must be from 0 to 15)");var n=this._image();return n._ch=t,n},O.prototype=[],O.prototype.constructor=O,O.prototype._image=N.prototype._image,O.prototype.send=N.prototype.send,O.prototype.tick=N.prototype.tick,O.prototype.gr=N.prototype.gr,O.prototype.ch=N.prototype.ch,O.prototype.sxId=N.prototype.sxId,O.prototype.add=N.prototype.add,N.prototype._complain=function(t,n,e,r){this._warn||(this._warn=[]);var i={off:t,msg:n,data:e};void 0!==r&&(i.tick=r),this._warn.push(i)},N.prototype.validate=function(){var t,n=[];if(function(t){var n,e,r,i,o={};for(n=0;n<t.length;n++)e=void 0,(i=t[n]).isFlex()&&(e="f"+(e=(15&i[0])+16*(63&i[1])),r=i[1]>>6),i.isData()&&(e="d"+(15&i[0]),r=i[1]>>4&3),i.isSX()&&(e="s"+(15&i[0]),r=i[1]>>4&3),e&&(o[e]?0!=r&&1!=r||t._complain(o[e].off,"Missing series end",o[e].toString(),o[e].tt):2!=r&&3!=r||t._complain(i.off,"Missing series start",i.toString(),i.tt),o[e]=0==r||3==r?void 0:i);for(r=Object.keys(o),n=0;n<r.length;n++)(i=o[r[n]])&&t._complain(i.off,"Missing series end",i.toString(),i.tt)}(this),this._warn)for(t=0;t<this._warn.length;t++)n.push(d(this._warn[t]));if(n.length){for(t=0;t<n.length;t++)n[t]=d(n[t]);return n.sort(function(t,n){return(t.off||0)-(n.off||0)||(t.tick||0)-(n.tick||0)}),n}},N.prototype.dump=function(){var n,e,r=[i];for(r.push(t.UMP.umpDelta(0).dump()),r.push(t.UMP.umpTicksPQN(this.ppqn).dump()),e=0,n=0;n<this.header.length;n++)r.push(t.UMP.umpDelta(this.header[n].tt-e).dump()),r.push(this.header[n].dump()),e=this.header[n].tt;for(r.push(t.UMP.umpDelta(0).dump()),r.push(t.UMP.umpStartClip().dump()),e=0,n=0;n<this.length;n++)r.push(t.UMP.umpDelta(this[n].tt-e).dump()),r.push(this[n].dump()),e=this[n].tt;return r.join("")},N.prototype.toBuffer=function(){return Buffer.from(this.dump(),"binary")},N.prototype.toUint8Array=function(){for(var t=this.dump(),n=new ArrayBuffer(t.length),e=new Uint8Array(n),r=0;r<t.length;r++)e[r]=t.charCodeAt(r);return e},N.prototype.toArrayBuffer=function(){return this.toUint8Array().buffer},N.prototype.toInt8Array=function(){return new Int8Array(this.toArrayBuffer())},N.prototype.toString=function(){var n,e=[i,"Header"];for(e.push("  0: "+t.UMP.umpTicksPQN(this.ppqn)),n=0;n<this.header.length;n++)e.push("  "+this.header[n].tt+": "+this.header[n]);for(e.push("Data","  0: "+t.UMP.umpStartClip()),n=0;n<this.length;n++)e.push("  "+this[n].tt+": "+this[n]);return e.join("\n")},N.prototype.annotate=function(){var n,e;for(e=t.Context(),n=0;n<this.header.length;n++)this.header[n].lbl&&(this.header[n].lbl=void 0),e._read(this.header[n]);for(e=t.Context(),n=0;n<this.length;n++)this[n].lbl&&(this[n].lbl=void 0),e._read(this[n]);return this},N.prototype.player=function(){var n,e,r=new B;for(r.ppqn=this.ppqn,n=0;n<this.header.length;n++)e=t.MIDI2(this.header[n]),r._hdr.push(e);for(n=0;n<this.length;n++)e=t.MIDI2(this[n]),r._data.push(e);return r._type="clip",r._tracks=1,r._timing(),r.sndOff=function(){},r},t.lib.copyMidi2Helpers(N),t.lib.copyMidi2Helpers(O),t.MIDI.Clip=N}function o(t){throw new Error(t)}function s(t){var n="";return t>2097151&&(n+=String.fromCharCode(128+(t>>21&127))),t>16383&&(n+=String.fromCharCode(128+(t>>14&127))),t>127&&(n+=String.fromCharCode(128+(t>>7&127))),n+=String.fromCharCode(127&t)}function a(t){return String.fromCharCode(t>>8)+String.fromCharCode(255&t)}function u(t){return String.fromCharCode(t>>24&255)+String.fromCharCode(t>>16&255)+String.fromCharCode(t>>8&255)+String.fromCharCode(255&t)}function h(t){return String.fromCharCode(255&t)+String.fromCharCode(t>>8&255)+String.fromCharCode(t>>16&255)+String.fromCharCode(t>>24&255)}function c(t){for(var n="",e=t.byteLength,r=0;r<e;r++)n+=String.fromCharCode(t[r]);return n}function f(t){return(t<16?"0":"")+t.toString(16)}function p(){var t=this;t instanceof p||delete(t=new p).ppqn;var n,e,r=1,i=96;if(1==arguments.length){if(arguments[0]instanceof p)return arguments[0].copy();if(arguments[0]instanceof F){t.type=0,t.ppqn=i,t.push(new S);for(var s=0;s<arguments[0].length;s++)t[0].add(0,arguments[0][s]);return t}var a;try{arguments[0]instanceof ArrayBuffer&&(a=c(new Uint8Array(arguments[0])))}catch(t){}try{(arguments[0]instanceof Uint8Array||arguments[0]instanceof Int8Array)&&(a=c(new Uint8Array(arguments[0])))}catch(t){}try{arguments[0]instanceof Buffer&&(a=arguments[0].toString("binary"))}catch(t){}if("string"==typeof arguments[0]&&"0"!=arguments[0]&&"1"!=arguments[0]&&"2"!=arguments[0]&&(a=arguments[0]),""==a&&o("Empty file"),a)return t.load(a),t;r=parseInt(arguments[0])}else 2==arguments.length?(r=parseInt(arguments[0]),i=parseInt(arguments[1])):3==arguments.length?(r=parseInt(arguments[0]),n=parseInt(arguments[1]),e=parseInt(arguments[2])):arguments.length&&o("Invalid parameters");return(isNaN(r)||r<0||r>2)&&o("Invalid parameters"),t.type=r,void 0===n?((isNaN(i)||i<0||i>65535)&&o("Invalid parameters"),t.ppqn=i):(24!=n&&25!=n&&29!=n&&30!=n&&o("Invalid parameters"),(isNaN(e)||e<0||e>255)&&o("Invalid parameters"),t.fps=n,t.ppf=e),t}function l(t,n,e,r,i){var o={off:t,msg:n,data:e};return void 0!==r&&(o.tick=r),void 0!==i&&(o.track=i),o}function d(t){if(!(this instanceof d))return new d(t);for(var n in t)t.hasOwnProperty(n)&&(this[n]=t[n])}function _(t,n){var e;for(e=0;e<16;e++)n[e]&&(n[e].rm&&n[e].rl&&127==n[e].rm[0][2]&&127==n[e].rl[0][2]&&(n[e].rm[1]=!0,n[e].rl[1]=!0),m(t,n,e,"bm"),m(t,n,e,"bl"),m(t,n,e,"nm"),m(t,n,e,"nl"),m(t,n,e,"rm"),m(t,n,e,"rl")),n[e]={}}function g(t,n,e){if(e.length&&!(e[0]<128))if(e.isGmReset()||e.isGsReset()||e.isXgReset())_(t,n);else{var r,i=e[0]>>4,o=15&e[0];if(11!=i)12==i&&(n[o].bm&&(n[o].bm[1]=!0),n[o].bl&&(n[o].bl[1]=!0),n[o].bl&&!n[o].bm&&(r=n[o].bl[0],t.push(l(r._off,"No matching Bank Select MSB",r.toString(),r.tt,r.track))),n[o].bm&&!n[o].bl&&(r=n[o].bm[0],t.push(l(r._off,"No matching Bank Select LSB",r.toString(),r.tt,r.track))));else switch(e[1]){case 0:m(t,n,o,"bm"),n[o].bm=[e,!1];break;case 32:m(t,n,o,"bl"),n[o].bl=[e,!1];break;case 98:m(t,n,o,"nl"),m(t,n,o,"rm"),m(t,n,o,"rl"),n[o].nl=[e,!1];break;case 99:m(t,n,o,"nm"),m(t,n,o,"rm"),m(t,n,o,"rl"),n[o].nm=[e,!1];break;case 100:m(t,n,o,"rl"),m(t,n,o,"nm"),m(t,n,o,"nl"),n[o].rl=[e,!1];break;case 101:m(t,n,o,"rm"),m(t,n,o,"nm"),m(t,n,o,"nl"),n[o].rm=[e,!1];break;case 6:case 38:case 96:case 97:n[o].rm&&n[o].rl&&(n[o].rm[1]=!0,n[o].rl[1]=!0),!n[o].rm||n[o].rl||n[o].rm[1]||(r=n[o].rm[0],t.push(l(r._off,"No matching RPN LSB",r.toString(),r.tt,r.track)),n[o].rm[1]=!0),n[o].rm||!n[o].rl||n[o].rl[1]||(r=n[o].rl[0],t.push(l(r._off,"No matching RPN MSB",r.toString(),r.tt,r.track)),n[o].rl[1]=!0),n[o].nm&&n[o].nl&&(n[o].nm[1]=!0,n[o].nl[1]=!0),!n[o].nm||n[o].nl||n[o].nm[1]||(r=n[o].nm[0],t.push(l(r._off,"No matching NRPN LSB",r.toString(),r.tt,r.track)),n[o].nm[1]=!0),n[o].nm||!n[o].nl||n[o].nl[1]||(r=n[o].nl[0],t.push(l(r._off,"No matching NRPN MSB",r.toString(),r.tt,r.track)),n[o].nl[1]=!0),n[o].rm||n[o].rl||n[o].nm||n[o].nl||t.push(l(e._off,"RPN/NRPN not set",e.toString(),e.tt,e.track)),n[o].rm&&n[o].rl&&127==n[o].rm[0][2]&&127==n[o].rl[0][2]&&t.push(l(e._off,"RPN/NRPN not set",e.toString(),e.tt,e.track))}}}function m(t,n,e,r){if(n[e][r]&&!n[e][r][1]){var i;switch(r){case"bm":case"bl":i="Unnecessary Bank Select";break;case"nm":case"nl":i="Unnecessary NRPN";break;case"rm":case"rl":i="Unnecessary RPN"}var o=n[e][r][0];t.push(l(o._off,i,o.toString(),o.tt,o.track)),delete n[e][r]}}function v(t){switch(240&t){case 128:case 144:case 160:case 176:case 224:return 2;case 192:case 208:return 1}switch(t){case 241:case 243:return 1;case 242:return 2}return 0}function y(t){var n,e,r=[],i=[];for(n=0;n<t.length;n++)t[n]instanceof S&&r.push(t[n]);if(1!=t.type)for(n=0;n<r.length;n++)for(e=0;e<r[n].length;e++)r[n][e].track=n,i.push(r[n][e]);else{var o=0,s=[];for(n=0;n<r.length;n++)s[n]=0;for(;;){var a=!0,u=0;for(n=0;n<r.length;n++){for(;s[n]<r[n].length&&r[n][s[n]].tt==o;)r[n][s[n]].track=n,i.push(r[n][s[n]]),s[n]++;s[n]>=r[n].length||(a&&(u=r[n][s[n]].tt),a=!1,u>r[n][s[n]].tt&&(u=r[n][s[n]].tt))}if(o=u,a)break}}return i}function C(t,n,e){if(!(this instanceof C))return new C(t,n,e);var r;if(this.sub[t])return this.sub[t](t,n,e);for("string"==typeof t&&4==t.length||o("Invalid chunk type: "+t),r=0;r<t.length;r++)(t.charCodeAt(r)<0||t.charCodeAt(r)>255)&&o("Invalid chunk type: "+t);for("string"!=typeof n&&o("Invalid data type: "+n),r=0;r<n.length;r++)(n.charCodeAt(r)<0||n.charCodeAt(r)>255)&&o("Invalid data character: "+n[r]);this.type=t,this.data=n,this._off=e}function b(t,n,e,r,i,o){var s=n.substring(e,e+r);s.length<r&&(t._complain(o,"Incomplete track data",r-s.length,i),s=(s+"\0\0").substring(0,r));for(var a=0;a<r;a++)s.charCodeAt(a)>127&&(t._complain(o+a,"Bad MIDI value set to 0",s.charCodeAt(a),i),s=s.substring(0,a)+"\0"+s.substring(a+1));return s}function M(t,n,e,r,i){var o=function(t){if(!t.length)return 0;if(t.charCodeAt(0)<128)return[1,t.charCodeAt(0)];var n=127&t.charCodeAt(0);return n<<=7,t.charCodeAt(1)<128?[2,n+t.charCodeAt(1)]:(n+=127&t.charCodeAt(1),n<<=7,t.charCodeAt(2)<128?[3,n+t.charCodeAt(2)]:(n+=127&t.charCodeAt(2),n<<=7,n+=127&t.charCodeAt(3),[4,t.charCodeAt(3)<128?n:-n]))}(n);return i&&(r+=o[1]),o[1]<0?(o[1]=-o[1],t._complain(e,"Bad byte sequence",n.charCodeAt(0)+"/"+n.charCodeAt(1)+"/"+n.charCodeAt(2)+"/"+n.charCodeAt(3),r)):4==o[0]&&o[1]<2097152?t._complain(e,"Long VLQ value",n.charCodeAt(0)+"/"+n.charCodeAt(1)+"/"+n.charCodeAt(2)+"/"+n.charCodeAt(3),r):3==o[0]&&o[1]<16384?t._complain(e,"Long VLQ value",n.charCodeAt(0)+"/"+n.charCodeAt(1)+"/"+n.charCodeAt(2),r):2==o[0]&&o[1]<128&&t._complain(e,"Long VLQ value",n.charCodeAt(0)+"/"+n.charCodeAt(1),r),o}function S(t,n){if(!(this instanceof S))return new S(t,n);if(this._off=n,this._orig=this,this._tick=0,void 0!==t)for(var e,r,i,o=0,s=0,a="",u=s+(n+=8);s<t.length;)s+=(r=M(this,t.substring(s,s+4),u,o,!0))[0],o+=r[1],u=s+n,255==t.charCodeAt(s)?(i=!1,(e=t.substring(s,s+2)).length<2&&(this._complain(u,"Incomplete track data",3-e.length,o),e="ÿ/"),s+=2,s+=(r=M(this,t.substring(s,s+4),u+2,o))[0],this.push(new k(o,e,t.substring(s,s+r[1]),u)),s+=r[1]):240==t.charCodeAt(s)||247==t.charCodeAt(s)?(i=!1,e=t.substring(s,s+1),s+=1,s+=(r=M(this,t.substring(s,s+4),u+1,o))[0],this.push(new k(o,e,t.substring(s,s+r[1]),u)),s+=r[1]):128&t.charCodeAt(s)?(i=!0,a=t.substring(s,s+1),s+=1,r=v(a.charCodeAt(0)),a.charCodeAt(0)>240&&this._complain(u,"Unexpected MIDI message",a.charCodeAt(0).toString(16),o),this.push(new k(o,a,b(this,t,s,r,o,u+1),u)),s+=r):128&a.charCodeAt(0)&&(i||this._complain(u,"Interrupted running status",a.charCodeAt(0).toString(16),o),i=!0,r=v(a.charCodeAt(0)),a.charCodeAt(0)>240&&this._complain(u,"Unexpected MIDI message",a.charCodeAt(0).toString(16),o),this.push(new k(o,a,b(this,t,s,r,o,u),u)),s+=r);else this.push(new k(0,"ÿ/",""))}function x(t){var n=t.toString();return n.length>80&&(n=(n=n.substring(0,78)).substring(0,n.lastIndexOf(" "))+" ..."),n}function I(t,n,e){return t.dd.length<e?l(t._off,"Invalid "+n+" meta event: "+(t.dd.length?"data too short":"no data"),x(t),t.tt):t.dd.length>e?l(t._off,"Invalid "+n+" meta event: data too long",x(t),t.tt):void 0}function T(t,n){return l(t._off,n+" meta events must be in the first track",x(t),t.tt)}function w(t,n){var e;if(void 0!==t.ff){if(t.ff>127)return l(t._off,"Invalid meta event",x(t),t.tt);if(0==t.ff){if(e=I(t,"Sequence Number",2))return e}else if(t.ff<10){if(!t.dd.length)return l(t._off,"Invalid Text meta event: no data",x(t),t.tt)}else if(32==t.ff){if(e=I(t,"Channel Prefix",1))return e;if(t.dd.charCodeAt(0)>15)return l(t._off,"Invalid Channel Prefix meta event: incorrect data",x(t),t.tt)}else if(33==t.ff){if(e=I(t,"MIDI Port",1))return e;if(t.dd.charCodeAt(0)>127)return l(t._off,"Invalid MIDI Port meta event: incorrect data",x(t),t.tt)}else if(47==t.ff){if(e=I(t,"End of Track",0))return e}else if(81==t.ff){if(e=I(t,"Tempo",3))return e;if(n&&t.track)return T(t,"Tempo")}else if(84==t.ff){if(e=I(t,"SMPTE",5))return e;if((31&t.dd.charCodeAt(0))>=24||t.dd.charCodeAt(1)>=60||t.dd.charCodeAt(2)>=60||t.dd.charCodeAt(3)>=30||t.dd.charCodeAt(4)>=200||t.dd.charCodeAt(4)%25)return l(t._off,"Invalid SMPTE meta event: incorrect data",x(t),t.tt);if(t.dd.charCodeAt(0)>>5>3)return l(t._off,"Invalid SMPTE meta event: incorrect format",t.dd.charCodeAt(0)>>5,t.tt);if(n&&t.track)return T(t,"SMPTE")}else if(88==t.ff){if(e=I(t,"Time Signature",4))return e;if(t.dd.charCodeAt(1)>8)return l(t._off,"Invalid Time Signature meta event: incorrect data",x(t),t.tt);if(n&&t.track)return T(t,"Time Signature")}else if(89==t.ff){if(e=I(t,"Key Signature",2))return e;if(t.dd.charCodeAt(1)>1||t.dd.charCodeAt(0)>255||t.dd.charCodeAt(0)>7&&t.dd.charCodeAt(0)<249)return l(t._off,"Invalid Key Signature meta event: incorrect data",t.toString(),t.tt)}else if(127!=t.ff)return l(t._off,"Unknown meta event",x(t),t.tt)}}function A(t){if(t.length||t.isSMF())return t;o("Not a MIDI message")}function k(n,e,r,i){var o;if(255==e.charCodeAt(0))o=t.MIDI.smf(e.charCodeAt(1),r);else{for(var s=[e.charCodeAt(0)],a=0;a<r.length;a++)s.push(r.charCodeAt(a));o=t.MIDI(s)}return void 0!==i&&(o._off=i),o.tt=n,o}function B(){var e,r=new t.Widget;for(var i in r._info.name="MIDI Player",r._info.manufacturer="Jazz-Soft",r._info.version=n,r.playing=!1,r._loop=0,r._data=[],r._hdr=[],r._pos=0,r._tick=(e=r,function(){e.tick()}),B.prototype)B.prototype.hasOwnProperty(i)&&(r[i]=B.prototype[i]);return r}function P(t){this._receive(t)}function E(){o("Not a SYX file")}function F(n){var e=this instanceof F?this:new F;if(e._orig=e,void 0!==n){if(n instanceof p)return e.copy(n.player()._data),e;if(n instanceof F)return e.copy(n),e;try{n instanceof ArrayBuffer&&(n=c(new Uint8Array(n)))}catch(t){}try{(n instanceof Uint8Array||n instanceof Int8Array)&&(n=c(new Uint8Array(n)))}catch(t){}try{n instanceof Buffer&&(n=n.toString("binary"))}catch(t){}var r;"string"!=typeof n&&(n=String.fromCharCode.apply(null,n));var i=[],s=0,a=0;for(n.length||o("Empty file");s<n.length;){for(240!=n.charCodeAt(s)&&E();s<n.length;){if(r=n.charCodeAt(s),i.push(r),247==r){(i=t.MIDI(i))._off=a,e.push(t.MIDI(i)),i=[],a=s+1;break}s++}s++}return i.length&&E(),e}return e}function N(n){var e=this instanceof N?this:new N;if(e._orig=e,e._tick=0,e.ppqn=96,void 0!==n){if(n instanceof N)return function(n,e){var r,i;for(n.length=0,n.header=new O,n.ppqn=e.ppqn,r=0;r<e.header.length;r++)(i=new t.UMP(e.header[r])).tt=e.header[r].tt,n.header.push(i);for(r=0;r<e.length;r++)(i=new t.UMP(e[r])).tt=e[r].tt,n.push(i)}(e,n),e;try{n instanceof ArrayBuffer&&(n=c(new Uint8Array(n)))}catch(t){}try{(n instanceof Uint8Array||n instanceof Int8Array)&&(n=c(new Uint8Array(n)))}catch(t){}try{n instanceof Buffer&&(n=n.toString("binary"))}catch(t){}return"string"!=typeof n&&(n=String.fromCharCode.apply(null,n)),function(n,e,r){e.length||o("Empty clip");if(e.substring(0,8)!=i){var s=e.indexOf(i);-1!=s?(r+=s,n._complain(r,"Extra leading characters",r)):o("Not a clip")}var a,u,h,c,p;r+=8,n.length=0,n.header=new O,n.ppqn=-1;var l=!0,d=!1,_=0;for(;r<e.length;){if(c=[4,4,4,8,8,16,4,4,8,8,8,12,12,16,16,16][e.charCodeAt(r)>>4],a=[],e.length<r+c){for(u=r;u<e.length;u++)a.push(f(e.charCodeAt(u)));n._complain(r,"Incomplete message",a.join(" ")),r+=c;break}for(u=0;u<c;u++)a.push(e.charCodeAt(r+u));p=h,(h=t.UMP(a)).isDelta()?(p&&p.isDelta()&&n._complain(r,"Consequential Delta Ticks message"),_+=h.getDelta()):(h.tt=_,h.off=r,p&&!p.isDelta()&&n._complain(r,"Missing Delta Ticks message",h.toString(),_),l?h.isStartClip()?(_=0,l=!1):h.isTicksPQN()?(-1!=n.ppqn&&n._complain(r,"Multiple Ticks PQN message"),n.ppqn=h.getTicksPQN(),n.ppqn||(n._complain(r,"Bad Ticks PQN value: 0"),n.ppqn=96)):h.isEndClip()?n._complain(r,"Unexpected End of Clip message"):n.header.push(h):h.isStartClip()?n._complain(r,"Repeated Start of Clip message"):h.isEndClip()?(d&&n._complain(r,"Repeated End of Clip message"),d=!0):n.push(h)),r+=c}(h=t.UMP.umpEndClip()).tt=_,n.push(h),-1==n.ppqn&&(n._complain(r,"Missing Ticks PQN message"),n.ppqn=96);l?n._complain(r,"No Start of Clip message"):d||n._complain(r,"No End of Clip message")}(e,n,0),e}if(e.header||(e.header=new O),!e.length){var r=t.UMP.umpEndClip();r.tt=0,e.push(r)}return e}function O(){this._orig=this,this._tick=0}});/** vim: et:ts=4:sw=4:sts=4
 * @license RequireJS 2.3.7 Copyright jQuery Foundation and other contributors.
 * Released under MIT license, https://github.com/requirejs/requirejs/blob/master/LICENSE
 */
//Not using strict: uneven strict support in browsers, #392, and causes
//problems with requirejs.exec()/transpiler plugins that may not be strict.
/*jslint regexp: true, nomen: true, sloppy: true */
/*global window, navigator, document, importScripts, setTimeout, opera */

var requirejs, require, define;
(function (global, setTimeout) {
    var req, s, head, baseElement, dataMain, src,
        interactiveScript, currentlyAddingScript, mainScript, subPath,
        version = '2.3.7',
        commentRegExp = /\/\*[\s\S]*?\*\/|([^:"'=]|^)\/\/.*$/mg,
        cjsRequireRegExp = /[^.]\s*require\s*\(\s*["']([^'"\s]+)["']\s*\)/g,
        jsSuffixRegExp = /\.js$/,
        currDirRegExp = /^\.\//,
        op = Object.prototype,
        ostring = op.toString,
        hasOwn = op.hasOwnProperty,
        isBrowser = !!(typeof window !== 'undefined' && typeof navigator !== 'undefined' && window.document),
        isWebWorker = !isBrowser && typeof importScripts !== 'undefined',
        //PS3 indicates loaded and complete, but need to wait for complete
        //specifically. Sequence is 'loading', 'loaded', execution,
        // then 'complete'. The UA check is unfortunate, but not sure how
        //to feature test w/o causing perf issues.
        readyRegExp = isBrowser && navigator.platform === 'PLAYSTATION 3' ?
                      /^complete$/ : /^(complete|loaded)$/,
        defContextName = '_',
        //Oh the tragedy, detecting opera. See the usage of isOpera for reason.
        isOpera = typeof opera !== 'undefined' && opera.toString() === '[object Opera]',
        contexts = {},
        cfg = {},
        globalDefQueue = [],
        useInteractive = false,
        disallowedProps = ['__proto__', 'constructor'];

    //Could match something like ')//comment', do not lose the prefix to comment.
    function commentReplace(match, singlePrefix) {
        return singlePrefix || '';
    }

    function isFunction(it) {
        return ostring.call(it) === '[object Function]';
    }

    function isArray(it) {
        return ostring.call(it) === '[object Array]';
    }

    /**
     * Helper function for iterating over an array. If the func returns
     * a true value, it will break out of the loop.
     */
    function each(ary, func) {
        if (ary) {
            var i;
            for (i = 0; i < ary.length; i += 1) {
                if (ary[i] && func(ary[i], i, ary)) {
                    break;
                }
            }
        }
    }

    /**
     * Helper function for iterating over an array backwards. If the func
     * returns a true value, it will break out of the loop.
     */
    function eachReverse(ary, func) {
        if (ary) {
            var i;
            for (i = ary.length - 1; i > -1; i -= 1) {
                if (ary[i] && func(ary[i], i, ary)) {
                    break;
                }
            }
        }
    }

    function hasProp(obj, prop) {
        return hasOwn.call(obj, prop);
    }

    function getOwn(obj, prop) {
        return hasProp(obj, prop) && obj[prop];
    }

    /**
     * ES3-compatible Array indexOf helper (Array.prototype.indexOf is ES5
     * and missing in IE8 and below). Returns -1 when not found.
     */
    function indexOf(ary, item) {
        var i;
        if (!ary) {
            return -1;
        }
        for (i = 0; i < ary.length; i += 1) {
            if (ary[i] === item) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Cycles over properties in an object and calls a function for each
     * property value. If the function returns a truthy value, then the
     * iteration is stopped.
     */
    function eachProp(obj, func) {
        var prop;
        for (prop in obj) {
            if (hasProp(obj, prop) && indexOf(disallowedProps, prop) == -1) {
                if (func(obj[prop], prop)) {
                    break;
                }
            }
        }
    }

    /**
     * Simple function to mix in properties from source into target,
     * but only if target does not already have a property of the same name.
     */
    function mixin(target, source, force, deepStringMixin) {
        if (source) {
            eachProp(source, function (value, prop) {
                if (force || !hasProp(target, prop)) {
                    if (deepStringMixin && typeof value === 'object' && value &&
                        !isArray(value) && !isFunction(value) &&
                        !(value instanceof RegExp)) {

                        if (!target[prop]) {
                            target[prop] = {};
                        }
                        mixin(target[prop], value, force, deepStringMixin);
                    } else {
                        target[prop] = value;
                    }
                }
            });
        }
        return target;
    }

    //Similar to Function.prototype.bind, but the 'this' object is specified
    //first, since it is easier to read/figure out what 'this' will be.
    function bind(obj, fn) {
        return function () {
            return fn.apply(obj, arguments);
        };
    }

    function scripts() {
        return document.getElementsByTagName('script');
    }

    function defaultOnError(err) {
        throw err;
    }

    //Allow getting a global that is expressed in
    //dot notation, like 'a.b.c'.
    function getGlobal(value) {
        if (!value) {
            return value;
        }
        var g = global;
        each(value.split('.'), function (part) {
            g = g[part];
        });
        return g;
    }

    /**
     * Constructs an error with a pointer to an URL with more information.
     * @param {String} id the error ID that maps to an ID on a web page.
     * @param {String} message human readable error.
     * @param {Error} [err] the original error, if there is one.
     *
     * @returns {Error}
     */
    function makeError(id, msg, err, requireModules) {
        var e = new Error(msg + '\nhttps://requirejs.org/docs/errors.html#' + id);
        e.requireType = id;
        e.requireModules = requireModules;
        if (err) {
            e.originalError = err;
        }
        return e;
    }

    if (typeof define !== 'undefined') {
        //If a define is already in play via another AMD loader,
        //do not overwrite.
        return;
    }

    if (typeof requirejs !== 'undefined') {
        if (isFunction(requirejs)) {
            //Do not overwrite an existing requirejs instance.
            return;
        }
        cfg = requirejs;
        requirejs = undefined;
    }

    //Allow for a require config object
    if (typeof require !== 'undefined' && !isFunction(require)) {
        //assume it is a config object.
        cfg = require;
        require = undefined;
    }

    function newContext(contextName) {
        var inCheckLoaded, Module, context, handlers,
            checkLoadedTimeoutId,
            config = {
                //Defaults. Do not set a default for map
                //config to speed up normalize(), which
                //will run faster if there is no default.
                waitSeconds: 7,
                baseUrl: './',
                paths: {},
                bundles: {},
                pkgs: {},
                shim: {},
                config: {}
            },
            registry = {},
            //registry of just enabled modules, to speed
            //cycle breaking code when lots of modules
            //are registered, but not activated.
            enabledRegistry = {},
            undefEvents = {},
            defQueue = [],
            defined = {},
            urlFetched = {},
            bundlesMap = {},
            requireCounter = 1,
            unnormalizedCounter = 1;

        /**
         * Trims the . and .. from an array of path segments.
         * It will keep a leading path segment if a .. will become
         * the first path segment, to help with module name lookups,
         * which act like paths, but can be remapped. But the end result,
         * all paths that use this function should look normalized.
         * NOTE: this method MODIFIES the input array.
         * @param {Array} ary the array of path segments.
         */
        function trimDots(ary) {
            var i, part;
            for (i = 0; i < ary.length; i++) {
                part = ary[i];
                if (part === '.') {
                    ary.splice(i, 1);
                    i -= 1;
                } else if (part === '..') {
                    // If at the start, or previous value is still ..,
                    // keep them so that when converted to a path it may
                    // still work when converted to a path, even though
                    // as an ID it is less than ideal. In larger point
                    // releases, may be better to just kick out an error.
                    if (i === 0 || (i === 1 && ary[2] === '..') || ary[i - 1] === '..') {
                        continue;
                    } else if (i > 0) {
                        ary.splice(i - 1, 2);
                        i -= 2;
                    }
                }
            }
        }

        /**
         * Given a relative module name, like ./something, normalize it to
         * a real name that can be mapped to a path.
         * @param {String} name the relative name
         * @param {String} baseName a real name that the name arg is relative
         * to.
         * @param {Boolean} applyMap apply the map config to the value. Should
         * only be done if this normalization is for a dependency ID.
         * @returns {String} normalized name
         */
        function normalize(name, baseName, applyMap) {
            var pkgMain, mapValue, nameParts, i, j, nameSegment, lastIndex,
                foundMap, foundI, foundStarMap, starI, normalizedBaseParts,
                baseParts = (baseName && baseName.split('/')),
                map = config.map,
                starMap = map && map['*'];

            //Adjust any relative paths.
            if (name) {
                name = name.split('/');
                lastIndex = name.length - 1;

                // If wanting node ID compatibility, strip .js from end
                // of IDs. Have to do this here, and not in nameToUrl
                // because node allows either .js or non .js to map
                // to same file.
                if (config.nodeIdCompat && jsSuffixRegExp.test(name[lastIndex])) {
                    name[lastIndex] = name[lastIndex].replace(jsSuffixRegExp, '');
                }

                // Starts with a '.' so need the baseName
                if (name[0].charAt(0) === '.' && baseParts) {
                    //Convert baseName to array, and lop off the last part,
                    //so that . matches that 'directory' and not name of the baseName's
                    //module. For instance, baseName of 'one/two/three', maps to
                    //'one/two/three.js', but we want the directory, 'one/two' for
                    //this normalization.
                    normalizedBaseParts = baseParts.slice(0, baseParts.length - 1);
                    name = normalizedBaseParts.concat(name);
                }

                trimDots(name);
                name = name.join('/');
            }

            //Apply map config if available.
            if (applyMap && map && (baseParts || starMap)) {
                nameParts = name.split('/');

                outerLoop: for (i = nameParts.length; i > 0; i -= 1) {
                    nameSegment = nameParts.slice(0, i).join('/');

                    if (baseParts) {
                        //Find the longest baseName segment match in the config.
                        //So, do joins on the biggest to smallest lengths of baseParts.
                        for (j = baseParts.length; j > 0; j -= 1) {
                            mapValue = getOwn(map, baseParts.slice(0, j).join('/'));

                            //baseName segment has config, find if it has one for
                            //this name.
                            if (mapValue) {
                                mapValue = getOwn(mapValue, nameSegment);
                                if (mapValue) {
                                    //Match, update name to the new value.
                                    foundMap = mapValue;
                                    foundI = i;
                                    break outerLoop;
                                }
                            }
                        }
                    }

                    //Check for a star map match, but just hold on to it,
                    //if there is a shorter segment match later in a matching
                    //config, then favor over this star map.
                    if (!foundStarMap && starMap && getOwn(starMap, nameSegment)) {
                        foundStarMap = getOwn(starMap, nameSegment);
                        starI = i;
                    }
                }

                if (!foundMap && foundStarMap) {
                    foundMap = foundStarMap;
                    foundI = starI;
                }

                if (foundMap) {
                    nameParts.splice(0, foundI, foundMap);
                    name = nameParts.join('/');
                }
            }

            // If the name points to a package's name, use
            // the package main instead.
            pkgMain = getOwn(config.pkgs, name);

            return pkgMain ? pkgMain : name;
        }

        function removeScript(name) {
            if (isBrowser) {
                each(scripts(), function (scriptNode) {
                    if (scriptNode.getAttribute('data-requiremodule') === name &&
                            scriptNode.getAttribute('data-requirecontext') === context.contextName) {
                        scriptNode.parentNode.removeChild(scriptNode);
                        return true;
                    }
                });
            }
        }

        function hasPathFallback(id) {
            var pathConfig = getOwn(config.paths, id);
            if (pathConfig && isArray(pathConfig) && pathConfig.length > 1) {
                //Pop off the first array value, since it failed, and
                //retry
                pathConfig.shift();
                context.require.undef(id);

                //Custom require that does not do map translation, since
                //ID is "absolute", already mapped/resolved.
                context.makeRequire(null, {
                    skipMap: true
                })([id]);

                return true;
            }
        }

        //Turns a plugin!resource to [plugin, resource]
        //with the plugin being undefined if the name
        //did not have a plugin prefix.
        function splitPrefix(name) {
            var prefix,
                index = name ? name.indexOf('!') : -1;
            if (index > -1) {
                prefix = name.substring(0, index);
                name = name.substring(index + 1, name.length);
            }
            return [prefix, name];
        }

        /**
         * Creates a module mapping that includes plugin prefix, module
         * name, and path. If parentModuleMap is provided it will
         * also normalize the name via require.normalize()
         *
         * @param {String} name the module name
         * @param {String} [parentModuleMap] parent module map
         * for the module name, used to resolve relative names.
         * @param {Boolean} isNormalized: is the ID already normalized.
         * This is true if this call is done for a define() module ID.
         * @param {Boolean} applyMap: apply the map config to the ID.
         * Should only be true if this map is for a dependency.
         *
         * @returns {Object}
         */
        function makeModuleMap(name, parentModuleMap, isNormalized, applyMap) {
            var url, pluginModule, suffix, nameParts,
                prefix = null,
                parentName = parentModuleMap ? parentModuleMap.name : null,
                originalName = name,
                isDefine = true,
                normalizedName = '';

            //If no name, then it means it is a require call, generate an
            //internal name.
            if (!name) {
                isDefine = false;
                name = '_@r' + (requireCounter += 1);
            }

            nameParts = splitPrefix(name);
            prefix = nameParts[0];
            name = nameParts[1];

            if (prefix) {
                prefix = normalize(prefix, parentName, applyMap);
                pluginModule = getOwn(defined, prefix);
            }

            //Account for relative paths if there is a base name.
            if (name) {
                if (prefix) {
                    if (isNormalized) {
                        normalizedName = name;
                    } else if (pluginModule && pluginModule.normalize) {
                        //Plugin is loaded, use its normalize method.
                        normalizedName = pluginModule.normalize(name, function (name) {
                            return normalize(name, parentName, applyMap);
                        });
                    } else {
                        // If nested plugin references, then do not try to
                        // normalize, as it will not normalize correctly. This
                        // places a restriction on resourceIds, and the longer
                        // term solution is not to normalize until plugins are
                        // loaded and all normalizations to allow for async
                        // loading of a loader plugin. But for now, fixes the
                        // common uses. Details in #1131
                        normalizedName = name.indexOf('!') === -1 ?
                                         normalize(name, parentName, applyMap) :
                                         name;
                    }
                } else {
                    //A regular module.
                    normalizedName = normalize(name, parentName, applyMap);

                    //Normalized name may be a plugin ID due to map config
                    //application in normalize. The map config values must
                    //already be normalized, so do not need to redo that part.
                    nameParts = splitPrefix(normalizedName);
                    prefix = nameParts[0];
                    normalizedName = nameParts[1];
                    isNormalized = true;

                    url = context.nameToUrl(normalizedName);
                }
            }

            //If the id is a plugin id that cannot be determined if it needs
            //normalization, stamp it with a unique ID so two matching relative
            //ids that may conflict can be separate.
            suffix = prefix && !pluginModule && !isNormalized ?
                     '_unnormalized' + (unnormalizedCounter += 1) :
                     '';

            return {
                prefix: prefix,
                name: normalizedName,
                parentMap: parentModuleMap,
                unnormalized: !!suffix,
                url: url,
                originalName: originalName,
                isDefine: isDefine,
                id: (prefix ?
                        prefix + '!' + normalizedName :
                        normalizedName) + suffix
            };
        }

        function getModule(depMap) {
            var id = depMap.id,
                mod = getOwn(registry, id);

            if (!mod) {
                mod = registry[id] = new context.Module(depMap);
            }

            return mod;
        }

        function on(depMap, name, fn) {
            var id = depMap.id,
                mod = getOwn(registry, id);

            if (hasProp(defined, id) &&
                    (!mod || mod.defineEmitComplete)) {
                if (name === 'defined') {
                    fn(defined[id]);
                }
            } else {
                mod = getModule(depMap);
                if (mod.error && name === 'error') {
                    fn(mod.error);
                } else {
                    mod.on(name, fn);
                }
            }
        }

        function onError(err, errback) {
            var ids = err.requireModules,
                notified = false;

            if (errback) {
                errback(err);
            } else {
                each(ids, function (id) {
                    var mod = getOwn(registry, id);
                    if (mod) {
                        //Set error on module, so it skips timeout checks.
                        mod.error = err;
                        if (mod.events.error) {
                            notified = true;
                            mod.emit('error', err);
                        }
                    }
                });

                if (!notified) {
                    req.onError(err);
                }
            }
        }

        /**
         * Internal method to transfer globalQueue items to this context's
         * defQueue.
         */
        function takeGlobalQueue() {
            //Push all the globalDefQueue items into the context's defQueue
            if (globalDefQueue.length) {
                each(globalDefQueue, function(queueItem) {
                    var id = queueItem[0];
                    if (typeof id === 'string') {
                        context.defQueueMap[id] = true;
                    }
                    defQueue.push(queueItem);
                });
                globalDefQueue = [];
            }
        }

        handlers = {
            'require': function (mod) {
                if (mod.require) {
                    return mod.require;
                } else {
                    return (mod.require = context.makeRequire(mod.map));
                }
            },
            'exports': function (mod) {
                mod.usingExports = true;
                if (mod.map.isDefine) {
                    if (mod.exports) {
                        return (defined[mod.map.id] = mod.exports);
                    } else {
                        return (mod.exports = defined[mod.map.id] = {});
                    }
                }
            },
            'module': function (mod) {
                if (mod.module) {
                    return mod.module;
                } else {
                    return (mod.module = {
                        id: mod.map.id,
                        uri: mod.map.url,
                        config: function () {
                            return getOwn(config.config, mod.map.id) || {};
                        },
                        exports: mod.exports || (mod.exports = {})
                    });
                }
            }
        };

        function cleanRegistry(id) {
            //Clean up machinery used for waiting modules.
            delete registry[id];
            delete enabledRegistry[id];
        }

        function breakCycle(mod, traced, processed) {
            var id = mod.map.id;

            if (mod.error) {
                mod.emit('error', mod.error);
            } else {
                traced[id] = true;
                each(mod.depMaps, function (depMap, i) {
                    var depId = depMap.id,
                        dep = getOwn(registry, depId);

                    //Only force things that have not completed
                    //being defined, so still in the registry,
                    //and only if it has not been matched up
                    //in the module already.
                    if (dep && !mod.depMatched[i] && !processed[depId]) {
                        if (getOwn(traced, depId)) {
                            mod.defineDep(i, defined[depId]);
                            mod.check(); //pass false?
                        } else {
                            breakCycle(dep, traced, processed);
                        }
                    }
                });
                processed[id] = true;
            }
        }

        function checkLoaded() {
            var err, usingPathFallback,
                waitInterval = config.waitSeconds * 1000,
                //It is possible to disable the wait interval by using waitSeconds of 0.
                expired = waitInterval && (context.startTime + waitInterval) < new Date().getTime(),
                noLoads = [],
                reqCalls = [],
                stillLoading = false,
                needCycleCheck = true;

            //Do not bother if this call was a result of a cycle break.
            if (inCheckLoaded) {
                return;
            }

            inCheckLoaded = true;

            //Figure out the state of all the modules.
            eachProp(enabledRegistry, function (mod) {
                var map = mod.map,
                    modId = map.id;

                //Skip things that are not enabled or in error state.
                if (!mod.enabled) {
                    return;
                }

                if (!map.isDefine) {
                    reqCalls.push(mod);
                }

                if (!mod.error) {
                    //If the module should be executed, and it has not
                    //been inited and time is up, remember it.
                    if (!mod.inited && expired) {
                        if (hasPathFallback(modId)) {
                            usingPathFallback = true;
                            stillLoading = true;
                        } else {
                            noLoads.push(modId);
                            removeScript(modId);
                        }
                    } else if (!mod.inited && mod.fetched && map.isDefine) {
                        stillLoading = true;
                        if (!map.prefix) {
                            //No reason to keep looking for unfinished
                            //loading. If the only stillLoading is a
                            //plugin resource though, keep going,
                            //because it may be that a plugin resource
                            //is waiting on a non-plugin cycle.
                            return (needCycleCheck = false);
                        }
                    }
                }
            });

            if (expired && noLoads.length) {
                //If wait time expired, throw error of unloaded modules.
                err = makeError('timeout', 'Load timeout for modules: ' + noLoads, null, noLoads);
                err.contextName = context.contextName;
                return onError(err);
            }

            //Not expired, check for a cycle.
            if (needCycleCheck) {
                each(reqCalls, function (mod) {
                    breakCycle(mod, {}, {});
                });
            }

            //If still waiting on loads, and the waiting load is something
            //other than a plugin resource, or there are still outstanding
            //scripts, then just try back later.
            if ((!expired || usingPathFallback) && stillLoading) {
                //Something is still waiting to load. Wait for it, but only
                //if a timeout is not already in effect.
                if ((isBrowser || isWebWorker) && !checkLoadedTimeoutId) {
                    checkLoadedTimeoutId = setTimeout(function () {
                        checkLoadedTimeoutId = 0;
                        checkLoaded();
                    }, 50);
                }
            }

            inCheckLoaded = false;
        }

        Module = function (map) {
            this.events = getOwn(undefEvents, map.id) || {};
            this.map = map;
            this.shim = getOwn(config.shim, map.id);
            this.depExports = [];
            this.depMaps = [];
            this.depMatched = [];
            this.pluginMaps = {};
            this.depCount = 0;

            /* this.exports this.factory
               this.depMaps = [],
               this.enabled, this.fetched
            */
        };

        Module.prototype = {
            init: function (depMaps, factory, errback, options) {
                options = options || {};

                //Do not do more inits if already done. Can happen if there
                //are multiple define calls for the same module. That is not
                //a normal, common case, but it is also not unexpected.
                if (this.inited) {
                    return;
                }

                this.factory = factory;

                if (errback) {
                    //Register for errors on this module.
                    this.on('error', errback);
                } else if (this.events.error) {
                    //If no errback already, but there are error listeners
                    //on this module, set up an errback to pass to the deps.
                    errback = bind(this, function (err) {
                        this.emit('error', err);
                    });
                }

                //Do a copy of the dependency array, so that
                //source inputs are not modified. For example
                //"shim" deps are passed in here directly, and
                //doing a direct modification of the depMaps array
                //would affect that config.
                this.depMaps = depMaps && depMaps.slice(0);

                this.errback = errback;

                //Indicate this module has be initialized
                this.inited = true;

                this.ignore = options.ignore;

                //Could have option to init this module in enabled mode,
                //or could have been previously marked as enabled. However,
                //the dependencies are not known until init is called. So
                //if enabled previously, now trigger dependencies as enabled.
                if (options.enabled || this.enabled) {
                    //Enable this module and dependencies.
                    //Will call this.check()
                    this.enable();
                } else {
                    this.check();
                }
            },

            defineDep: function (i, depExports) {
                //Because of cycles, defined callback for a given
                //export can be called more than once.
                if (!this.depMatched[i]) {
                    this.depMatched[i] = true;
                    this.depCount -= 1;
                    this.depExports[i] = depExports;
                }
            },

            fetch: function () {
                if (this.fetched) {
                    return;
                }
                this.fetched = true;

                context.startTime = (new Date()).getTime();

                var map = this.map;

                //If the manager is for a plugin managed resource,
                //ask the plugin to load it now.
                if (this.shim) {
                    context.makeRequire(this.map, {
                        enableBuildCallback: true
                    })(this.shim.deps || [], bind(this, function () {
                        return map.prefix ? this.callPlugin() : this.load();
                    }));
                } else {
                    //Regular dependency.
                    return map.prefix ? this.callPlugin() : this.load();
                }
            },

            load: function () {
                var url = this.map.url;

                //Regular dependency.
                if (!urlFetched[url]) {
                    urlFetched[url] = true;
                    context.load(this.map.id, url);
                }
            },

            /**
             * Checks if the module is ready to define itself, and if so,
             * define it.
             */
            check: function () {
                if (!this.enabled || this.enabling) {
                    return;
                }

                var err, cjsModule,
                    id = this.map.id,
                    depExports = this.depExports,
                    exports = this.exports,
                    factory = this.factory;

                if (!this.inited) {
                    // Only fetch if not already in the defQueue.
                    if (!hasProp(context.defQueueMap, id)) {
                        this.fetch();
                    }
                } else if (this.error) {
                    this.emit('error', this.error);
                } else if (!this.defining) {
                    //The factory could trigger another require call
                    //that would result in checking this module to
                    //define itself again. If already in the process
                    //of doing that, skip this work.
                    this.defining = true;

                    if (this.depCount < 1 && !this.defined) {
                        if (isFunction(factory)) {
                            //If there is an error listener, favor passing
                            //to that instead of throwing an error. However,
                            //only do it for define()'d  modules. require
                            //errbacks should not be called for failures in
                            //their callbacks (#699). However if a global
                            //onError is set, use that.
                            if ((this.events.error && this.map.isDefine) ||
                                req.onError !== defaultOnError) {
                                try {
                                    exports = context.execCb(id, factory, depExports, exports);
                                } catch (e) {
                                    err = e;
                                }
                            } else {
                                exports = context.execCb(id, factory, depExports, exports);
                            }

                            // Favor return value over exports. If node/cjs in play,
                            // then will not have a return value anyway. Favor
                            // module.exports assignment over exports object.
                            if (this.map.isDefine && exports === undefined) {
                                cjsModule = this.module;
                                if (cjsModule) {
                                    exports = cjsModule.exports;
                                } else if (this.usingExports) {
                                    //exports already set the defined value.
                                    exports = this.exports;
                                }
                            }

                            if (err) {
                                err.requireMap = this.map;
                                err.requireModules = this.map.isDefine ? [this.map.id] : null;
                                err.requireType = this.map.isDefine ? 'define' : 'require';
                                return onError((this.error = err));
                            }

                        } else {
                            //Just a literal value
                            exports = factory;
                        }

                        this.exports = exports;

                        if (this.map.isDefine && !this.ignore) {
                            defined[id] = exports;

                            if (req.onResourceLoad) {
                                var resLoadMaps = [];
                                each(this.depMaps, function (depMap) {
                                    resLoadMaps.push(depMap.normalizedMap || depMap);
                                });
                                req.onResourceLoad(context, this.map, resLoadMaps);
                            }
                        }

                        //Clean up
                        cleanRegistry(id);

                        this.defined = true;
                    }

                    //Finished the define stage. Allow calling check again
                    //to allow define notifications below in the case of a
                    //cycle.
                    this.defining = false;

                    if (this.defined && !this.defineEmitted) {
                        this.defineEmitted = true;
                        this.emit('defined', this.exports);
                        this.defineEmitComplete = true;
                    }

                }
            },

            callPlugin: function () {
                var map = this.map,
                    id = map.id,
                    //Map already normalized the prefix.
                    pluginMap = makeModuleMap(map.prefix);

                //Mark this as a dependency for this plugin, so it
                //can be traced for cycles.
                this.depMaps.push(pluginMap);

                on(pluginMap, 'defined', bind(this, function (plugin) {
                    var load, normalizedMap, normalizedMod,
                        bundleId = getOwn(bundlesMap, this.map.id),
                        name = this.map.name,
                        parentName = this.map.parentMap ? this.map.parentMap.name : null,
                        localRequire = context.makeRequire(map.parentMap, {
                            enableBuildCallback: true
                        });

                    //If current map is not normalized, wait for that
                    //normalized name to load instead of continuing.
                    if (this.map.unnormalized) {
                        //Normalize the ID if the plugin allows it.
                        if (plugin.normalize) {
                            name = plugin.normalize(name, function (name) {
                                return normalize(name, parentName, true);
                            }) || '';
                        }

                        //prefix and name should already be normalized, no need
                        //for applying map config again either.
                        normalizedMap = makeModuleMap(map.prefix + '!' + name,
                                                      this.map.parentMap,
                                                      true);
                        on(normalizedMap,
                            'defined', bind(this, function (value) {
                                this.map.normalizedMap = normalizedMap;
                                this.init([], function () { return value; }, null, {
                                    enabled: true,
                                    ignore: true
                                });
                            }));

                        normalizedMod = getOwn(registry, normalizedMap.id);
                        if (normalizedMod) {
                            //Mark this as a dependency for this plugin, so it
                            //can be traced for cycles.
                            this.depMaps.push(normalizedMap);

                            if (this.events.error) {
                                normalizedMod.on('error', bind(this, function (err) {
                                    this.emit('error', err);
                                }));
                            }
                            normalizedMod.enable();
                        }

                        return;
                    }

                    //If a paths config, then just load that file instead to
                    //resolve the plugin, as it is built into that paths layer.
                    if (bundleId) {
                        this.map.url = context.nameToUrl(bundleId);
                        this.load();
                        return;
                    }

                    load = bind(this, function (value) {
                        this.init([], function () { return value; }, null, {
                            enabled: true
                        });
                    });

                    load.error = bind(this, function (err) {
                        this.inited = true;
                        this.error = err;
                        err.requireModules = [id];

                        //Remove temp unnormalized modules for this module,
                        //since they will never be resolved otherwise now.
                        eachProp(registry, function (mod) {
                            if (mod.map.id.indexOf(id + '_unnormalized') === 0) {
                                cleanRegistry(mod.map.id);
                            }
                        });

                        onError(err);
                    });

                    //Allow plugins to load other code without having to know the
                    //context or how to 'complete' the load.
                    load.fromText = bind(this, function (text, textAlt) {
                        /*jslint evil: true */
                        var moduleName = map.name,
                            moduleMap = makeModuleMap(moduleName),
                            hasInteractive = useInteractive;

                        //As of 2.1.0, support just passing the text, to reinforce
                        //fromText only being called once per resource. Still
                        //support old style of passing moduleName but discard
                        //that moduleName in favor of the internal ref.
                        if (textAlt) {
                            text = textAlt;
                        }

                        //Turn off interactive script matching for IE for any define
                        //calls in the text, then turn it back on at the end.
                        if (hasInteractive) {
                            useInteractive = false;
                        }

                        //Prime the system by creating a module instance for
                        //it.
                        getModule(moduleMap);

                        //Transfer any config to this other module.
                        if (hasProp(config.config, id)) {
                            config.config[moduleName] = config.config[id];
                        }

                        try {
                            req.exec(text);
                        } catch (e) {
                            return onError(makeError('fromtexteval',
                                             'fromText eval for ' + id +
                                            ' failed: ' + e,
                                             e,
                                             [id]));
                        }

                        if (hasInteractive) {
                            useInteractive = true;
                        }

                        //Mark this as a dependency for the plugin
                        //resource
                        this.depMaps.push(moduleMap);

                        //Support anonymous modules.
                        context.completeLoad(moduleName);

                        //Bind the value of that module to the value for this
                        //resource ID.
                        localRequire([moduleName], load);
                    });

                    //Use parentName here since the plugin's name is not reliable,
                    //could be some weird string with no path that actually wants to
                    //reference the parentName's path.
                    plugin.load(map.name, localRequire, load, config);
                }));

                context.enable(pluginMap, this);
                this.pluginMaps[pluginMap.id] = pluginMap;
            },

            enable: function () {
                enabledRegistry[this.map.id] = this;
                this.enabled = true;

                //Set flag mentioning that the module is enabling,
                //so that immediate calls to the defined callbacks
                //for dependencies do not trigger inadvertent load
                //with the depCount still being zero.
                this.enabling = true;

                //Enable each dependency
                each(this.depMaps, bind(this, function (depMap, i) {
                    var id, mod, handler;

                    if (typeof depMap === 'string') {
                        //Dependency needs to be converted to a depMap
                        //and wired up to this module.
                        depMap = makeModuleMap(depMap,
                                               (this.map.isDefine ? this.map : this.map.parentMap),
                                               false,
                                               !this.skipMap);
                        this.depMaps[i] = depMap;

                        handler = getOwn(handlers, depMap.id);

                        if (handler) {
                            this.depExports[i] = handler(this);
                            return;
                        }

                        this.depCount += 1;

                        on(depMap, 'defined', bind(this, function (depExports) {
                            if (this.undefed) {
                                return;
                            }
                            this.defineDep(i, depExports);
                            this.check();
                        }));

                        if (this.errback) {
                            on(depMap, 'error', bind(this, this.errback));
                        } else if (this.events.error) {
                            // No direct errback on this module, but something
                            // else is listening for errors, so be sure to
                            // propagate the error correctly.
                            on(depMap, 'error', bind(this, function(err) {
                                this.emit('error', err);
                            }));
                        }
                    }

                    id = depMap.id;
                    mod = registry[id];

                    //Skip special modules like 'require', 'exports', 'module'
                    //Also, don't call enable if it is already enabled,
                    //important in circular dependency cases.
                    if (!hasProp(handlers, id) && mod && !mod.enabled) {
                        context.enable(depMap, this);
                    }
                }));

                //Enable each plugin that is used in
                //a dependency
                eachProp(this.pluginMaps, bind(this, function (pluginMap) {
                    var mod = getOwn(registry, pluginMap.id);
                    if (mod && !mod.enabled) {
                        context.enable(pluginMap, this);
                    }
                }));

                this.enabling = false;

                this.check();
            },

            on: function (name, cb) {
                var cbs = this.events[name];
                if (!cbs) {
                    cbs = this.events[name] = [];
                }
                cbs.push(cb);
            },

            emit: function (name, evt) {
                each(this.events[name], function (cb) {
                    cb(evt);
                });
                if (name === 'error') {
                    //Now that the error handler was triggered, remove
                    //the listeners, since this broken Module instance
                    //can stay around for a while in the registry.
                    delete this.events[name];
                }
            }
        };

        function callGetModule(args) {
            //Skip modules already defined.
            if (!hasProp(defined, args[0])) {
                getModule(makeModuleMap(args[0], null, true)).init(args[1], args[2]);
            }
        }

        function removeListener(node, func, name, ieName) {
            //Favor detachEvent because of IE9
            //issue, see attachEvent/addEventListener comment elsewhere
            //in this file.
            if (node.detachEvent && !isOpera) {
                //Probably IE. If not it will throw an error, which will be
                //useful to know.
                if (ieName) {
                    node.detachEvent(ieName, func);
                }
            } else {
                node.removeEventListener(name, func, false);
            }
        }

        /**
         * Given an event from a script node, get the requirejs info from it,
         * and then removes the event listeners on the node.
         * @param {Event} evt
         * @returns {Object}
         */
        function getScriptData(evt) {
            //Using currentTarget instead of target for Firefox 2.0's sake. Not
            //all old browsers will be supported, but this one was easy enough
            //to support and still makes sense.
            var node = evt.currentTarget || evt.srcElement;

            //Remove the listeners once here.
            removeListener(node, context.onScriptLoad, 'load', 'onreadystatechange');
            removeListener(node, context.onScriptError, 'error');

            return {
                node: node,
                id: node && node.getAttribute('data-requiremodule')
            };
        }

        function intakeDefines() {
            var args;

            //Any defined modules in the global queue, intake them now.
            takeGlobalQueue();

            //Make sure any remaining defQueue items get properly processed.
            while (defQueue.length) {
                args = defQueue.shift();
                if (args[0] === null) {
                    return onError(makeError('mismatch', 'Mismatched anonymous define() module: ' +
                        args[args.length - 1]));
                } else {
                    //args are id, deps, factory. Should be normalized by the
                    //define() function.
                    callGetModule(args);
                }
            }
            context.defQueueMap = {};
        }

        context = {
            config: config,
            contextName: contextName,
            registry: registry,
            defined: defined,
            urlFetched: urlFetched,
            defQueue: defQueue,
            defQueueMap: {},
            Module: Module,
            makeModuleMap: makeModuleMap,
            nextTick: req.nextTick,
            onError: onError,

            /**
             * Set a configuration for the context.
             * @param {Object} cfg config object to integrate.
             */
            configure: function (cfg) {
                //Make sure the baseUrl ends in a slash.
                if (cfg.baseUrl) {
                    if (cfg.baseUrl.charAt(cfg.baseUrl.length - 1) !== '/') {
                        cfg.baseUrl += '/';
                    }
                }

                // Convert old style urlArgs string to a function.
                if (typeof cfg.urlArgs === 'string') {
                    var urlArgs = cfg.urlArgs;
                    cfg.urlArgs = function(id, url) {
                        return (url.indexOf('?') === -1 ? '?' : '&') + urlArgs;
                    };
                }

                //Save off the paths since they require special processing,
                //they are additive.
                var shim = config.shim,
                    objs = {
                        paths: true,
                        bundles: true,
                        config: true,
                        map: true
                    };

                eachProp(cfg, function (value, prop) {
                    if (objs[prop]) {
                        if (!config[prop]) {
                            config[prop] = {};
                        }
                        mixin(config[prop], value, true, true);
                    } else {
                        config[prop] = value;
                    }
                });

                //Reverse map the bundles
                if (cfg.bundles) {
                    eachProp(cfg.bundles, function (value, prop) {
                        each(value, function (v) {
                            if (v !== prop) {
                                bundlesMap[v] = prop;
                            }
                        });
                    });
                }

                //Merge shim
                if (cfg.shim) {
                    eachProp(cfg.shim, function (value, id) {
                        //Normalize the structure
                        if (isArray(value)) {
                            value = {
                                deps: value
                            };
                        }
                        if ((value.exports || value.init) && !value.exportsFn) {
                            value.exportsFn = context.makeShimExports(value);
                        }
                        shim[id] = value;
                    });
                    config.shim = shim;
                }

                //Adjust packages if necessary.
                if (cfg.packages) {
                    each(cfg.packages, function (pkgObj) {
                        var location, name;

                        pkgObj = typeof pkgObj === 'string' ? {name: pkgObj} : pkgObj;

                        name = pkgObj.name;
                        location = pkgObj.location;
                        if (location) {
                            config.paths[name] = pkgObj.location;
                        }

                        //Save pointer to main module ID for pkg name.
                        //Remove leading dot in main, so main paths are normalized,
                        //and remove any trailing .js, since different package
                        //envs have different conventions: some use a module name,
                        //some use a file name.
                        config.pkgs[name] = pkgObj.name + '/' + (pkgObj.main || 'main')
                                     .replace(currDirRegExp, '')
                                     .replace(jsSuffixRegExp, '');
                    });
                }

                //If there are any "waiting to execute" modules in the registry,
                //update the maps for them, since their info, like URLs to load,
                //may have changed.
                eachProp(registry, function (mod, id) {
                    //If module already has init called, since it is too
                    //late to modify them, and ignore unnormalized ones
                    //since they are transient.
                    if (!mod.inited && !mod.map.unnormalized) {
                        mod.map = makeModuleMap(id, null, true);
                    }
                });

                //If a deps array or a config callback is specified, then call
                //require with those args. This is useful when require is defined as a
                //config object before require.js is loaded.
                if (cfg.deps || cfg.callback) {
                    context.require(cfg.deps || [], cfg.callback);
                }
            },

            makeShimExports: function (value) {
                function fn() {
                    var ret;
                    if (value.init) {
                        ret = value.init.apply(global, arguments);
                    }
                    return ret || (value.exports && getGlobal(value.exports));
                }
                return fn;
            },

            makeRequire: function (relMap, options) {
                options = options || {};

                function localRequire(deps, callback, errback) {
                    var id, map, requireMod;

                    if (options.enableBuildCallback && callback && isFunction(callback)) {
                        callback.__requireJsBuild = true;
                    }

                    if (typeof deps === 'string') {
                        if (isFunction(callback)) {
                            //Invalid call
                            return onError(makeError('requireargs', 'Invalid require call'), errback);
                        }

                        //If require|exports|module are requested, get the
                        //value for them from the special handlers. Caveat:
                        //this only works while module is being defined.
                        if (relMap && hasProp(handlers, deps)) {
                            return handlers[deps](registry[relMap.id]);
                        }

                        //Synchronous access to one module. If require.get is
                        //available (as in the Node adapter), prefer that.
                        if (req.get) {
                            return req.get(context, deps, relMap, localRequire);
                        }

                        //Normalize module name, if it contains . or ..
                        map = makeModuleMap(deps, relMap, false, true);
                        id = map.id;

                        if (!hasProp(defined, id)) {
                            return onError(makeError('notloaded', 'Module name "' +
                                        id +
                                        '" has not been loaded yet for context: ' +
                                        contextName +
                                        (relMap ? '' : '. Use require([])')));
                        }
                        return defined[id];
                    }

                    //Grab defines waiting in the global queue.
                    intakeDefines();

                    //Mark all the dependencies as needing to be loaded.
                    context.nextTick(function () {
                        //Some defines could have been added since the
                        //require call, collect them.
                        intakeDefines();

                        requireMod = getModule(makeModuleMap(null, relMap));

                        //Store if map config should be applied to this require
                        //call for dependencies.
                        requireMod.skipMap = options.skipMap;

                        requireMod.init(deps, callback, errback, {
                            enabled: true
                        });

                        checkLoaded();
                    });

                    return localRequire;
                }

                mixin(localRequire, {
                    isBrowser: isBrowser,

                    /**
                     * Converts a module name + .extension into an URL path.
                     * *Requires* the use of a module name. It does not support using
                     * plain URLs like nameToUrl.
                     */
                    toUrl: function (moduleNamePlusExt) {
                        var ext,
                            index = moduleNamePlusExt.lastIndexOf('.'),
                            segment = moduleNamePlusExt.split('/')[0],
                            isRelative = segment === '.' || segment === '..';

                        //Have a file extension alias, and it is not the
                        //dots from a relative path.
                        if (index !== -1 && (!isRelative || index > 1)) {
                            ext = moduleNamePlusExt.substring(index, moduleNamePlusExt.length);
                            moduleNamePlusExt = moduleNamePlusExt.substring(0, index);
                        }

                        return context.nameToUrl(normalize(moduleNamePlusExt,
                                                relMap && relMap.id, true), ext,  true);
                    },

                    defined: function (id) {
                        return hasProp(defined, makeModuleMap(id, relMap, false, true).id);
                    },

                    specified: function (id) {
                        id = makeModuleMap(id, relMap, false, true).id;
                        return hasProp(defined, id) || hasProp(registry, id);
                    }
                });

                //Only allow undef on top level require calls
                if (!relMap) {
                    localRequire.undef = function (id) {
                        //Bind any waiting define() calls to this context,
                        //fix for #408
                        takeGlobalQueue();

                        var map = makeModuleMap(id, relMap, true),
                            mod = getOwn(registry, id);

                        mod.undefed = true;
                        removeScript(id);

                        delete defined[id];
                        delete urlFetched[map.url];
                        delete undefEvents[id];

                        //Clean queued defines too. Go backwards
                        //in array so that the splices do not
                        //mess up the iteration.
                        eachReverse(defQueue, function(args, i) {
                            if (args[0] === id) {
                                defQueue.splice(i, 1);
                            }
                        });
                        delete context.defQueueMap[id];

                        if (mod) {
                            //Hold on to listeners in case the
                            //module will be attempted to be reloaded
                            //using a different config.
                            if (mod.events.defined) {
                                undefEvents[id] = mod.events;
                            }

                            cleanRegistry(id);
                        }
                    };
                }

                return localRequire;
            },

            /**
             * Called to enable a module if it is still in the registry
             * awaiting enablement. A second arg, parent, the parent module,
             * is passed in for context, when this method is overridden by
             * the optimizer. Not shown here to keep code compact.
             */
            enable: function (depMap) {
                var mod = getOwn(registry, depMap.id);
                if (mod) {
                    getModule(depMap).enable();
                }
            },

            /**
             * Internal method used by environment adapters to complete a load event.
             * A load event could be a script load or just a load pass from a synchronous
             * load call.
             * @param {String} moduleName the name of the module to potentially complete.
             */
            completeLoad: function (moduleName) {
                var found, args, mod,
                    shim = getOwn(config.shim, moduleName) || {},
                    shExports = shim.exports;

                takeGlobalQueue();

                while (defQueue.length) {
                    args = defQueue.shift();
                    if (args[0] === null) {
                        args[0] = moduleName;
                        //If already found an anonymous module and bound it
                        //to this name, then this is some other anon module
                        //waiting for its completeLoad to fire.
                        if (found) {
                            break;
                        }
                        found = true;
                    } else if (args[0] === moduleName) {
                        //Found matching define call for this script!
                        found = true;
                    }

                    callGetModule(args);
                }
                context.defQueueMap = {};

                //Do this after the cycle of callGetModule in case the result
                //of those calls/init calls changes the registry.
                mod = getOwn(registry, moduleName);

                if (!found && !hasProp(defined, moduleName) && mod && !mod.inited) {
                    if (config.enforceDefine && (!shExports || !getGlobal(shExports))) {
                        if (hasPathFallback(moduleName)) {
                            return;
                        } else {
                            return onError(makeError('nodefine',
                                             'No define call for ' + moduleName,
                                             null,
                                             [moduleName]));
                        }
                    } else {
                        //A script that does not call define(), so just simulate
                        //the call for it.
                        callGetModule([moduleName, (shim.deps || []), shim.exportsFn]);
                    }
                }

                checkLoaded();
            },

            /**
             * Converts a module name to a file path. Supports cases where
             * moduleName may actually be just an URL.
             * Note that it **does not** call normalize on the moduleName,
             * it is assumed to have already been normalized. This is an
             * internal API, not a public one. Use toUrl for the public API.
             */
            nameToUrl: function (moduleName, ext, skipExt) {
                var paths, syms, i, parentModule, url,
                    parentPath, bundleId,
                    pkgMain = getOwn(config.pkgs, moduleName);

                if (pkgMain) {
                    moduleName = pkgMain;
                }

                bundleId = getOwn(bundlesMap, moduleName);

                if (bundleId) {
                    return context.nameToUrl(bundleId, ext, skipExt);
                }

                //If a colon is in the URL, it indicates a protocol is used and it is just
                //an URL to a file, or if it starts with a slash, contains a query arg (i.e. ?)
                //or ends with .js, then assume the user meant to use an url and not a module id.
                //The slash is important for protocol-less URLs as well as full paths.
                if (req.jsExtRegExp.test(moduleName)) {
                    //Just a plain path, not module name lookup, so just return it.
                    //Add extension if it is included. This is a bit wonky, only non-.js things pass
                    //an extension, this method probably needs to be reworked.
                    url = moduleName + (ext || '');
                } else {
                    //A module that needs to be converted to a path.
                    paths = config.paths;

                    syms = moduleName.split('/');
                    //For each module name segment, see if there is a path
                    //registered for it. Start with most specific name
                    //and work up from it.
                    for (i = syms.length; i > 0; i -= 1) {
                        parentModule = syms.slice(0, i).join('/');

                        parentPath = getOwn(paths, parentModule);
                        if (parentPath) {
                            //If an array, it means there are a few choices,
                            //Choose the one that is desired
                            if (isArray(parentPath)) {
                                parentPath = parentPath[0];
                            }
                            syms.splice(0, i, parentPath);
                            break;
                        }
                    }

                    //Join the path parts together, then figure out if baseUrl is needed.
                    url = syms.join('/');
                    url += (ext || (/^data\:|^blob\:|\?/.test(url) || skipExt ? '' : '.js'));
                    url = (url.charAt(0) === '/' || url.match(/^[\w\+\.\-]+:/) ? '' : config.baseUrl) + url;
                }

                return config.urlArgs && !/^blob\:/.test(url) ?
                       url + config.urlArgs(moduleName, url) : url;
            },

            //Delegates to req.load. Broken out as a separate function to
            //allow overriding in the optimizer.
            load: function (id, url) {
                req.load(context, id, url);
            },

            /**
             * Executes a module callback function. Broken out as a separate function
             * solely to allow the build system to sequence the files in the built
             * layer in the right sequence.
             *
             * @private
             */
            execCb: function (name, callback, args, exports) {
                return callback.apply(exports, args);
            },

            /**
             * callback for script loads, used to check status of loading.
             *
             * @param {Event} evt the event from the browser for the script
             * that was loaded.
             */
            onScriptLoad: function (evt) {
                //Using currentTarget instead of target for Firefox 2.0's sake. Not
                //all old browsers will be supported, but this one was easy enough
                //to support and still makes sense.
                if (evt.type === 'load' ||
                        (readyRegExp.test((evt.currentTarget || evt.srcElement).readyState))) {
                    //Reset interactive script so a script node is not held onto for
                    //to long.
                    interactiveScript = null;

                    //Pull out the name of the module and the context.
                    var data = getScriptData(evt);
                    context.completeLoad(data.id);
                }
            },

            /**
             * Callback for script errors.
             */
            onScriptError: function (evt) {
                var data = getScriptData(evt);
                if (!hasPathFallback(data.id)) {
                    var parents = [];
                    eachProp(registry, function(value, key) {
                        if (key.indexOf('_@r') !== 0) {
                            each(value.depMaps, function(depMap) {
                                if (depMap.id === data.id) {
                                    parents.push(key);
                                    return true;
                                }
                            });
                        }
                    });
                    return onError(makeError('scripterror', 'Script error for "' + data.id +
                                             (parents.length ?
                                             '", needed by: ' + parents.join(', ') :
                                             '"'), evt, [data.id]));
                }
            }
        };

        context.require = context.makeRequire();
        return context;
    }

    /**
     * Main entry point.
     *
     * If the only argument to require is a string, then the module that
     * is represented by that string is fetched for the appropriate context.
     *
     * If the first argument is an array, then it will be treated as an array
     * of dependency string names to fetch. An optional function callback can
     * be specified to execute when all of those dependencies are available.
     *
     * Make a local req variable to help Caja compliance (it assumes things
     * on a require that are not standardized), and to give a short
     * name for minification/local scope use.
     */
    req = requirejs = function (deps, callback, errback, optional) {

        //Find the right context, use default
        var context, config,
            contextName = defContextName;

        // Determine if have config object in the call.
        if (!isArray(deps) && typeof deps !== 'string') {
            // deps is a config object
            config = deps;
            if (isArray(callback)) {
                // Adjust args if there are dependencies
                deps = callback;
                callback = errback;
                errback = optional;
            } else {
                deps = [];
            }
        }

        if (config && config.context) {
            contextName = config.context;
        }

        context = getOwn(contexts, contextName);
        if (!context) {
            context = contexts[contextName] = req.s.newContext(contextName);
        }

        if (config) {
            context.configure(config);
        }

        return context.require(deps, callback, errback);
    };

    /**
     * Support require.config() to make it easier to cooperate with other
     * AMD loaders on globally agreed names.
     */
    req.config = function (config) {
        return req(config);
    };

    /**
     * Execute something after the current tick
     * of the event loop. Override for other envs
     * that have a better solution than setTimeout.
     * @param  {Function} fn function to execute later.
     */
    req.nextTick = typeof setTimeout !== 'undefined' ? function (fn) {
        setTimeout(fn, 4);
    } : function (fn) { fn(); };

    /**
     * Export require as a global, but only if it does not already exist.
     */
    if (!require) {
        require = req;
    }

    req.version = version;

    //Used to filter out dependencies that are already paths.
    req.jsExtRegExp = /^\/|:|\?|\.js$/;
    req.isBrowser = isBrowser;
    s = req.s = {
        contexts: contexts,
        newContext: newContext
    };

    //Create default context.
    req({});

    //Exports some context-sensitive methods on global require.
    each([
        'toUrl',
        'undef',
        'defined',
        'specified'
    ], function (prop) {
        //Reference from contexts instead of early binding to default context,
        //so that during builds, the latest instance of the default context
        //with its config gets used.
        req[prop] = function () {
            var ctx = contexts[defContextName];
            return ctx.require[prop].apply(ctx, arguments);
        };
    });

    if (isBrowser) {
        head = s.head = document.getElementsByTagName('head')[0];
        //If BASE tag is in play, using appendChild is a problem for IE6.
        //When that browser dies, this can be removed. Details in this jQuery bug:
        //http://dev.jquery.com/ticket/2709
        baseElement = document.getElementsByTagName('base')[0];
        if (baseElement) {
            head = s.head = baseElement.parentNode;
        }
    }

    /**
     * Any errors that require explicitly generates will be passed to this
     * function. Intercept/override it if you want custom error handling.
     * @param {Error} err the error object.
     */
    req.onError = defaultOnError;

    /**
     * Creates the node for the load command. Only used in browser envs.
     */
    req.createNode = function (config, moduleName, url) {
        var node = config.xhtml ?
                document.createElementNS('http://www.w3.org/1999/xhtml', 'html:script') :
                document.createElement('script');
        node.type = config.scriptType || 'text/javascript';
        node.charset = 'utf-8';
        node.async = true;
        return node;
    };

    /**
     * Does the request to load a module for the browser case.
     * Make this a separate function to allow other environments
     * to override it.
     *
     * @param {Object} context the require context to find state.
     * @param {String} moduleName the name of the module.
     * @param {Object} url the URL to the module.
     */
    req.load = function (context, moduleName, url) {
        var config = (context && context.config) || {},
            node;
        if (isBrowser) {
            //In the browser so use a script tag
            node = req.createNode(config, moduleName, url);

            node.setAttribute('data-requirecontext', context.contextName);
            node.setAttribute('data-requiremodule', moduleName);

            //Set up load listener. Test attachEvent first because IE9 has
            //a subtle issue in its addEventListener and script onload firings
            //that do not match the behavior of all other browsers with
            //addEventListener support, which fire the onload event for a
            //script right after the script execution. See:
            //https://connect.microsoft.com/IE/feedback/details/648057/script-onload-event-is-not-fired-immediately-after-script-execution
            //UNFORTUNATELY Opera implements attachEvent but does not follow the script
            //script execution mode.
            if (node.attachEvent &&
                    //Check if node.attachEvent is artificially added by custom script or
                    //natively supported by browser
                    //read https://github.com/requirejs/requirejs/issues/187
                    //if we can NOT find [native code] then it must NOT natively supported.
                    //in IE8, node.attachEvent does not have toString()
                    //Note the test for "[native code" with no closing brace, see:
                    //https://github.com/requirejs/requirejs/issues/273
                    !(node.attachEvent.toString && node.attachEvent.toString().indexOf('[native code') < 0) &&
                    !isOpera) {
                //Probably IE. IE (at least 6-8) do not fire
                //script onload right after executing the script, so
                //we cannot tie the anonymous define call to a name.
                //However, IE reports the script as being in 'interactive'
                //readyState at the time of the define call.
                useInteractive = true;

                node.attachEvent('onreadystatechange', context.onScriptLoad);
                //It would be great to add an error handler here to catch
                //404s in IE9+. However, onreadystatechange will fire before
                //the error handler, so that does not help. If addEventListener
                //is used, then IE will fire error before load, but we cannot
                //use that pathway given the connect.microsoft.com issue
                //mentioned above about not doing the 'script execute,
                //then fire the script load event listener before execute
                //next script' that other browsers do.
                //Best hope: IE10 fixes the issues,
                //and then destroys all installs of IE 6-9.
                //node.attachEvent('onerror', context.onScriptError);
            } else {
                node.addEventListener('load', context.onScriptLoad, false);
                node.addEventListener('error', context.onScriptError, false);
            }
            node.src = url;

            //Calling onNodeCreated after all properties on the node have been
            //set, but before it is placed in the DOM.
            if (config.onNodeCreated) {
                config.onNodeCreated(node, config, moduleName, url);
            }

            //For some cache cases in IE 6-8, the script executes before the end
            //of the appendChild execution, so to tie an anonymous define
            //call to the module name (which is stored on the node), hold on
            //to a reference to this node, but clear after the DOM insertion.
            currentlyAddingScript = node;
            if (baseElement) {
                head.insertBefore(node, baseElement);
            } else {
                head.appendChild(node);
            }
            currentlyAddingScript = null;

            return node;
        } else if (isWebWorker) {
            try {
                //In a web worker, use importScripts. This is not a very
                //efficient use of importScripts, importScripts will block until
                //its script is downloaded and evaluated. However, if web workers
                //are in play, the expectation is that a build has been done so
                //that only one script needs to be loaded anyway. This may need
                //to be reevaluated if other use cases become common.

                // Post a task to the event loop to work around a bug in WebKit
                // where the worker gets garbage-collected after calling
                // importScripts(): https://webkit.org/b/153317
                setTimeout(function() {}, 0);
                importScripts(url);

                //Account for anonymous modules
                context.completeLoad(moduleName);
            } catch (e) {
                context.onError(makeError('importscripts',
                                'importScripts failed for ' +
                                    moduleName + ' at ' + url,
                                e,
                                [moduleName]));
            }
        }
    };

    function getInteractiveScript() {
        if (interactiveScript && interactiveScript.readyState === 'interactive') {
            return interactiveScript;
        }

        eachReverse(scripts(), function (script) {
            if (script.readyState === 'interactive') {
                return (interactiveScript = script);
            }
        });
        return interactiveScript;
    }

    //Look for a data-main script attribute, which could also adjust the baseUrl.
    if (isBrowser && !cfg.skipDataMain) {
        //Figure out baseUrl. Get it from the script tag with require.js in it.
        eachReverse(scripts(), function (script) {
            //Set the 'head' where we can append children by
            //using the script's parent.
            if (!head) {
                head = script.parentNode;
            }

            //Look for a data-main attribute to set main script for the page
            //to load. If it is there, the path to data main becomes the
            //baseUrl, if it is not already set.
            dataMain = script.getAttribute('data-main');
            if (dataMain) {
                //Preserve dataMain in case it is a path (i.e. contains '?')
                mainScript = dataMain;

                //Set final baseUrl if there is not already an explicit one,
                //but only do so if the data-main value is not a loader plugin
                //module ID.
                if (!cfg.baseUrl && mainScript.indexOf('!') === -1) {
                    //Pull off the directory of data-main for use as the
                    //baseUrl.
                    src = mainScript.split('/');
                    mainScript = src.pop();
                    subPath = src.length ? src.join('/')  + '/' : './';

                    cfg.baseUrl = subPath;
                }

                //Strip off any trailing .js since mainScript is now
                //like a module name.
                mainScript = mainScript.replace(jsSuffixRegExp, '');

                //If mainScript is still a path, fall back to dataMain
                if (req.jsExtRegExp.test(mainScript)) {
                    mainScript = dataMain;
                }

                //Put the data-main script in the files to load.
                cfg.deps = cfg.deps ? cfg.deps.concat(mainScript) : [mainScript];

                return true;
            }
        });
    }

    /**
     * The function that handles definitions of modules. Differs from
     * require() in that a string for the module should be the first argument,
     * and the function to execute after dependencies are loaded should
     * return a value to define the module corresponding to the first argument's
     * name.
     */
    define = function (name, deps, callback) {
        var node, context;

        //Allow for anonymous modules
        if (typeof name !== 'string') {
            //Adjust args appropriately
            callback = deps;
            deps = name;
            name = null;
        }

        //This module may not have dependencies
        if (!isArray(deps)) {
            callback = deps;
            deps = null;
        }

        //If no name, and callback is a function, then figure out if it a
        //CommonJS thing with dependencies.
        if (!deps && isFunction(callback)) {
            deps = [];
            //Remove comments from the callback string,
            //look for require calls, and pull them into the dependencies,
            //but only if there are function args.
            if (callback.length) {
                callback
                    .toString()
                    .replace(commentRegExp, commentReplace)
                    .replace(cjsRequireRegExp, function (match, dep) {
                        deps.push(dep);
                    });

                //May be a CommonJS thing even without require calls, but still
                //could use exports, and module. Avoid doing exports and module
                //work though if it just needs require.
                //REQUIRES the function to expect the CommonJS variables in the
                //order listed below.
                deps = (callback.length === 1 ? ['require'] : ['require', 'exports', 'module']).concat(deps);
            }
        }

        //If in IE 6-8 and hit an anonymous define() call, do the interactive
        //work.
        if (useInteractive) {
            node = currentlyAddingScript || getInteractiveScript();
            if (node) {
                if (!name) {
                    name = node.getAttribute('data-requiremodule');
                }
                context = contexts[node.getAttribute('data-requirecontext')];
            }
        }

        //Always save off evaluating the def call until the script onload handler.
        //This allows multiple modules to be in a file without prematurely
        //tracing dependencies, and allows for anonymous module support,
        //where the module name is not known until the script onload event
        //occurs. If no context, use the global queue, and get it processed
        //in the onscript load callback.
        if (context) {
            context.defQueue.push([name, deps, callback]);
            context.defQueueMap[name] = true;
        } else {
            globalDefQueue.push([name, deps, callback]);
        }
    };

    define.amd = {
        jQuery: true
    };

    /**
     * Executes the text. Normally just uses eval, but can be modified
     * to use a better, environment-specific call. Only used for transpiling
     * loader plugins, not for plain JS modules.
     * @param {String} text the text to execute/evaluate.
     */
    req.exec = function (text) {
        /*jslint evil: true */
        return eval(text);
    };

    //Set up with config info.
    req(cfg);
}(this, (typeof setTimeout === 'undefined' ? undefined : setTimeout)));
