import{$ as e,C as t,E as n,H as r,I as i,P as a,W as o,Z as s,n as c,nt as l,r as u,rt as d,t as f,tt as p,w as m,z as h}from"./index-jMssmyJk.js";import{A as g,B as _,C as v,D as y,F as b,H as x,I as S,L as C,M as w,N as T,O as ee,P as E,R as te,S as D,T as O,U as k,V as A,W as ne,_ as j,a as M,b as re,c as N,f as ie,g as P,h as ae,i as F,j as oe,k as se,l as I,m as ce,n as le,o as ue,p as de,r as fe,s as pe,t as me,u as he,v as ge,w as _e,x as ve,y as ye,z as be}from"./three.module-BIfSn8qf.js";function xe(e,t){return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()}function Se(e,t,n,r=new Date){let i=new Date(e,t,n,12);return xe(i,r)?new Date(r):i}function Ce(e,t,n=new Date){return Se(e,0,t+1,n)}function we(e,t,n=new Date){return Se(e.getFullYear(),e.getMonth(),e.getDate()+t,n)}function Te(e,t,n=new Date){let r=new Date(e.getFullYear(),e.getMonth()+t,1,12),i=new Date(r.getFullYear(),r.getMonth()+1,0,12).getDate();return Se(r.getFullYear(),r.getMonth(),Math.min(e.getDate(),i),n)}var Ee=new M,De=new x,Oe=class extends ae{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new ie([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new ie([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new P(t,6,1);return this.setAttribute(`instanceStart`,new j(n,3,0)),this.setAttribute(`instanceEnd`,new j(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new P(t,6,1);return this.setAttribute(`instanceColorStart`,new j(n,3,0)),this.setAttribute(`instanceColorEnd`,new j(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ne(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new M);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ee.setFromBufferAttribute(t),this.boundingBox.union(Ee))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new b),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)De.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(De)),De.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(De));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};le.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new A(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},me.line={uniforms:_.merge([le.common,le.fog,le.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ke=class extends E{constructor(e){super({type:`LineMaterial`,uniforms:_.clone(me.line.uniforms),vertexShader:me.line.vertexShader,fragmentShader:me.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},Ae=new k,je=new x,Me=new x,Ne=new k,L=new k,Pe=new k,Fe=new x,Ie=new ve,Le=new ye,Re=new x,ze=new M,Be=new b,R=new k,Ve,He;function z(e,t,n){return R.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),R.multiplyScalar(1/R.w),R.x=He/n.width,R.y=He/n.height,R.applyMatrix4(e.projectionMatrixInverse),R.multiplyScalar(1/R.w),Math.abs(Math.max(R.x,R.y))}function Ue(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){Le.start.fromBufferAttribute(i,r),Le.end.fromBufferAttribute(a,r),Le.applyMatrix4(n);let o=new x,s=new x;Ve.distanceSqToSegment(Le.start,Le.end,s,o),s.distanceTo(o)<He*.5&&t.push({point:s,pointOnLine:o,distance:Ve.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function We(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;Ve.at(1,Pe),Pe.w=1,Pe.applyMatrix4(t.matrixWorldInverse),Pe.applyMatrix4(r),Pe.multiplyScalar(1/Pe.w),Pe.x*=i.x/2,Pe.y*=i.y/2,Pe.z=0,Fe.copy(Pe),Ie.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(Ne.fromBufferAttribute(s,t),L.fromBufferAttribute(c,t),Ne.w=1,L.w=1,Ne.applyMatrix4(Ie),L.applyMatrix4(Ie),Ne.z>u&&L.z>u)continue;if(Ne.z>u){let e=Ne.z-L.z,t=(Ne.z-u)/e;Ne.lerp(L,t)}else if(L.z>u){let e=L.z-Ne.z,t=(L.z-u)/e;L.lerp(Ne,t)}Ne.applyMatrix4(r),L.applyMatrix4(r),Ne.multiplyScalar(1/Ne.w),L.multiplyScalar(1/L.w),Ne.x*=i.x/2,Ne.y*=i.y/2,L.x*=i.x/2,L.y*=i.y/2,Le.start.copy(Ne),Le.start.z=0,Le.end.copy(L),Le.end.z=0;let o=Le.closestPointToPointParameter(Fe,!0);Le.at(o,Re);let l=re.lerp(Ne.z,L.z,o),d=l>=-1&&l<=1,f=Fe.distanceTo(Re)<He*.5;if(d&&f){Le.start.fromBufferAttribute(s,t),Le.end.fromBufferAttribute(c,t),Le.start.applyMatrix4(a),Le.end.applyMatrix4(a);let r=new x,i=new x;Ve.distanceSqToSegment(Le.start,Le.end,i,r),n.push({point:i,pointOnLine:r,distance:Ve.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}var Ge=class extends D{constructor(e=new Oe,t=new ke({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)je.fromBufferAttribute(t,e),Me.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+je.distanceTo(Me);let i=new P(r,2,1);return e.setAttribute(`instanceDistanceStart`,new j(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new j(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Ve=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;He=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),Be.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?He*.5:z(r,Math.max(r.near,Be.distanceToPoint(Ve.origin)),s.resolution),Be.radius+=c,Ve.intersectsSphere(Be)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ze.copy(o.boundingBox).applyMatrix4(a);let l;l=n?He*.5:z(r,Math.max(r.near,ze.distanceToPoint(Ve.origin)),s.resolution),ze.expandByScalar(l),Ve.intersectsBox(ze)!==!1&&(n?Ue(this,t):We(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Ae),this.material.uniforms.resolution.value.set(Ae.z,Ae.w))}},Ke={mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],earth:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]]},qe={mercury:[[.38709843,.20563661,7.00559432,252.25166724,77.45771895,48.33961819],[0,2123e-8,-.00590158,149472.67486623,.15940013,-.12214182]],venus:[[.72332102,.00676399,3.39777545,181.9797085,131.76755713,76.67261496],[-26e-8,-5107e-8,43494e-8,58517.8156026,.05679648,-.27274174]],earth:[[1.00000018,.01673163,-54346e-8,100.46691572,102.93005885,-5.11260389],[-3e-8,-3661e-8,-.01337178,35999.37306329,.3179526,-.24123856]],mars:[[1.52371243,.09336511,1.85181869,-4.56813164,-23.91744784,49.71320984],[97e-8,9149e-8,-.00724757,19140.29934243,.45223625,-.26852431]],jupiter:[[5.20248019,.0485359,1.29861416,34.33479152,14.27495244,100.29282654],[-2864e-8,18026e-8,-.00322699,3034.90371757,.18199196,.13024619]],saturn:[[9.54149883,.05550825,2.49424102,50.07571329,92.86136063,113.63998702],[-3065e-8,-32044e-8,.00451969,1222.11494724,.54179478,-.25015002]],uranus:[[19.18797948,.0468574,.77298127,314.20276625,172.43404441,73.96250215],[-20455e-8,-155e-7,-.00180155,428.49512595,.09266985,.05739699]],neptune:[[30.06952752,.00895439,1.7700552,304.22289287,46.68158724,131.78635853],[6447e-8,818e-8,224e-6,218.46515314,.01009938,-.00606302]]},Je={jupiter:[-12452e-8,.0606406,-.35635438,38.35125],saturn:[25899e-8,-.13434469,.87320147,38.35125],uranus:[58331e-8,-.97731848,.17689245,7.67025],neptune:[-41348e-8,.68346318,-.10162547,7.67025]},Ye=Object.freeze([`mercury`,`venus`,`earth`,`mars`,`jupiter`,`saturn`,`uranus`,`neptune`]);Object.freeze({mercury:.38709927,venus:.72333566,earth:1.00000261,mars:1.52371034,jupiter:5.202887,saturn:9.53667594,uranus:19.18916464,neptune:30.06992276}),Object.freeze({sun:.2,mercury:.025,venus:.045,earth:.05,mars:.035,jupiter:.12,saturn:.1,uranus:.07,neptune:.07});var Xe=Math.PI/180,Ze=Math.PI*2,Qe=e=>(e%Ze+Ze)%Ze;function $e(e){let t=e instanceof Date?e.getTime():new Date(e).getTime();if(!Number.isFinite(t))throw RangeError(`Invalid date`);return t/864e5+2440587.5}function et(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<0||t>=1)throw RangeError(`Kepler equation requires finite anomaly and 0 <= eccentricity < 1`);let n=Qe(e),r=t<.8?n:Math.PI;for(let e=0;e<32;e++){let e=(r-t*Math.sin(r)-n)/(1-t*Math.cos(r));if(r-=e,Math.abs(e)<1e-13)return r}throw RangeError(`Kepler solver did not converge`)}function tt(e,t){let n=t instanceof Date?t:new Date(t),r=n.getUTCFullYear();if(!Ye.includes(e))throw RangeError(`Unknown planet: ${e}`);if(!Number.isFinite(r)||r<-2999||r>3e3)throw RangeError(`JPL element range: 3000 BC to AD 3000`);let i=($e(n)-2451545)/36525,a=r<1800||r>2050,[o,s]=(a?qe:Ke)[e],[c,l,u,d,f,p]=o.map((e,t)=>e+s[t]*i),m=a&&Je[e],h=m?m[0]*i*i+m[1]*Math.cos(m[3]*i*Xe)+m[2]*Math.sin(m[3]*i*Xe):0;return{a:c,eccentricity:l,inclination:u*Xe,longitude:d*Xe,perihelion:f*Xe,node:p*Xe,meanAnomaly:Qe((d-f+h)*Xe),table:a?`2a`:`1`}}function nt(e,t,{earthEccentricityFactor:n=1,earthEccentricity:r,earthPhaseEccentricity:i}={}){let a=tt(e,t);if(!Number.isFinite(n)||n<1||n>8)throw RangeError(`Earth eccentricity factor must be in [1, 8]`);if(r!==void 0&&(!Number.isFinite(r)||r<0||r>=1))throw RangeError(`Earth eccentricity must be in [0, 1)`);let o=e===`earth`?r??a.eccentricity*n:a.eccentricity,s=e===`earth`?i??o:o,c=et(a.meanAnomaly,s),l=a.a*(Math.cos(c)-o),u=a.a*Math.sqrt(1-o*o)*Math.sin(c),d=a.perihelion-a.node,f=a.node,p=a.inclination,m=Math.cos(d),h=Math.sin(d),g=Math.cos(f),_=Math.sin(f),v=Math.cos(p),y=Math.sin(p),b=(m*g-h*_*v)*l+(-h*g-m*_*v)*u,x=(m*_+h*g*v)*l+(-h*_+m*g*v)*u,S=h*y*l+m*y*u;return{x:b,y:x,z:S,r:Math.hypot(b,x,S),longitude:Qe(Math.atan2(x,b)),eccentricity:o,meanAnomaly:a.meanAnomaly,eccentricAnomaly:c,table:a.table}}function rt(e,t,n=3){let r=tt(e,t),i=r.eccentricity,a=Math.min(.95,i*n),o=et(r.meanAnomaly,i),s=2*Math.atan2(Math.sqrt(1+i)*Math.sin(o/2),Math.sqrt(1-i)*Math.cos(o/2)),c=r.a*(1-a*a)/(1+a*Math.cos(s)),l=c*Math.cos(s),u=c*Math.sin(s),d=r.perihelion-r.node,f=r.node,p=r.inclination,m=Math.cos(d),h=Math.sin(d),g=Math.cos(f),_=Math.sin(f),v=Math.cos(p),y=Math.sin(p),b=(m*g-h*_*v)*l+(-h*g-m*_*v)*u,x=(m*_+h*g*v)*l+(-h*_+m*g*v)*u;return{x:b,y:x,z:h*y*l+m*y*u,r:c,longitude:Qe(Math.atan2(x,b)),trueAnomaly:Qe(s),eccentricity:a,a:r.a}}function it(e){return Qe(nt(`earth`,e).longitude+Math.PI)}function at(e){let t=($e(e)-2451545)/36525,n=218.3164477+481267.88123421*t,r=(297.8501921+445267.1114034*t)*Xe,i=(357.5291092+35999.0502909*t)*Xe,a=(134.9633964+477198.8675055*t)*Xe,o=(93.272095+483202.0175233*t)*Xe;return Qe((n+6.288774*Math.sin(a)+1.274027*Math.sin(2*r-a)+.658314*Math.sin(2*r)+.213618*Math.sin(2*a)-.185116*Math.sin(i)-.114332*Math.sin(2*o))*Xe)}function ot(e){return Qe(at(e)-it(e))}var st=864e5,ct=[`2026-01-03T17:15Z`,`2026-03-20T14:46Z`,`2026-06-21T08:24Z`,`2026-07-06T17:30Z`,`2026-09-23T00:05Z`,`2026-12-21T20:50Z`],B=[[`perihelion`,`Perihelion`,e=>dt(e,0,!1)],[`spring-equinox`,`March equinox`,e=>ut(e,2,20,0)],[`summer-solstice`,`June solstice`,e=>ut(e,5,21,Math.PI/2)],[`aphelion`,`Aphelion`,e=>dt(e,6,!0)],[`autumn-equinox`,`September equinox`,e=>ut(e,8,22,Math.PI)],[`winter-solstice`,`December solstice`,e=>ut(e,11,21,3*Math.PI/2)]],lt=e=>Math.atan2(Math.sin(e),Math.cos(e));function ut(e,t,n,r){let i=Date.UTC(e,t,n,12),a=i-10*st,o=i+10*st;for(let e=0;e<45;e++){let e=(a+o)/2,t=((e-Date.UTC(2e3,0,1,12))/(365.25*st)*.01397-.0057)*Math.PI/180;lt(it(new Date(e))+t-r)<0?a=e:o=e}return new Date((a+o)/2)}function dt(e,t,n){let r=Date.UTC(e,t,1),i=Date.UTC(e,t,10),a=e=>nt(`earth`,new Date(e)).r*(n?-1:1);for(let e=0;e<48;e++){let e=r+(i-r)/3,t=i-(i-r)/3;a(e)<a(t)?i=t:r=e}return new Date((r+i)/2)}function ft(e){return B.map(([t,n,r],i)=>({key:t,label:n,date:e===2026?new Date(ct[i]):r(e)}))}var V=6e4,pt=new Intl.DateTimeFormat(`en-GB`,{weekday:`short`,day:`numeric`}),mt=new Intl.DateTimeFormat(`en-GB`,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`}),ht=new Intl.DateTimeFormat(`en-GB`,{timeZoneName:`shortOffset`});function gt(e){let t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()));return t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7)),Math.ceil(((t-Date.UTC(t.getUTCFullYear(),0,1))/864e5+1)/7)}function _t(e,t){let n=new Date(t),r=n.getFullYear(),i=n.getMonth(),a=n.getDate();switch(e){case`Minute`:{let e=+n-n.getSeconds()*1e3-n.getMilliseconds();return[e,e+V]}case`Hour`:{let e=+n-n.getSeconds()*1e3-n.getMilliseconds(),t=e+V,r=e=>{let t=new Date(e);return t.getHours()===n.getHours()&&t.getTimezoneOffset()===n.getTimezoneOffset()};for(;r(e-V);)e-=V;for(;r(t);)t+=V;return[e,t]}case`Day`:return[+new Date(r,i,a),+new Date(r,i,a+1)];case`Month`:return[+new Date(r,i,1),+new Date(r,i+1,1)];default:return[+new Date(r,0,1),+new Date(r+1,0,1)]}}function vt(e,t,n){let[r,i]=_t(e,t);if(e===`Year`||e===`System`)return[r,i];if(Number.isFinite(n)&&e===`Month`){let e=new Date(t),r=n<.26?6:n<.39?5:2;return[+new Date(e.getFullYear(),e.getMonth()-r,1),+new Date(e.getFullYear(),e.getMonth()+Math.min(6,1+r),1)]}if(Number.isFinite(n)&&e===`Day`&&n<.61){let e=new Date(t);return[+new Date(e.getFullYear(),e.getMonth(),e.getDate()-4),+new Date(e.getFullYear(),e.getMonth(),e.getDate()+5)]}return[_t(e,r-1)[0],_t(e,i)[1]]}function yt(e,t,n){if(e===`System`||e===`Year`||e===`Month`){let e=e=>{let t=new Date(e);return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5};return Math.abs(e(n)-e(t))}if(e===`Day`){let e=_t(`Hour`,t)[0],r=_t(`Hour`,n)[0];return e===r?0:Math.max(1,Math.round(Math.abs(r-e)/36e5))}let r=e===`Hour`?V:1e3;return Math.abs(Math.floor(n/r)-Math.floor(t/r))}function bt(e,t,n){let r=[];if(e===`Year`||e===`Month`){let i=new Date(t),a=e===`Year`?(8-i.getDay())%7:0,o=e===`Year`?7:1,s=e===`Year`&&+i==+new Date(i.getFullYear(),0,1)&&n===+new Date(i.getFullYear()+1,0,1);s&&a&&gt(i)===1&&r.push({time:t,caption:`1`,weekend:!1});for(let t=i.getDate()+a;;t+=o){let a=new Date(i.getFullYear(),i.getMonth(),t);if(+a>=n||s&&a.getMonth()===11&&gt(a)===1)break;let o=r.at(-1);o&&o.time===+a||r.push({time:+a,caption:e===`Year`?String(gt(a)):pt.format(a),weekend:e===`Month`&&(a.getDay()===0||a.getDay()===6)})}return r}if(e===`System`)return r;let i=e===`Minute`?1e3:V;for(let a=t;a<n;a+=i){let n=new Date(a);if(e===`Day`&&n.getMinutes()&&a!==t&&n.getTimezoneOffset()===new Date(a-V).getTimezoneOffset())continue;let i=e===`Minute`?`:`+String(n.getSeconds()).padStart(2,`0`):mt.format(n);r.push({time:a,caption:i,major:e===`Day`||(e===`Minute`?n.getSeconds():n.getMinutes())%5==0})}if(e===`Day`){let e=new Map,t=e=>new Date(e.time).toDateString()+e.caption;for(let n of r){let r=t(n);e.set(r,(e.get(r)??0)+1)}for(let n of r)if(e.get(t(n))>1){let e=ht.formatToParts(n.time).find(e=>e.type===`timeZoneName`);e&&(n.caption+=` `+e.value)}}return r}var xt=.152,St=.8,Ct=.135,wt=.15,Tt=Object.freeze([{unit:`System`,start:0},{unit:`Year`,start:Ct},{unit:`Month`,start:xt},{unit:`Day`,start:.472},{unit:`Hour`,start:.75},{unit:`Minute`,start:.9}]);function Et(e){let t=Math.max(0,Math.min(1,Number(e)||0));return Tt.findLast(e=>t>=e.start).unit}function Dt(e,t){let n=new Date(t);if(!Number.isFinite(+n))return``;if(e===`System`)return`All planets`;if(e===`Year`)return String(n.getFullYear());if(e===`Month`)return n.toLocaleDateString(`en-GB`,{month:`short`,year:`numeric`});if(e===`Day`)return n.toLocaleDateString(`en-GB`,{weekday:`short`,day:`numeric`,month:`short`});let r=e=>`${String(e.getHours()).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}`;if(e===`Hour`){let[t,i]=_t(e,n);return`${r(new Date(t))}–${r(new Date(i))}`}return r(n)}var Ot=864e5,kt=Math.PI*2;function At(e){let t=new Date(e).getUTCFullYear(),n=Date.UTC(t,0,1),r=(Date.UTC(t+1,0,1)-n)/Ot,i=(e-n)/Ot,a=kt*(i-.5)/r,o=229.18*(75e-6+.001868*Math.cos(a)-.032077*Math.sin(a)-.014615*Math.cos(2*a)-.040849*Math.sin(2*a));return kt*(i%1-.5+o/1440)}function jt(e){let t=/^([+-])(\d{2})(\d{2})(\d{2})?([+-])(\d{3})(\d{2})(\d{2})?$/.exec(e);if(!t)return null;let n=(Number(t[2])+Number(t[3])/60+Number(t[4]||0)/3600)*(t[1]===`-`?-1:1),r=(Number(t[6])+Number(t[7])/60+Number(t[8]||0)/3600)*(t[5]===`-`?-1:1);return Math.abs(n)<=90&&Math.abs(r)<=180?{latitude:n,longitude:r}:null}function Mt(e,t){if(typeof e!=`string`||typeof t!=`string`)return null;let n=new Map;for(let t of e.split(/\r?\n/)){if(!t||t.startsWith(`#`))continue;let[,e,r]=t.split(`	`),i=jt(e);r&&i&&n.set(r,i)}if(n.has(t))return n.get(t);try{let e=new Intl.DateTimeFormat(`en`,{timeZone:t}).resolvedOptions().timeZone;return n.get(e)||null}catch{return null}}var Nt=`# tzdb timezone descriptions
#
# This file is in the public domain.
#
# From Paul Eggert (2025-05-15):
# This file contains a table where each row stands for a timezone where
# civil timestamps have agreed since 1970.  Columns are separated by
# a single tab.  Lines beginning with ‘#’ are comments.  All text uses
# UTF-8 encoding.  The columns of the table are as follows:
#
# 1.  The countries that overlap the timezone, as a comma-separated list
#     of ISO 3166 2-character country codes.
# 2.  Latitude and longitude of the timezone’s principal location
#     in ISO 6709 sign-degrees-minutes-seconds format,
#     either ±DDMM±DDDMM or ±DDMMSS±DDDMMSS,
#     first latitude (+ is north), then longitude (+ is east).
# 3.  Timezone name used in value of TZ environment variable.
#     Please see the theory.html file for how these names are chosen.
#     If multiple timezones overlap a country, each has a row in the
#     table, with each column 1 containing the country code.
# 4.  Comments; present if and only if countries have multiple timezones,
#     and useful only for those countries.  For example, the comments
#     for the row with countries CH,DE,LI and name Europe/Zurich
#     are useful only for DE, since CH and LI have no other timezones.
#
# If a timezone covers multiple countries, the most-populous city is used,
# and that country is listed first in column 1; any other countries
# are listed alphabetically by country code.  The table is sorted
# first by country code, then (if possible) by an order within the
# country that (1) makes some geographical sense, and (2) puts the
# most populous timezones first, where that does not contradict (1).
#
# This table is intended as an aid for users, to help them select timezones
# appropriate for their practical needs.  It is not intended to take or
# endorse any position on legal or territorial claims.
#
#country-
#codes	coordinates	TZ	comments
AD	+4230+00131	Europe/Andorra
AE,OM,RE,SC,TF	+2518+05518	Asia/Dubai	Crozet
AF	+3431+06912	Asia/Kabul
AL	+4120+01950	Europe/Tirane
AM	+4011+04430	Asia/Yerevan
AQ	-6617+11031	Antarctica/Casey	Casey
AQ	-6835+07758	Antarctica/Davis	Davis
AQ	-6736+06253	Antarctica/Mawson	Mawson
AQ	-6448-06406	Antarctica/Palmer	Palmer
AQ	-6734-06808	Antarctica/Rothera	Rothera
AQ	-720041+0023206	Antarctica/Troll	Troll
AQ	-7824+10654	Antarctica/Vostok	Vostok
AR	-3436-05827	America/Argentina/Buenos_Aires	Buenos Aires (BA, CF)
AR	-3124-06411	America/Argentina/Cordoba	most areas: CB, CC, CN, ER, FM, MN, SE, SF
AR	-2447-06525	America/Argentina/Salta	Salta (SA, LP, NQ, RN)
AR	-2411-06518	America/Argentina/Jujuy	Jujuy (JY)
AR	-2649-06513	America/Argentina/Tucuman	Tucumán (TM)
AR	-2828-06547	America/Argentina/Catamarca	Catamarca (CT), Chubut (CH)
AR	-2926-06651	America/Argentina/La_Rioja	La Rioja (LR)
AR	-3132-06831	America/Argentina/San_Juan	San Juan (SJ)
AR	-3253-06849	America/Argentina/Mendoza	Mendoza (MZ)
AR	-3319-06621	America/Argentina/San_Luis	San Luis (SL)
AR	-5138-06913	America/Argentina/Rio_Gallegos	Santa Cruz (SC)
AR	-5448-06818	America/Argentina/Ushuaia	Tierra del Fuego (TF)
AS,UM	-1416-17042	Pacific/Pago_Pago	Midway
AT	+4813+01620	Europe/Vienna
AU	-3133+15905	Australia/Lord_Howe	Lord Howe Island
AU	-5430+15857	Antarctica/Macquarie	Macquarie Island
AU	-4253+14719	Australia/Hobart	Tasmania
AU	-3749+14458	Australia/Melbourne	Victoria
AU	-3352+15113	Australia/Sydney	New South Wales (most areas)
AU	-3157+14127	Australia/Broken_Hill	New South Wales (Yancowinna)
AU	-2728+15302	Australia/Brisbane	Queensland (most areas)
AU	-2016+14900	Australia/Lindeman	Queensland (Whitsunday Islands)
AU	-3455+13835	Australia/Adelaide	South Australia
AU	-1228+13050	Australia/Darwin	Northern Territory
AU	-3157+11551	Australia/Perth	Western Australia (most areas)
AU	-3143+12852	Australia/Eucla	Western Australia (Eucla)
AZ	+4023+04951	Asia/Baku
BB	+1306-05937	America/Barbados
BD	+2343+09025	Asia/Dhaka
BE,LU,NL	+5050+00420	Europe/Brussels
BG	+4241+02319	Europe/Sofia
BM	+3217-06446	Atlantic/Bermuda
BO	-1630-06809	America/La_Paz
BR	-0351-03225	America/Noronha	Atlantic islands
BR	-0127-04829	America/Belem	Pará (east), Amapá
BR	-0343-03830	America/Fortaleza	Brazil (northeast: MA, PI, CE, RN, PB)
BR	-0803-03454	America/Recife	Pernambuco
BR	-0712-04812	America/Araguaina	Tocantins
BR	-0940-03543	America/Maceio	Alagoas, Sergipe
BR	-1259-03831	America/Bahia	Bahia
BR	-2332-04637	America/Sao_Paulo	Brazil (southeast: GO, DF, MG, ES, RJ, SP, PR, SC, RS)
BR	-2027-05437	America/Campo_Grande	Mato Grosso do Sul
BR	-1535-05605	America/Cuiaba	Mato Grosso
BR	-0226-05452	America/Santarem	Pará (west)
BR	-0846-06354	America/Porto_Velho	Rondônia
BR	+0249-06040	America/Boa_Vista	Roraima
BR	-0308-06001	America/Manaus	Amazonas (east)
BR	-0640-06952	America/Eirunepe	Amazonas (west)
BR	-0958-06748	America/Rio_Branco	Acre
BT	+2728+08939	Asia/Thimphu
BY	+5354+02734	Europe/Minsk
BZ	+1730-08812	America/Belize
CA	+4734-05243	America/St_Johns	Newfoundland, Labrador (SE)
CA	+4439-06336	America/Halifax	Atlantic - NS (most areas), PE
CA	+4612-05957	America/Glace_Bay	Atlantic - NS (Cape Breton)
CA	+4606-06447	America/Moncton	Atlantic - New Brunswick
CA	+5320-06025	America/Goose_Bay	Atlantic - Labrador (most areas)
CA,BS	+4339-07923	America/Toronto	Eastern - ON & QC (most areas)
CA	+6344-06828	America/Iqaluit	Eastern - NU (most areas)
CA	+4953-09709	America/Winnipeg	EST - Manitoba, ON (northwest)
CA	+744144-0944945	America/Resolute	Central - NU (Resolute)
CA	+624900-0920459	America/Rankin_Inlet	Central - NU (central)
CA	+5024-10439	America/Regina	CST - SK (most areas)
CA	+5017-10750	America/Swift_Current	CST - SK (midwest)
CA	+5333-11328	America/Edmonton	CST - AB, BC(E), NT(E), SK(W)
CA	+690650-1050310	America/Cambridge_Bay	Mountain - NU (west)
CA	+682059-1334300	America/Inuvik	CST - NT (west)
CA	+4916-12307	America/Vancouver	MST - BC (most areas)
CA	+5546-12014	America/Dawson_Creek	MST - BC (Dawson Cr, Ft St John)
CA	+5848-12242	America/Fort_Nelson	MST - BC (Ft Nelson)
CA	+6043-13503	America/Whitehorse	MST - Yukon (east)
CA	+6404-13925	America/Dawson	MST - Yukon (west)
CH,DE,LI	+4723+00832	Europe/Zurich	Büsingen
CI,BF,GH,GM,GN,IS,ML,MR,SH,SL,SN,TG	+0519-00402	Africa/Abidjan
CK	-2114-15946	Pacific/Rarotonga
CL	-3327-07040	America/Santiago	most of Chile
CL	-4534-07204	America/Coyhaique	Aysén Region
CL	-5309-07055	America/Punta_Arenas	Magallanes Region
CL	-2709-10926	Pacific/Easter	Easter Island
CN	+3114+12128	Asia/Shanghai	Beijing Time
CN	+4348+08735	Asia/Urumqi	Xinjiang Time
CO	+0436-07405	America/Bogota
CR	+0956-08405	America/Costa_Rica
CU	+2308-08222	America/Havana
CV	+1455-02331	Atlantic/Cape_Verde
CY	+3510+03322	Asia/Nicosia	most of Cyprus
CY	+3507+03357	Asia/Famagusta	Northern Cyprus
CZ,SK	+5005+01426	Europe/Prague
DE,DK,NO,SE,SJ	+5230+01322	Europe/Berlin	most of Germany
DO	+1828-06954	America/Santo_Domingo
DZ	+3647+00303	Africa/Algiers
EC	-0210-07950	America/Guayaquil	Ecuador (mainland)
EC	-0054-08936	Pacific/Galapagos	Galápagos Islands
EE	+5925+02445	Europe/Tallinn
EG	+3003+03115	Africa/Cairo
EH	+2709-01312	Africa/El_Aaiun
ES	+4024-00341	Europe/Madrid	Spain (mainland)
ES	+3553-00519	Africa/Ceuta	Ceuta, Melilla
ES	+2806-01524	Atlantic/Canary	Canary Islands
FI,AX	+6010+02458	Europe/Helsinki
FJ	-1808+17825	Pacific/Fiji
FK	-5142-05751	Atlantic/Stanley
FM	+0519+16259	Pacific/Kosrae	Kosrae
FO	+6201-00646	Atlantic/Faroe
FR,MC	+4852+00220	Europe/Paris
GB,GG,IM,JE	+513030-0000731	Europe/London
GE	+4143+04449	Asia/Tbilisi
GF	+0456-05220	America/Cayenne
GI	+3608-00521	Europe/Gibraltar
GL	+6411-05144	America/Nuuk	most of Greenland
GL	+7646-01840	America/Danmarkshavn	National Park (east coast)
GL	+7029-02158	America/Scoresbysund	Scoresbysund/Ittoqqortoormiit
GL	+7634-06847	America/Thule	Thule/Pituffik
GR	+3758+02343	Europe/Athens
GS	-5416-03632	Atlantic/South_Georgia
GT	+1438-09031	America/Guatemala
GU,MP	+1328+14445	Pacific/Guam
GW	+1151-01535	Africa/Bissau
GY	+0648-05810	America/Guyana
HK	+2217+11409	Asia/Hong_Kong
HN	+1406-08713	America/Tegucigalpa
HT	+1832-07220	America/Port-au-Prince
HU	+4730+01905	Europe/Budapest
ID	-0610+10648	Asia/Jakarta	Java, Sumatra
ID	-0002+10920	Asia/Pontianak	Borneo (west, central)
ID	-0507+11924	Asia/Makassar	Borneo (east, south), Sulawesi/Celebes, Bali, Nusa Tengarra, Timor (west)
ID	-0232+14042	Asia/Jayapura	New Guinea (West Papua / Irian Jaya), Malukus/Moluccas
IE	+5320-00615	Europe/Dublin
IL	+314650+0351326	Asia/Jerusalem
IN	+2232+08822	Asia/Kolkata
IO	-0720+07225	Indian/Chagos
IQ	+3321+04425	Asia/Baghdad
IR	+3540+05126	Asia/Tehran
IT,SM,VA	+4154+01229	Europe/Rome
JM	+175805-0764736	America/Jamaica
JO	+3157+03556	Asia/Amman
JP,AU	+353916+1394441	Asia/Tokyo	Eyre Bird Observatory
KE,DJ,ER,ET,KM,MG,SO,TZ,UG,YT	-0117+03649	Africa/Nairobi
KG	+4254+07436	Asia/Bishkek
KI,MH,TV,UM,WF	+0125+17300	Pacific/Tarawa	Gilberts, Marshalls, Wake
KI	-0247-17143	Pacific/Kanton	Phoenix Islands
KI	+0152-15720	Pacific/Kiritimati	Line Islands
KP	+3901+12545	Asia/Pyongyang
KR	+3733+12658	Asia/Seoul
KZ	+4315+07657	Asia/Almaty	most of Kazakhstan
KZ	+4448+06528	Asia/Qyzylorda	Qyzylorda/Kyzylorda/Kzyl-Orda
KZ	+5312+06337	Asia/Qostanay	Qostanay/Kostanay/Kustanay
KZ	+5017+05710	Asia/Aqtobe	Aqtöbe/Aktobe
KZ	+4431+05016	Asia/Aqtau	Mangghystaū/Mankistau
KZ	+4707+05156	Asia/Atyrau	Atyraū/Atirau/Gur’yev
KZ	+5113+05121	Asia/Oral	West Kazakhstan
LB	+3353+03530	Asia/Beirut
LK	+0656+07951	Asia/Colombo
LR	+0618-01047	Africa/Monrovia
LT	+5441+02519	Europe/Vilnius
LV	+5657+02406	Europe/Riga
LY	+3254+01311	Africa/Tripoli
MA	+3339-00735	Africa/Casablanca
MD	+4700+02850	Europe/Chisinau
MH	+0905+16720	Pacific/Kwajalein	Kwajalein
MM,CC	+1647+09610	Asia/Yangon
MN	+4755+10653	Asia/Ulaanbaatar	most of Mongolia
MN	+4801+09139	Asia/Hovd	Bayan-Ölgii, Hovd, Uvs
MO	+221150+1133230	Asia/Macau
MQ	+1436-06105	America/Martinique
MT	+3554+01431	Europe/Malta
MU	-2010+05730	Indian/Mauritius
MV,TF	+0410+07330	Indian/Maldives	Kerguelen, St Paul I, Amsterdam I
MX	+1924-09909	America/Mexico_City	Central Mexico
MX	+2105-08646	America/Cancun	Quintana Roo
MX	+2058-08937	America/Merida	Campeche, Yucatán
MX	+2540-10019	America/Monterrey	Durango; Coahuila, Nuevo León, Tamaulipas (most areas)
MX	+2550-09730	America/Matamoros	Coahuila, Nuevo León, Tamaulipas (US border)
MX	+2838-10605	America/Chihuahua	Chihuahua (most areas)
MX	+3144-10629	America/Ciudad_Juarez	Chihuahua (US border - west)
MX	+2934-10425	America/Ojinaga	Chihuahua (US border - east)
MX	+2313-10625	America/Mazatlan	Baja California Sur, Nayarit (most areas), Sinaloa
MX	+2048-10515	America/Bahia_Banderas	Bahía de Banderas
MX	+2904-11058	America/Hermosillo	Sonora
MX	+3232-11701	America/Tijuana	Baja California
MY,BN	+0133+11020	Asia/Kuching	Sabah, Sarawak
MZ,BI,BW,CD,MW,RW,ZM,ZW	-2558+03235	Africa/Maputo	Central Africa Time
NA	-2234+01706	Africa/Windhoek
NC	-2216+16627	Pacific/Noumea
NF	-2903+16758	Pacific/Norfolk
NG,AO,BJ,CD,CF,CG,CM,GA,GQ,NE	+0627+00324	Africa/Lagos	West Africa Time
NI	+1209-08617	America/Managua
NP	+2743+08519	Asia/Kathmandu
NR	-0031+16655	Pacific/Nauru
NU	-1901-16955	Pacific/Niue
NZ,AQ	-3652+17446	Pacific/Auckland	New Zealand time
NZ	-4357-17633	Pacific/Chatham	Chatham Islands
PA,CA,KY	+0858-07932	America/Panama	EST - ON (Atikokan), NU (Coral H)
PE	-1203-07703	America/Lima
PF	-1732-14934	Pacific/Tahiti	Society Islands
PF	-0900-13930	Pacific/Marquesas	Marquesas Islands
PF	-2308-13457	Pacific/Gambier	Gambier Islands
PG,AQ,FM	-0930+14710	Pacific/Port_Moresby	Papua New Guinea (most areas), Chuuk, Yap, Dumont d’Urville
PG	-0613+15534	Pacific/Bougainville	Bougainville
PH	+143512+1205804	Asia/Manila
PK	+2452+06703	Asia/Karachi
PL	+5215+02100	Europe/Warsaw
PM	+4703-05620	America/Miquelon
PN	-2504-13005	Pacific/Pitcairn
PR,AG,CA,AI,AW,BL,BQ,CW,DM,GD,GP,KN,LC,MF,MS,SX,TT,VC,VG,VI	+182806-0660622	America/Puerto_Rico	AST - QC (Lower North Shore)
PS	+3130+03428	Asia/Gaza	Gaza Strip
PS	+313200+0350542	Asia/Hebron	West Bank
PT	+3843-00908	Europe/Lisbon	Portugal (mainland)
PT	+3238-01654	Atlantic/Madeira	Madeira Islands
PT	+3744-02540	Atlantic/Azores	Azores
PW	+0720+13429	Pacific/Palau
PY	-2516-05740	America/Asuncion
QA,BH	+2517+05132	Asia/Qatar
RO	+4426+02606	Europe/Bucharest
RS,BA,HR,ME,MK,SI	+4450+02030	Europe/Belgrade
RU	+5443+02030	Europe/Kaliningrad	MSK-01 - Kaliningrad
RU	+554521+0373704	Europe/Moscow	MSK+00 - Moscow area
# Mention RU and UA alphabetically.  See “territorial claims” above.
RU,UA	+4457+03406	Europe/Simferopol	Crimea
RU	+5836+04939	Europe/Kirov	MSK+00 - Kirov
RU	+4844+04425	Europe/Volgograd	MSK+00 - Volgograd
RU	+4621+04803	Europe/Astrakhan	MSK+01 - Astrakhan
RU	+5134+04602	Europe/Saratov	MSK+01 - Saratov
RU	+5420+04824	Europe/Ulyanovsk	MSK+01 - Ulyanovsk
RU	+5312+05009	Europe/Samara	MSK+01 - Samara, Udmurtia
RU	+5651+06036	Asia/Yekaterinburg	MSK+02 - Urals
RU	+5500+07324	Asia/Omsk	MSK+03 - Omsk
RU	+5502+08255	Asia/Novosibirsk	MSK+04 - Novosibirsk
RU	+5322+08345	Asia/Barnaul	MSK+04 - Altai
RU	+5630+08458	Asia/Tomsk	MSK+04 - Tomsk
RU	+5345+08707	Asia/Novokuznetsk	MSK+04 - Kemerovo
RU	+5601+09250	Asia/Krasnoyarsk	MSK+04 - Krasnoyarsk area
RU	+5216+10420	Asia/Irkutsk	MSK+05 - Irkutsk, Buryatia
RU	+5203+11328	Asia/Chita	MSK+06 - Zabaykalsky
RU	+6200+12940	Asia/Yakutsk	MSK+06 - Lena River
RU	+623923+1353314	Asia/Khandyga	MSK+06 - Tomponsky, Ust-Maysky
RU	+4310+13156	Asia/Vladivostok	MSK+07 - Amur River
RU	+643337+1431336	Asia/Ust-Nera	MSK+07 - Oymyakonsky
RU	+5934+15048	Asia/Magadan	MSK+08 - Magadan
RU	+4658+14242	Asia/Sakhalin	MSK+08 - Sakhalin Island
RU	+6728+15343	Asia/Srednekolymsk	MSK+08 - Sakha (E), N Kuril Is
RU	+5301+15839	Asia/Kamchatka	MSK+09 - Kamchatka
RU	+6445+17729	Asia/Anadyr	MSK+09 - Bering Sea
SA,AQ,KW,YE	+2438+04643	Asia/Riyadh	Syowa
SB,FM	-0932+16012	Pacific/Guadalcanal	Pohnpei
SD	+1536+03232	Africa/Khartoum
SG,AQ,MY	+0117+10351	Asia/Singapore	peninsular Malaysia, Concordia
SR	+0550-05510	America/Paramaribo
SS	+0451+03137	Africa/Juba
ST	+0020+00644	Africa/Sao_Tome
SV	+1342-08912	America/El_Salvador
SY	+3330+03618	Asia/Damascus
TC	+2128-07108	America/Grand_Turk
TD	+1207+01503	Africa/Ndjamena
TH,CX,KH,LA,VN	+1345+10031	Asia/Bangkok	north Vietnam
TJ	+3835+06848	Asia/Dushanbe
TK	-0922-17114	Pacific/Fakaofo
TL	-0833+12535	Asia/Dili
TM	+3757+05823	Asia/Ashgabat
TN	+3648+01011	Africa/Tunis
TO	-210800-1751200	Pacific/Tongatapu
TR	+4101+02858	Europe/Istanbul
TW	+2503+12130	Asia/Taipei
UA	+5026+03031	Europe/Kyiv	most of Ukraine
US	+404251-0740023	America/New_York	Eastern (most areas)
US	+421953-0830245	America/Detroit	Eastern - MI (most areas)
US	+381515-0854534	America/Kentucky/Louisville	Eastern - KY (Louisville area)
US	+364947-0845057	America/Kentucky/Monticello	Eastern - KY (Wayne)
US	+394606-0860929	America/Indiana/Indianapolis	Eastern - IN (most areas)
US	+384038-0873143	America/Indiana/Vincennes	Eastern - IN (Da, Du, K, Mn)
US	+410305-0863611	America/Indiana/Winamac	Eastern - IN (Pulaski)
US	+382232-0862041	America/Indiana/Marengo	Eastern - IN (Crawford)
US	+382931-0871643	America/Indiana/Petersburg	Eastern - IN (Pike)
US	+384452-0850402	America/Indiana/Vevay	Eastern - IN (Switzerland)
US	+415100-0873900	America/Chicago	Central (most areas)
US	+375711-0864541	America/Indiana/Tell_City	Central - IN (Perry)
US	+411745-0863730	America/Indiana/Knox	Central - IN (Starke)
US	+450628-0873651	America/Menominee	Central - MI (Wisconsin border)
US	+470659-1011757	America/North_Dakota/Center	Central - ND (Oliver)
US	+465042-1012439	America/North_Dakota/New_Salem	Central - ND (Morton rural)
US	+471551-1014640	America/North_Dakota/Beulah	Central - ND (Mercer)
US	+394421-1045903	America/Denver	Mountain (most areas)
US	+433649-1161209	America/Boise	Mountain - ID (south), OR (east)
US,CA	+332654-1120424	America/Phoenix	MST - AZ (most areas), Creston BC
US	+340308-1181434	America/Los_Angeles	Pacific
US	+611305-1495401	America/Anchorage	Alaska (most areas)
US	+581807-1342511	America/Juneau	Alaska - Juneau area
US	+571035-1351807	America/Sitka	Alaska - Sitka area
US	+550737-1313435	America/Metlakatla	Alaska - Annette Island
US	+593249-1394338	America/Yakutat	Alaska - Yakutat
US	+643004-1652423	America/Nome	Alaska (west)
US	+515248-1763929	America/Adak	Alaska - western Aleutians
US	+211825-1575130	Pacific/Honolulu	Hawaii
UY	-345433-0561245	America/Montevideo
UZ	+3940+06648	Asia/Samarkand	Uzbekistan (west)
UZ	+4120+06918	Asia/Tashkent	Uzbekistan (east)
VE	+1030-06656	America/Caracas
VN	+1045+10640	Asia/Ho_Chi_Minh	south Vietnam
VU	-1740+16825	Pacific/Efate
WS	-1350-17144	Pacific/Apia
ZA,LS,SZ	-2615+02800	Africa/Johannesburg
#
# The next section contains experimental tab-separated comments for
# use by user agents like tzselect that identify continents and oceans.
#
# For example, the comment ‘#@AQ<tab>Antarctica/’ means the country code
# AQ is in the continent Antarctica regardless of the Zone name,
# so Pacific/Auckland should be listed under Antarctica as well as
# under the Pacific because its line’s country codes include AQ.
#
# If more than one country code is affected each is listed separated
# by commas, e.g., ‘#@IS,SH<tab>Atlantic/’.  If a country code is in
# more than one continent or ocean, each is listed separated by
# commas, e.g., the second column of ‘#@CY,TR<tab>Asia/,Europe/’.
#
# These experimental comments are present only for country codes where
# the continent or ocean is not already obvious from the Zone name.
# For example, there is no such comment for RU since it already
# corresponds to Zone names starting with both ‘Europe/’ and ‘Asia/’.
#
#@AQ	Antarctica/
#@IS,SH	Atlantic/
#@CY,TR	Asia/,Europe/
#@SJ	Arctic/
#@CC,CX,KM,MG,YT	Indian/
`;function Pt({host:_,canvas:b,labelLayer:k,initialDate:A,onDateChange:ne,onFrame:j,onAngleStart:re,onAngleChange:ie,onAngleEnd:P,onZoom:ae,onSelectEvent:le,onSelectSpecialDay:me,onContextLost:ye,onSelectDay:Ce,onNavigateDay:Ee,onHoverDay:De,onLeaveDay:Ae,onHoverEvent:je,onCreateRange:Me,onPickGroup:Ne,options:L,quiet:Pe=!1,framing:Fe=null}){let Ie=!1,Le=null,Re=null,ze=new Set,Be=new Set,R=!1;try{R=localStorage.getItem(`circal.test`)===`1`}catch{}let Ve=R?window.__solarResourceStats||={created:0,disposed:0,active:0,memoryAfterDisposal:[]}:null;Ve&&(Ve.created++,Ve.active++);let He=matchMedia(`(prefers-reduced-motion: reduce)`),z=864e5,Ue={en:{sun:`Sun`,mercury:`Mercury`,venus:`Venus`,earth:`Earth`,mars:`Mars`,jupiter:`Jupiter`,saturn:`Saturn`,uranus:`Uranus`,neptune:`Neptune`},fi:{sun:`Aurinko`,mercury:`Merkurius`,venus:`Venus`,earth:`Maa`,mars:`Mars`,jupiter:`Jupiter`,saturn:`Saturnus`,uranus:`Uranus`,neptune:`Neptunus`}},We=()=>String(document.documentElement.lang||navigator.language||`en`).slice(0,2).toLowerCase(),Ke=e=>(Ue[We()]||Ue.en)[e],qe={en:{perihelion:[`Closest`,`to Sun`],aphelion:[`Farthest`,`from Sun`]},fi:{perihelion:[`Lähimpänä`,`Aurinkoa`],aphelion:[`Kauimpana`,`Auringosta`]}},Je=e=>(qe[We()]||qe.en)[e],Xe={mercury:2440,venus:6052,earth:6371,mars:3390,jupiter:69911,saturn:58232,uranus:25362,neptune:24622},Ze=Object.fromEntries(Object.entries(Xe).map(([e,t])=>[e,Math.sqrt(t/Xe.jupiter)])),Qe=1.12,$e={sun:.06,...Object.fromEntries(Object.entries(Ze).map(([e,t])=>[e,.03*t]))},et={mercury:87.969,venus:224.701,earth:365.256,mars:686.98,jupiter:4332.59,saturn:10759.22,uranus:30688.5,neptune:60182},tt={mercury:`2k_mercury.jpg`,venus:`2k_venus_atmosphere.jpg`,earth:`2k_earth_daymap.jpg`,mars:`2k_mars.jpg`,jupiter:`2k_jupiter.jpg`,saturn:`2k_saturn.jpg`,uranus:`2k_uranus.jpg`,neptune:`2k_neptune.jpg`},it={mercury:11839386,venus:14925705,earth:5405596,mars:12086096,jupiter:13150093,saturn:14206108,uranus:9095118,neptune:5339579},at={mercury:1.3,venus:1.1,mars:1.35,jupiter:1.15,saturn:1.15,uranus:1.35,neptune:2.1},st=.4,ct={mercury:[13616826,0],venus:[16770736,.95],earth:[6070015,1],mars:[15769712,.4],jupiter:[15981752,.55],saturn:[16114350,.55],uranus:[10481910,.8],neptune:[6262015,.9]},B={date:+A,zoom:wt,eccentricity:.5,yaw:0,pitch:50*Math.PI/180,live:xe(new Date(A),new Date),inspect:!1,showPlanets:!0,earthScreen:null,direction:`clockwise`,calendarPlanet:`earth`,frameRequested:!1,lastPaint:0},lt=null,ut=null,dt=null,V=null,pt=B.zoom,mt=null,ht=23.4393*Math.PI/180,gt=L,Tt=null,Ot={mercury:1407.6,venus:-5832.5,mars:24.623,jupiter:9.925,saturn:10.656,uranus:-17.24,neptune:16.11},kt={mercury:.03,venus:2.64,mars:25.19,jupiter:3.13,saturn:26.73,uranus:82.23,neptune:28.32},jt=new Intl.DateTimeFormat(`en-GB`,{month:`short`}),Pt=new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,timeZone:`UTC`}),Ft=new Intl.DateTimeFormat(`en-GB`,{weekday:`short`,day:`numeric`,month:`short`}),It=new Intl.DateTimeFormat(`en-GB`,{hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`}),Lt=null,Rt=!1,zt=0;function Bt(e=0,t=0){let n=devicePixelRatio||1,r=Rt||n>=2?n:n*2;return Math.min(r,e&&t?7680/Math.max(e,t):r)}let H={frames:[],costs:[],phases:{geom:0,globe:0,labels:0,markers:0},phaseLog:[],calls:0,triangles:0,drawn:0},Vt=new T,Ht=e=>e>=1?46:Math.min(58,2*Math.atan(Math.tan(46*Math.PI/360)/Math.max(.05,e))*180/Math.PI),U=new O(46,1,1e-8,2500),Ut=()=>Math.tan(40*Math.PI/360)/Math.tan(U.fov*Math.PI/360),Wt=new fe({canvas:b,antialias:!0,alpha:!1,powerPreference:`high-performance`,logarithmicDepthBuffer:!0});Wt.setPixelRatio(Bt()),Wt.setClearColor(0),Wt.outputColorSpace=w,Wt.toneMapping=4,Wt.toneMappingExposure=1.25;let Gt=new de;Vt.add(Gt);let Kt=new F(13031423,.16);Vt.add(Kt);let qt=new y(16769973,2.6,0,0);Gt.add(qt);let Jt=e=>new x(e.x,e.z,-e.y),Yt=Jt(nt(`earth`,new Date(`2026-01-03T12:00:00Z`))),Xt=Math.PI-Math.atan2(Yt.x,Yt.z),Zt=new x(0,1,0),Qt=e=>{let t=Jt(e).applyAxisAngle(Zt,Xt);return B.direction===`clockwise`&&(t.x=-t.x),t},W=(e,t=B.date)=>Qt(rt(e,new Date(t),3)),$t=null,G=()=>B.calendarPlanet||`earth`;function en(){let e=G();if($t?.name===e)return $t.point;let t=Date.UTC(2026,0,1),n=null,r=null,i=Math.ceil(et[e]||366)+2;for(let a=0;a<i;a++){let i=W(e,t+a*864e5);(!n||i.length()<n.length())&&(n=i),(!r||i.length()>r.length())&&(r=i)}let a=n.clone().add(r).multiplyScalar(.5);return $t={name:e,point:a},a}function tn(e){return e.clone().normalize()}function K(e,t){return e.clone().addScaledVector(tn(e),t)}function nn(e,t=W(G(),e)){return tn(t)}let rn=new Intl.DateTimeFormat(`en-GB`,{weekday:`short`,day:`2-digit`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1}),an=(e,t,n)=>e+(t-e)*Math.max(0,Math.min(1,n)),on=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),q=Math.PI/180;function sn(e,t,n){let r=Math.max(1,.85/U.aspect)*Ut();if(e<0)return n*(1-e*1.8);let i=[[0,n],[xt,t*.98],[.25,.55*r],[.39,.2525*r],[gn,.072*r],[.75,8e-4*r],[.9,32e-6*r],[1,18e-7*r]];return Math.exp(cn(i.map(([e,t])=>[e,Math.log(t)]),Math.min(1,e)))}function cn(e,t){let n=e.length,r=[],i=[];for(let t=0;t<n-1;t++)r.push(e[t+1][0]-e[t][0]),i.push((e[t+1][1]-e[t][1])/r[t]);let a=e=>{if(e===0||e===n-1){let[t,a]=e===0?[0,1]:[n-2,n-3],o=((2*r[t]+r[a])*i[t]-r[t]*i[a])/(r[t]+r[a]);return Math.sign(o)===Math.sign(i[t])?Math.sign(i[t])!==Math.sign(i[a])&&Math.abs(o)>3*Math.abs(i[t])&&(o=3*i[t]):o=0,o}if(i[e-1]*i[e]<=0)return 0;let t=2*r[e]+r[e-1],a=r[e]+2*r[e-1];return(t+a)/(t/i[e-1]+a/i[e])},o=0;for(;o<n-2&&t>e[o+1][0];)o++;let s=(t-e[o][0])/r[o],c=s*s,l=c*s;return(2*l-3*c+1)*e[o][1]+(l-2*c+s)*r[o]*a(o)+(-2*l+3*c)*e[o+1][1]+(l-c)*r[o]*a(o+1)}let ln=e=>an(3,10,on((e-.15)/.2)),un=new Map;function dn(e){let t=e+`:`+B.direction;if(!un.has(t)){let n=1/0,r=Date.UTC(2026,0,1),i=(et[e]||366)*z;for(let t=0;t<720;t++)n=Math.min(n,W(e,r+i*t/720).length());un.set(t,n*.999)}return un.get(t)}let fn=e=>dn(e),pn=()=>dn(G()),mn=e=>on((e-.09)/.045),hn=e=>on((e-gn)/.08),gn=.472,_n=8*q,vn=32*q,yn=e=>on((e-.6)/.4);function bn(e,t,n){let r=Math.PI*2,i=[0,2*vn,Math.PI,Math.PI+2*vn,r],a=((e-(t-vn))%r+r)%r,o=0;for(;o<3&&a>=i[o+1];)o++;let s=i[o],c=i[o+1]-s,l=(a-s)/c;return s+c*(l-n*Math.sin(2*Math.PI*l)/(2*Math.PI))-a}function xn(e,t){let n=Math.max(55,Math.min(72,t*.15)),r=Math.max(12,Math.min(200,t*.32,(t-16-52-n-30)/2));return an(5.8,Math.min(r,t*an(.028,.32,on((e-.15)/.8))),on(e/.052))}let Sn=50*q;function Cn(e){let t=Math.sin(Sn);return(t*ln(e)+.5)/(1-t)}let wn=null;function Tn(e,t,n,r,i){let a=[t,n].join(`:`);if(wn?.key!==a){let e=[];for(let t=0;t<=En;t++){let n=-.15+t*1.15/En;e.push(Math.max(1,Math.min(xn(n,i),Cn(n))))}for(let t=e.length-2;t>=0;t--)e[t]=Math.min(e[t],e[t+1]);wn={key:a,values:e}}let o=Math.max(0,Math.min(En,(e+.15)/1.15*En)),s=Math.min(En-1,Math.floor(o));return an(wn.values[s],wn.values[s+1],o-s)}let En=460,Dn=new S(1,64,40),On=new S(1,128,72),J=new Map,kn=new be;function An(e,t,n=!0){let r=new URL(`./textures/${e}`,document.baseURI).href;kn.load(r,e=>{if(Ie){e.dispose();return}Be.add(e),n&&(e.colorSpace=w),e.anisotropy=Math.min(4,Wt.capabilities.getMaxAnisotropy()),t(e),Ia()},void 0,()=>{console.error(`Could not load texture ${e}`)})}function jn(e){let t=()=>{ze.delete(n),Ie||e()},n=`requestIdleCallback`in window?requestIdleCallback(t,{timeout:1200}):setTimeout(t,80);ze.add(n)}let Mn=new E({uniforms:{time:{value:0}},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vObj; varying vec3 vNormal;
    void main(){vObj=position;vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <logdepthbuf_pars_fragment>
uniform float time;varying vec3 vObj;varying vec3 vNormal;
    float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
      return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
        mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
    float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
    void main(){
#include <logdepthbuf_fragment>

      vec3 p=normalize(vObj)*4.8;float t=time*.035;
      float g=fbm(p+vec3(t,-t*.6,t*.4)),h=fbm(p*2.2-vec3(t*1.3,t,-t));
      float heat=clamp(.55*g+.45*h,0.,1.);
      vec3 hot=vec3(1.,.86,.34),mid=vec3(1.,.35,.025),cool=vec3(.42,.055,.008);
      vec3 col=mix(cool,mid,smoothstep(.20,.58,heat));col=mix(col,hot,smoothstep(.62,.86,heat));
      float mu=abs(vNormal.z);float limb=.58+.42*pow(mu,.45);
      gl_FragColor=vec4(col*limb*1.45,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Nn=new D(Dn,Mn);Nn.scale.setScalar($e.sun),Gt.add(Nn);let Pn=document.createElement(`canvas`);Pn.width=128,Pn.height=128;let Fn=Pn.getContext(`2d`),In=Fn.createRadialGradient(64,64,0,64,64,64);In.addColorStop(0,`rgba(255,221,155,.95)`),In.addColorStop(.28,`rgba(255,139,55,.4)`),In.addColorStop(.68,`rgba(255,100,20,.1)`),In.addColorStop(1,`rgba(255,100,20,0)`),Fn.fillStyle=In,Fn.fillRect(0,0,128,128);let Ln=new C(new te({map:new pe(Pn),color:16758379,blending:2,transparent:!0,depthWrite:!1,opacity:.8}));Ln.scale.set(.18,.18,1),Ln.material.opacity=.66,Gt.add(Ln);let Rn=document.createElement(`canvas`);Rn.width=256,Rn.height=256;{let e=Rn.getContext(`2d`),t=e.createRadialGradient(128,128,0,128,128,128);t.addColorStop(0,`rgba(255,214,150,.62)`),t.addColorStop(.07,`rgba(255,190,110,.4)`),t.addColorStop(.18,`rgba(255,150,70,.17)`),t.addColorStop(.42,`rgba(255,120,45,.055)`),t.addColorStop(.72,`rgba(255,105,35,.014)`),t.addColorStop(1,`rgba(255,100,30,0)`),e.fillStyle=t,e.fillRect(0,0,256,256),e.globalCompositeOperation=`lighter`,e.translate(128,128);let n=7566702,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/2**32;for(let t=0;t<34;t++){let t=r()*Math.PI*2,n=58+r()*64,i=.07+r()*.1,a=e.createRadialGradient(0,0,6,0,0,n);a.addColorStop(0,`rgba(255,200,130,.045)`),a.addColorStop(1,`rgba(255,150,70,0)`),e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.arc(0,0,n,t-i,t+i),e.closePath(),e.fill()}}let zn=new C(new te({map:new pe(Rn),color:16761994,blending:2,transparent:!0,depthWrite:!1,opacity:.9}));zn.renderOrder=-1,Gt.add(zn);let Bn=new D(new S(800,48,24),new v({color:5066325,side:1,depthWrite:!1,toneMapped:!1}));Vt.add(Bn),Bn.visible=!1;let Vn=!1,Hn=[],Un=5047,Wn=()=>(Un=Math.imul(Un,1664525)+1013904223>>>0)/2**32;for(let e=0;e<2500;e++){let e=Wn()*2-1,t=Wn()*Math.PI*2,n=Math.sqrt(1-e*e);Hn.push(new x(n*Math.cos(t),e,n*Math.sin(t)).multiplyScalar(790))}let Gn=new ee(new ue().setFromPoints(Hn),new se({color:12174808,size:1.15,sizeAttenuation:!1,transparent:!0,opacity:.57,depthWrite:!1,toneMapped:!1}));Gn.visible=!1,Vt.add(Gn);function Kn(e){B.showStars=!!e,e&&!Vn&&(Vn=!0,An(`2k_stars_milky_way.jpg`,e=>{Bn.material.map=e,Bn.material.needsUpdate=!0;try{Wt.initTexture(e)}catch{}})),Ia()}let qn={day:{value:null},night:{value:null},spec:{value:null},hasDay:{value:0},hasNight:{value:0},hasSpec:{value:0},sunDirection:{value:new x},opacity:{value:1}},Jn=new E({uniforms:qn,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
    void main(){vUv=uv;vNormal=normalMatrix*position;vec4 v=modelViewMatrix*vec4(position,1.);vWorld=v.xyz;gl_Position=projectionMatrix*v;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <logdepthbuf_pars_fragment>
uniform sampler2D day;uniform sampler2D night;uniform sampler2D spec;
    uniform float hasDay;uniform float hasNight;uniform float hasSpec;uniform vec3 sunDirection;uniform float opacity;
    varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
    void main(){
#include <logdepthbuf_fragment>
vec3 n=normalize(vNormal);vec3 l=normalize(mat3(viewMatrix)*sunDirection);float light=dot(n,l);
      vec3 dayColor=mix(vec3(.08,.25,.35),texture2D(day,vUv).rgb,hasDay);
      vec3 city=texture2D(night,vUv).rgb*hasNight;float daylight=smoothstep(-.005,.105,light);
      float ocean=mix(.35,texture2D(spec,vUv).r,hasSpec);
      vec3 viewDir=normalize(-vWorld);vec3 halfDir=normalize(l+viewDir);
      // Correction 172: a small, soft, low sun glint on water only (the old
      // exponent 42 x .8 read as a white glare blob in close views).
      float water=smoothstep(.55,.9,ocean*hasSpec);
      float shine=pow(max(dot(n,halfDir),0.),260.)*water*smoothstep(0.,.25,light);
      // 178 3.1: the day side reads as SUNLIT from every viewpoint — a
      // brighter direct term, and a blue atmospheric limb that glows where the
      // Sun reaches it (a thin lit crescent is visible even when the camera
      // sees mostly the night side, which used to look like an unlit ball).
      // The night side keeps a faint earthshine so the globe never reads as
      // a black hole, but stays distinctly darker than daylight.
      vec3 lit=dayColor*(.22+2.15*max(light,0.))+vec3(.72,.84,1.)*shine*.12;
      vec3 dark=dayColor*.05+pow(city,vec3(1.05))*1.65;
      float rim=pow(1.-max(dot(n,viewDir),0.),2.2);
      vec3 sky=vec3(.36,.62,1.)*rim*smoothstep(-.18,.45,light)*.95;
      gl_FragColor=vec4(mix(dark,lit,daylight)+sky,opacity);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});for(let[e,t,n]of[[`2k_earth_daymap.jpg`,`day`,!0],[`2k_earth_nightmap.jpg`,`night`,!0],[`2k_earth_specular_map.jpg`,`spec`,!1]])jn(()=>An(e,e=>{qn[t].value=e,qn[`has${t[0].toUpperCase()+t.slice(1)}`].value=1},n));let Yn=new E({transparent:!0,depthWrite:!1,uniforms:{map:{value:null},sunlight:qn.sunDirection,opacity:qn.opacity},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 n;varying vec2 v;void main(){v=uv;n=normalize(mat3(modelMatrix)*normal);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <logdepthbuf_pars_fragment>
varying vec3 n;varying vec2 v;uniform sampler2D map;uniform vec3 sunlight;uniform float opacity;
    void main(){
#include <logdepthbuf_fragment>
float c=texture2D(map,v).g;float light=dot(normalize(n),sunlight);
      gl_FragColor=vec4(vec3(.11+.85*max(light,0.)),c*.62*smoothstep(-.2,.4,light)*opacity);
      #include <colorspace_fragment>
    }`});jn(()=>An(`2k_earth_clouds.jpg`,e=>{Yn.uniforms.map.value=e,J.get(`earth`).group.children[1].visible=!Lt}));let Xn=`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;
    void main(){vUv=uv;vNormal=normalMatrix*normal;vec4 v=modelViewMatrix*vec4(position,1.);vView=v.xyz;gl_Position=projectionMatrix*v;
#include <logdepthbuf_vertex>
}`;function Zn(e){let[t,n]=ct[e];return new E({transparent:!0,uniforms:{map:{value:null},hasMap:{value:0},color:{value:new I(it[e])},gain:{value:at[e]??1},sunDirection:{value:new x(1,0,0)},night:{value:st},opacity:{value:1},atmosphere:{value:new I(t)},haze:{value:n}},vertexShader:Xn,fragmentShader:`#include <logdepthbuf_pars_fragment>
uniform sampler2D map;uniform float hasMap;uniform vec3 color;uniform float gain;uniform vec3 sunDirection;
    uniform float night;uniform float opacity;uniform vec3 atmosphere;uniform float haze;
    varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;
    void main(){
#include <logdepthbuf_fragment>
vec3 n=normalize(vNormal);vec3 l=normalize(mat3(viewMatrix)*sunDirection);float light=dot(n,l);
      vec3 base=mix(color,texture2D(map,vUv).rgb*gain,hasMap);
      vec3 viewDir=normalize(-vView);float facing=max(dot(n,viewDir),0.);
      // a thicker atmosphere softens the terminator (Venus) — bare rock keeps it crisp (Mercury)
      float soft=.05+.2*haze;float day=smoothstep(-soft*.5,soft,light);
      vec3 lit=base*(.14+1.38*pow(max(light,0.),.8));
      vec3 dark=base*night;
      float rim=pow(1.-facing,2.4);
      vec3 sky=atmosphere*rim*smoothstep(-.2,.45,light)*haze*.85;
      // the night floor also carries a whisper of limb light so a far marker never reads as a hole
      gl_FragColor=vec4(mix(dark,lit,day)+sky+atmosphere*rim*night*.12,opacity);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}let Qn=1.085;function $n(e,t){let[n,r]=ct[e];return new E({transparent:!0,depthWrite:!1,side:1,blending:2,uniforms:{sunDirection:t,atmosphere:{value:new I(n)},haze:{value:r},opacity:{value:1},edge:{value:Math.sqrt(1-1/(Qn*Qn))}},vertexShader:Xn,fragmentShader:`#include <logdepthbuf_pars_fragment>
uniform vec3 sunDirection;uniform vec3 atmosphere;uniform float haze;uniform float opacity;uniform float edge;
    varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;
    void main(){
#include <logdepthbuf_fragment>
vec3 n=normalize(vNormal);vec3 l=normalize(mat3(viewMatrix)*sunDirection);
      float f=clamp(dot(-n,normalize(-vView))/edge,0.,1.);
      float glow=f*f*f*smoothstep(-.25,.4,dot(n,l))*haze*opacity*.6;
      gl_FragColor=vec4(atmosphere*glow,glow);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}for(let e of Ye){let t=new de,n=e===`earth`?Jn:Zn(e),r=new D(e===`earth`?On:Dn,n);if(t.add(r),Gt.add(t),e===`earth`){n.transparent=!0,r.renderOrder=5;let e=new D(Dn,Yn);e.renderOrder=6,e.scale.setScalar(1.003),e.visible=!1,t.add(e)}else jn(()=>An(tt[e],e=>{n.uniforms.map.value=e,n.uniforms.hasMap.value=1}));let i=null;if(ct[e][1]>0&&(i=new D(Dn,$n(e,e===`earth`?qn.sunDirection:n.uniforms.sunDirection)),i.scale.setScalar(Qn),i.renderOrder=7,t.add(i)),e===`saturn`){let e=new oe(1.2,2.2,72,1),n=e.attributes.uv,r=e.attributes.position;for(let e=0;e<n.count;e++)n.setXY(e,Math.hypot(r.getX(e),r.getY(e))-1.2,.5);let i=new _e({color:14337438,side:2,transparent:!0,depthWrite:!1,roughness:1}),a=new D(e,i);a.rotation.x=-Math.PI/2,t.add(a),jn(()=>An(`2k_saturn_ring_alpha.png`,e=>{i.map=e,i.needsUpdate=!0}))}J.set(e,{group:t,globe:r,halo:i})}let er=.2727;function tr(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`),n=1836019566,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/2**32;t.fillStyle=`#a9a7a2`,t.fillRect(0,0,1024,512);for(let e=0;e<2600;e++){let e=r()*1024,n=r()*512,i=2+r()*9,a=150+r()*40|0;t.fillStyle=`rgba(${a},${a-2},${a-6},.18)`,t.beginPath(),t.arc(e,n,i,0,7),t.fill()}for(let[e,n,i,a]of[[200,170,70,48],[285,150,58,40],[318,215,52,60],[240,240,64,44],[175,255,40,52],[345,285,46,34],[140,190,30,46],[262,300,34,26],[700,210,40,28],[760,300,26,20]])for(let o=0;o<16;o++){let o=e+(r()-.5)*i,s=n+(r()-.5)*a,c=(i+a)*.22*(.5+r()*.6);t.fillStyle=`rgba(78,78,82,.22)`,t.beginPath(),t.ellipse(o,s,c*1.2,c,r()*3,0,7),t.fill()}for(let e=0;e<900;e++){let e=r()*1024,n=40+r()*432,i=1.2+r()**3*16;t.fillStyle=`rgba(70,70,72,.28)`,t.beginPath(),t.arc(e,n,i,0,7),t.fill(),t.strokeStyle=`rgba(225,223,216,.35)`,t.lineWidth=Math.max(.6,i*.22),t.beginPath(),t.arc(e-i*.12,n-i*.12,i,3.4,5.6),t.stroke()}t.strokeStyle=`rgba(235,233,226,.16)`,t.lineWidth=1.4;for(let e=0;e<34;e++){let e=r()*Math.PI*2,n=40+r()*120;t.beginPath(),t.moveTo(250,385),t.lineTo(250+Math.cos(e)*n,385+Math.sin(e)*n*.6),t.stroke()}t.fillStyle=`rgba(240,238,232,.8)`,t.beginPath(),t.arc(250,385,4,0,7),t.fill();let i=new pe(e);return i.colorSpace=w,Be.add(i),i}let nr={map:{value:tr()},sunDirection:{value:new x(1,0,0)}},rr=new D(Dn,new E({uniforms:nr,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;varying vec3 vNormal;void main(){vUv=uv;vNormal=normalMatrix*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <logdepthbuf_pars_fragment>
uniform sampler2D map;uniform vec3 sunDirection;varying vec2 vUv;varying vec3 vNormal;
  void main(){
#include <logdepthbuf_fragment>
  vec3 n=normalize(vNormal);vec3 l=normalize(mat3(viewMatrix)*sunDirection);float light=dot(n,l);
  vec3 tex=texture2D(map,vUv).rgb;
  // Lambert from the Sun; the night side keeps only a faint earthshine.
  vec3 color=tex*(.03+2.1*max(light,0.));
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}));rr.visible=!1,rr.renderOrder=5,Gt.add(rr);let ir=new de,ar=new de,Y=new de,or=new de,X=new de;Vt.add(ir,ar,Y,or,X);let sr=Mt(Nt,Intl.DateTimeFormat().resolvedOptions().timeZone),cr=new de,lr=sr?new x(Math.cos(sr.latitude*q)*Math.cos(sr.longitude*q),Math.sin(sr.latitude*q),-Math.cos(sr.latitude*q)*Math.sin(sr.longitude*q)):null;if(lr){let e=e=>new E({uniforms:{color:{value:new I(e)},sunlight:qn.sunDirection},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 n;varying vec3 eye;void main(){vec4 positionW=modelMatrix*vec4(position,1.);
      n=normalize(mat3(modelMatrix)*normal);eye=cameraPosition-positionW.xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <logdepthbuf_pars_fragment>
varying vec3 n;varying vec3 eye;uniform vec3 color;uniform vec3 sunlight;
      void main(){
#include <logdepthbuf_fragment>
vec3 normal=normalize(n),view=normalize(eye);
        vec3 key=normalize(view+vec3(-.35,.45,0.));
        float diffuse=.31+.44*max(dot(normal,key),0.)+.25*max(dot(normal,sunlight),0.);
        float gloss=pow(max(dot(normal,normalize(key+view)),0.),42.)*.53;
        gl_FragColor=vec4(color*diffuse+vec3(gloss),1.);
        #include <colorspace_fragment>
      }`}),t=new D(new he(.006,.004,.077,16),e(13358045)),n=new D(new S(.025,24,16),e(15680063)),r=new D(new N(.023,24),new v({color:1574664,transparent:!0,opacity:.56,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.001,t.position.y=.035,n.position.y=.076,cr.add(r,t,n),cr.position.copy(lr).multiplyScalar(1.001),cr.quaternion.setFromUnitVectors(Zt,lr),J.get(`earth`).globe.add(cr)}let ur=new Date(`2026-06-21T08:24Z`).getTime(),dr=new x(1,0,0),fr=new ve;function pr(e,t){let n=W(`earth`,e).negate().normalize(),r=n.clone().addScaledVector(t,-n.dot(t)).normalize();return r.applyAxisAngle(t,At(e)),new g().setFromRotationMatrix(fr.makeBasis(r,t,r.clone().cross(t)))}function mr(e){let t=W(`earth`,e).negate().normalize(),n=W(`earth`,ur).negate().setY(0).normalize().multiplyScalar(Math.sin(ht));return n.y=Math.cos(ht),qn.sunDirection.value.copy(t),pr(e,n)}let hr=[],gr=[],_r=[],vr=[],yr=null,br={zoom:.5,points:[],glyphs:[],days:[],bodySegments:[],tethers:[],indicators:[]},xr=0,Z=[],Sr=new WeakMap,Cr=new Map(Ye.map(e=>{let t=document.createElement(`span`);t.className=`orbit-label minor`,t.textContent=Ke(e),t.dataset.solarLabel=`planet`,t.dataset.planet=e,k.appendChild(t);let n=document.createElement(`i`);return n.className=`solar-season-leader`,k.appendChild(n),[e,{node:t,leader:n}]})),wr=document.createElement(`span`);wr.className=`solar-moon-label`,wr.textContent=`Moon`,wr.dataset.moonLabel=``,wr.style.opacity=`0`,k.appendChild(wr);let Tr=!1;function Er(){let e=B.moon,t=()=>{Tr&&(Tr=!1,wr.style.opacity=`0`)};if(!e||k.style.visibility===`hidden`){t();return}let n=b.clientWidth,r=b.clientHeight,i=new x,a=e=>(i.fromArray(e).project(U),{x:(i.x*.5+.5)*n,y:(.5-i.y*.5)*r,z:i.z}),o=a(e.world),s=a(e.earth);if(o.z<-1||o.z>1||s.z<-1||s.z>1){t();return}let c=Math.max(1e-30,new x().fromArray(e.world).distanceTo(U.position)),l=r/(2*Math.tan(U.fov*Math.PI/360)),u=e.radius*l/c,d=e.earthRadius*l/Math.max(1e-30,new x().fromArray(e.earth).distanceTo(U.position));if(d<9){t();return}let f=a([0,0,0]),p=2.7*Nn.scale.x*l/Math.max(1e-30,U.position.length()),m=wr.offsetWidth||28,h=wr.offsetHeight||11,g=o.x-s.x,_=o.y-s.y,v=Math.hypot(g,_)||1,y=g/v,S=_/v,C=u+4,w=[[y,S],[-S,y],[S,-y],[1,0],[-1,0]],T=k.getBoundingClientRect(),ee=[];for(let e of k.children){if(e===wr||e.style.display===`none`||e.style.visibility===`hidden`)continue;let t=e.getBoundingClientRect();(t.width||t.height)&&(e.classList.contains(`solar-season-leader`)&&e.style.display===`none`||ee.push({left:t.left-T.left,right:t.right-T.left,top:t.top-T.top,bottom:t.bottom-T.top}))}let E=B.focusLabelAnchor?a(B.focusLabelAnchor.toArray()):null,te=(e,t,n,r)=>Math.hypot(Math.max(0,n.left-e,e-n.right),Math.max(0,n.top-t,t-n.bottom))<r,D=null;for(let[e,t]of w){let i=o.x+e*(C+Math.abs(e)*m/2),a=o.y+t*(C+Math.abs(t)*h/2),c={left:i-m/2,right:i+m/2,top:a-h/2,bottom:a+h/2};if(!(c.left<4||c.right>n-4||c.top<4||c.bottom>r-4)&&!(te(s.x,s.y,c,d+3)||te(f.x,f.y,c,p))){if(E){let e=!1;for(let t=0;t<=16&&!e;t++){let n=t/16;te(s.x+(E.x-s.x)*n,s.y+(E.y-s.y)*n,c,5)&&(e=!0)}if(e)continue}if(!ee.some(e=>e.left<c.right+3&&c.left<e.right+3&&e.top<c.bottom+3&&c.top<e.bottom+3)){D={rect:c,cx:i,cy:a};break}}}if(!D){t();return}wr.style.transform=`translate(${D.rect.left.toFixed(1)}px,${D.rect.top.toFixed(1)}px)`,Tr||(Tr=!0,wr.style.opacity=``)}let Dr=new x,Or=new x,kr=``,Ar=``,jr=``,Mr=``,Nr=``,Pr=null,Fr=null,Ir=0,Lr=0;function Rr(e){for(let t of[...e.children])e.remove(t),t.geometry?.dispose(),t.material?.dispose()}function zr(e,t,n=.3){let r=new ue().setFromPoints(e),i=new E({transparent:!0,depthWrite:!1,uniforms:{color:{value:new I(t)},opacity:{value:n},viewDistance:{value:1}},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
varying float vDepth;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
      vDepth=-mv.z;gl_Position=projectionMatrix*mv;
#include <logdepthbuf_vertex>
}`,fragmentShader:`#include <logdepthbuf_pars_fragment>
uniform vec3 color;uniform float opacity;uniform float viewDistance;varying float vDepth;
      void main(){
#include <logdepthbuf_fragment>
float fade=mix(1.,.18,smoothstep(viewDistance*.65,viewDistance*1.65,vDepth));
        gl_FragColor=vec4(color,opacity*fade);
        #include <colorspace_fragment>
      }`}),a=new ge(r,i);return a.userData.polyline=e,a}let Br={value:new x(1,1,1)};function Vr(e,t,n,r=!0){let i=new Oe().setPositions(e.flatMap(e=>e.toArray())),a=new ke({color:t,linewidth:n,depthWrite:!1,toneMapped:!1,alphaToCoverage:!0});r&&(a.uniforms.depthCue=Br,a.vertexShader=a.vertexShader.replace(`attribute vec3 instanceEnd;`,`attribute vec3 instanceEnd;
uniform vec3 depthCue;varying float vCue;`).replace(`void main() {`,`void main() {
      {
        float cueZ=-(modelViewMatrix*vec4(position.y<.5?instanceStart:instanceEnd,1.)).z;
        vCue=1.-(1.-depthCue.z)*clamp((cueZ-depthCue.x)/depthCue.y,0.,1.);
      }`),a.fragmentShader=a.fragmentShader.replace(`uniform float linewidth;`,`uniform float linewidth;
varying float vCue;`).replace(`gl_FragColor = vec4( diffuseColor.rgb, alpha );`,`gl_FragColor = vec4( diffuseColor.rgb, alpha*vCue );`));let o=new Ge(i,a);return o.userData.baseWidth=n,o.userData.centerlines=e,o}let Hr=1.5;function Ur(e,t,n,r,i){let a=Vr(e,r,i),o=e.length/2,s=new Float32Array(o*3),c=new Float32Array(o);for(let e=0;e<o;e++)s[e*3]=t[e].x,s[e*3+1]=t[e].y,s[e*3+2]=t[e].z,c[e]=n?n[e]:1;a.geometry.setAttribute(`instanceRef`,new ce(s,3)),a.geometry.setAttribute(`instanceFade`,new ce(c,1));let l=a.material;return l.uniforms.densityFull={value:8},l.uniforms.densityZero={value:Hr},l.vertexShader=l.vertexShader.replace(`attribute vec3 instanceEnd;`,`attribute vec3 instanceEnd;
attribute vec3 instanceRef;attribute float instanceFade;
uniform float densityFull;uniform float densityZero;varying float vDensity;`).replace(`void main() {`,`void main() {
      {
        vec4 da=projectionMatrix*modelViewMatrix*vec4(instanceStart,1.);
        vec4 db=projectionMatrix*modelViewMatrix*vec4(instanceRef,1.);
        if(da.w<=0.||db.w<=0.)vDensity=0.;
        else{float gap=length((da.xy/da.w-db.xy/db.w)*resolution*.5);
          vDensity=clamp((gap-densityZero)/(densityFull-densityZero),0.,1.)*instanceFade;}
      }`),l.fragmentShader=l.fragmentShader.replace(`uniform float linewidth;`,`uniform float linewidth;
varying float vDensity;`).replace(`gl_FragColor = vec4( diffuseColor.rgb, alpha*vCue );`,`gl_FragColor = vec4( diffuseColor.rgb, alpha*vCue*vDensity );
			if(alpha*vDensity<.004)discard;`),l.transparent=!0,a.userData.densityShader=!0,a}function Wr(e,t,n,r=!1){let i=[];for(let t=1;t<e.length;t++)i.push(e[t-1],e[t]);return r&&i.push(e.at(-1),e[0]),Vr(i,t,n)}let Gr=new Map;function Kr(){for(let e of Gr.values())e.remove();Gr.clear()}function qr(e,t,n=!1,r=1,i=!1,a=`tick`,o=``){let s=a+`|`+e+`|`+o,c=Gr.get(s);c?(Gr.delete(s),delete c.dataset.solarMonth,delete c.dataset.solarTick):(c=document.createElement(`span`),c.style.display=`none`,Ii++),c.dataset.poolKey=s,c.className=`orbit-label label3d${n?` minor`:``}`,c.textContent!==String(e)&&(c.textContent=e),c.style.opacity=r,c.dataset.baseOpacity=String(r),a===`month`&&(c.dataset.solarMonth=e),a===`tick`&&(c.dataset.solarTick=e),c.dataset.solarLabel=a,c.parentNode||k.appendChild(c);let l={node:c,worldPos:t,essential:i,role:a};return Z.push(l),l}let Jr=``,Yr=[];function Xr(e){let t=`${e}:${B.direction}:${G()}`;if(t===Jr)return Yr;Jr=t,Yr=[];for(let t of Ye){if(t===G())continue;let n=[];for(let r=0;r<=480;r++)n.push(W(t,e+et[t]*z*r/480));Yr.push({planet:t,points:n})}return Yr}function Zr(e){Rr(ir);for(let{planet:t,points:n}of Xr(e)){let e=Wr(n,9085624,1.1);e.material.transparent=!0,e.material.opacity=.55,e.userData.planet=t,ir.add(e)}}function Qr(e,t,n,r,i){Rr(ar),Dr.copy(W(G(),t));let a=n-t,o=e===`Year`||e===`System`,s=o?t:r-a,c=o?n-t:i-s+a,l=(et[G()]||365.256)*z,u=Array.from({length:481},(e,t)=>s+c*t/480);if(!o&&c>=l){let e=s+(c-l)/2;u=Array.from({length:961},(t,n)=>e+l*n/960)}else if(!o){let e=(l-c)/2,t=[],n=[];for(let r=c/480;r<e;r*=1.03)t.push(s-r),n.push(s+c+r);u=[s-e,...t.reverse(),...u,...n,s+c+e]}let d=u.map(e=>W(G(),e).sub(Dr));ar.add(Wr(d,16777215,e===`System`?1.45:1.35,o))}function $r(t){yr=t;for(let e of vr)e.node.remove();vr=[],Rr(or),Nr=``;let n=new Date(t-1,0,1),r=new Date(t+1,11,31,23,59,59,999),i=G()===`earth`;_r=B.showEvents&&i?p(hr,n,r):[];let a=[...(i?o(gr,t):[]).filter(e=>e.ring!==`inner`).map(t=>({key:d(t),start:t.date,end:t.date,color:e(t.color),marker:t,title:t.title,kind:`special`})),..._r.map(t=>({key:t.key,start:new Date(t.start),end:new Date(t.end),allDay:!!t.ev.allDay,color:e(t.ev.color),event:t.ev,title:t.ev.title||`Event`,kind:`event`}))];for(let e of a){if(!e.key)continue;let t=document.createElement(`button`);t.className=`solar-orbit-marker ${e.kind}`,t.setAttribute(`aria-label`,`${e.title}, ${e.start.toLocaleString()}`),t.style.setProperty(`--marker-color`,e.color),t.dataset.solarMarker=e.key,t.title=e.title,t.addEventListener(`pointerenter`,()=>je?.(e.start)),t.addEventListener(`focus`,()=>je?.(e.start));let n={...e,node:t};t.addEventListener(`click`,e=>{let r=vr.filter(e=>e.kind===`event`&&e.renderDay===n.renderDay);if(r.length>1){let n=t.getBoundingClientRect();Ne?.(r.map(({key:e,title:t,color:n,event:r,marker:i})=>({key:e,title:t,color:n,event:r,marker:i})),e.detail?e.clientX:n.x+n.width/2,e.detail?e.clientY:n.y+n.height/2)}else n.event?le?.(n.event):n.marker&&me?.(n.marker)}),t.tagName===`BUTTON`&&(t.type=`button`),k.appendChild(t),vr.push(n)}}function ei(t,n,r){if(Rr(or),!B.showEvents)return;let i=W(G(),t);or.position.copy(i);let a=Et(B.zoom),o=a===`Year`||a===`System`,s={Year:7*z,System:7*z,Month:z,Day:36e5,Hour:6e4,Minute:1e3}[a]??z,c=o?()=>1:di(t,n);for(let a of _r){let o=new Date(a.end);a.ev.allDay&&o.setDate(o.getDate()+1);let l=+o,u=Math.max(t,+a.start),d=Math.min(n-1,l);if(d-u<z*.8||d-u>z*61)continue;let f=Math.max(8,Math.min(120,Math.ceil((d-u)/z)*4)),p=e=>K(W(G(),e),r).sub(i),m=[],h=[],g=[];for(let e=0;e<f;e++){let t=u+(d-u)*e/f;m.push(p(t),p(u+(d-u)*(e+1)/f)),h.push(p(t+s)),g.push(c(t))}let _=Ur(m,h,g,e(a.ev.color),1.4);_.renderOrder=2,Object.assign(_.userData,{eventKey:a.key,start:new Date(a.start).toISOString(),end:new Date(l).toISOString(),drawFirst:u,drawFinish:d}),or.add(_)}}function ti(e){return K(W(G(),e),B.calendarOuter)}function ni(e){if(e.kind===`special`)return+e.start;let t=new Date(e.end);return e.allDay&&t.setDate(t.getDate()+1),xe(new Date(B.date),e.start)||B.date>=+e.start&&B.date<=+t?B.date:+e.start}function ri(e){let t=new Date(e);return`${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`}function ii(e,t,n){let r=B.baseStep||z,[i,a]=B.geomWindow||[B.visibleStart,B.visibleEnd],o=ti(e).project(U),s=ti(e+r).project(U);if(o.z<-1||o.z>1||s.z<-1||s.z>1)return 0;let c=Math.hypot((o.x-s.x)*t/2,(o.y-s.y)*n/2),l=B.unit===`Year`?1:di(i,a)(e);return Math.max(0,Math.min(1,(c-Hr)/6.5))*l*(B.sunClearance?.get(G())?.orbit??1)}let ai={stamp:-1,map:new Map};function oi(e,t){if(ai.stamp===H.drawn)return ai.map;let n=new Map;if(ai={stamp:H.drawn,map:n},B.unit===`System`)return n;let r=n=>{let r=ti(n).project(U);return{x:(r.x*.5+.5)*e,y:(-r.y*.5+.5)*t,z:r.z}},i=e=>-e.clone().applyMatrix4(U.matrixWorldInverse).z,a=t/(2*Math.tan(U.fov*q/2)),o=[];for(let[n,{group:r}]of J)if(r.visible&&(n===G()||B.showPlanets)){let n=r.position.clone().project(U),s=i(r.position);s>0&&o.push({x:(n.x*.5+.5)*e,y:(-n.y*.5+.5)*t,r:r.scale.x*a/s,depth:s})}{let n=i(new x),r=new x().project(U);n>0&&o.push({x:(r.x*.5+.5)*e,y:(-r.y*.5+.5)*t,r:Nn.scale.x*a/n,depth:n})}let s=B.baseStep||z,c=new Map;for(let a of vr){let l=ni(a),u=ri(l),d=c.get(u)||0;if(c.set(u,d+1),a.slot=d,a.renderDay=u,l<B.visibleStart||l>=B.visibleEnd)continue;let f=l,p=r(l);if(p.z<-1||p.z>1)continue;if(d){let e=d*16,t=0,n=s,i=p,a=0;for(let o=0;o<40&&a<e;o++){let o=r(l+n);a=Math.hypot(o.x-p.x,o.y-p.y),a<e&&(t=n,n*=2),i=o}for(let a=0;a<30;a++){let a=(t+n)/2,o=r(l+a);Math.hypot(o.x-p.x,o.y-p.y)<e?t=a:n=a,i=o}if(f=l+n,p=i,p.z<-1||p.z>1)continue}if(p.x<0||p.x>e||p.y<0||p.y>t)continue;let m=i(ti(f));if(o.some(e=>m>e.depth&&Math.hypot(p.x-e.x,p.y-e.y)<e.r))continue;let h=ii(f,e,t);h<.05||n.set(a,{x:p.x,y:p.y,time:f,alpha:h})}return n}function si(){let e=b.clientWidth,t=b.clientHeight,n=[],r=[],i=n=>{let r=n.clone().project(U);return{x:(r.x*.5+.5)*e,y:(-r.y*.5+.5)*t,z:r.z}},a=new Map;if(or.visible)for(let e of or.children)a.set(e.userData.eventKey,e.userData);let o=oi(e,t);for(let e of vr){let t=o.get(e),i=t?.time??ni(e),s=e.kind!==`event`||a.get(e.key),c=e.kind!==`event`||!s||i>=s.drawFirst&&i<=s.drawFinish,l=!!t&&c;if(e.screen=l?{x:t.x,y:t.y}:null,e.node.style.display=l?``:`none`,!l)continue;let{x:u,y:d}=t;e.node.style.opacity=t.alpha<.995?String(t.alpha):``,e.node.style.transform=`translate(${u}px,${d}px) translate(-50%,-50%)`,e.node.dataset.time=new Date(i).toISOString();let f=e.kind===`astronomy`?5:7;n.push({x:u,y:d,pr:f,kind:e.kind===`event`?`event`:`astronomy`,gridKeys:[e.key]}),e.kind===`event`&&r.push({x:u,y:d,gridKey:e.key,kind:`event`})}let s=new Map;for(let e of vr.filter(e=>e.kind===`event`))s.has(e.renderDay)||s.set(e.renderDay,[]),s.get(e.renderDay).push(e);for(let n of s.values()){let r=n.filter(e=>e.screen),i=r[0];for(let e of n){let t=e===i;e.node.tabIndex=t?0:-1,e.node.style.pointerEvents=t?`auto`:`none`,t?e.node.removeAttribute(`aria-hidden`):e.node.setAttribute(`aria-hidden`,`true`)}if(!i)continue;let a=Math.max(0,Math.min(e-44,i.screen.x-22)),o=Math.max(0,Math.min(t-44,i.screen.y-22));i.node.style.width=`44px`,i.node.style.height=`44px`,i.node.style.setProperty(`--marker-dot-x`,i.screen.x-a-6+`px`),i.node.style.setProperty(`--marker-dot-y`,i.screen.y-o-6+`px`),i.node.style.transform=`translate(${a}px,${o}px)`,i.node.setAttribute(`aria-label`,n.length>1?`${n.length} events, ${i.start.toLocaleDateString()}`:`${i.title}, ${i.start.toLocaleString()}`);for(let e of r.slice(1))e.node.style.width=e.node.style.height=`44px`,e.node.style.removeProperty(`--marker-dot-x`),e.node.style.removeProperty(`--marker-dot-y`)}if(B.earthScreen&&n.push({x:B.earthScreen.x,y:B.earthScreen.y,pr:B.earthScreen.radius*1.15,kind:`earth`,gridKeys:[]}),yi.visible){let r=i(yi.position);r.z>=-1&&r.z<=1&&r.x>=0&&r.x<=e&&r.y>=0&&r.y<=t&&n.push({x:r.x,y:r.y,pr:3,kind:`today`,gridKeys:[]})}let c=[{kind:`sun`,point:new x,radius:$e.sun}];for(let[e,{group:t}]of J)e!==G()&&t.visible&&c.push({kind:e,point:t.position.clone(),radius:t.scale.x*(e===`saturn`?2.2:1)});for(let r of c){let a=i(r.point),o=Math.max(1e-12,-r.point.clone().applyMatrix4(U.matrixWorldInverse).z-r.radius),s=r.radius*t/(2*Math.tan(U.fov*Math.PI/360)*o);a.z>=-1&&a.z<=1&&a.x+s>=0&&a.x-s<=e&&a.y+s>=0&&a.y-s<=t&&n.push({x:a.x,y:a.y,pr:s,kind:r.kind,gridKeys:[]})}br={zoom:B.zoom,points:r,glyphs:n,days:[],bodySegments:[],tethers:[],indicators:[]}}function ci(){let e=b.clientWidth,t=b.clientHeight,n=[],r=new x,i=new x,a=n=>({x:(n.x*.5+.5)*e,y:(-n.y*.5+.5)*t,z:n.z});for(let o of[ir,ar,or,Y])if(o.visible)for(let s of o.children){if(!s.visible)continue;let c=s.userData.centerlines??s.userData.polyline;if(!c)continue;let l=s.userData.centerlines?2:1;for(let s=0;s+1<c.length;s+=l){let l=a(r.copy(c[s]).add(o.position).project(U)),u=a(i.copy(c[s+1]).add(o.position).project(U));l.z<-1||l.z>1||u.z<-1||u.z>1||l.x<0&&u.x<0||l.x>e&&u.x>e||l.y<0&&u.y<0||l.y>t&&u.y>t||n.push({a:{x:l.x,y:l.y},b:{x:u.x,y:u.y},width:1,kind:o===Y?`day`:o===or?`event-arc`:`orbit`})}}return n}function li(e){return{Year:`weeks`,Month:`days`,Day:`hours`,Hour:`minutes`,Minute:`seconds`}[e]}function ui(e,t,n,r,i,a,o,s=1/0,c=0,l=8){if(Rr(Y),fi(`tick`),e===`Year`)return;Or.copy(W(G(),t));let u=li(e);if(!u)return;let d=Array.from({length:6},()=>({points:[],ticks:[]})),f=e===`Minute`?1e3:e===`Hour`||e===`Day`?6e4:0,p=f?Math.ceil(r/f)*f:r,m=i,g=bt(e,p,m);if(e===`Day`&&c>=15){let e=6e5;for(let t=Math.ceil(p/e)*e;t<m;t+=e)new Date(t).getMinutes()!==0&&g.push({time:t,caption:It.format(new Date(t)).slice(0,5),minor:!0});g.sort((e,t)=>e.time-t.time)}for(let t of g){let n=W(G(),t.time),r=n.clone().sub(Or),i=tn(n),c=!!t.weekend&&gt?.showWeekends!==!1,l=new Date(t.time),u=e===`Day`&&!t.minor&&l.getHours()===0||e===`Month`&&!t.minor,f=e===`Month`?l.getDate()===1:e===`Day`?!t.minor&&l.getHours()%6==0:e===`Hour`?l.getMinutes()===0:l.getSeconds()===0,p=!f&&(e===`Hour`?l.getMinutes()%5==0:e===`Minute`&&l.getSeconds()%5==0),m=d[t.minor?4:c?2:u?3:f?1:p?5:0],g=e===`Year`?r.clone().addScaledVector(i,o):r,_=e===`Month`?o:Math.min(a*h*(t.minor?.6:u?1.6:f||p?1.38:1.34),s),v=g.clone().addScaledVector(i,_);if(m.points.push(g,v),m.ticks.push(t),t.minor)continue;let y=e===`Month`,b=qr((e===`Month`&&G()!==`earth`?`D`+(Math.floor((t.time-+new Date(new Date(t.time).getFullYear(),0,1))/z)+1):null)??(y?String(l.getDate()):u?Ft.format(l):t.caption),v,!0,c?1:.88,!1,`tick`,t.time);y&&b.node.classList.add(`solar-day-number`),b.tick=t,b.tickEnd=v}if(e===`Month`&&G()===`earth`)for(let e of bt(`Year`,r,i)){let t=qr(e.caption,K(W(G(),e.time),o+a*.36).sub(Or),!0,.88,!1,`tick`,`w`+e.time);t.node.classList.add(`solar-week`),t.tick=e}let _={Month:z,Day:36e5,Hour:6e4,Minute:1e3}[e]??z,v=di(r,i);for(let[t,n]of d.entries()){if(!n.points.length)continue;let r=n.ticks.map(e=>W(G(),e.time+(e.minor?6e5:_)).sub(Or)),i=n.ticks.map(e=>v(e.time)),a=t===3?2.5:t===1?2.2:t===4?1.6:t===2||t===5?2.2:e===`Hour`||e===`Minute`?.9:1.25,o=t===4?l/6:l,s=t===5?Math.max(Math.min(a,o*1.75),Math.max(.6,Math.min(.9,.35*o))*1.8):Math.max(.6,Math.min(a,.35*o)),c=Ur(n.points,r,i,t===2?15223118:16777215,s);c.userData.kind=u,c.userData.ticks=n.ticks,Y.add(c)}}function di(e,t){let n=Math.max(1,(t-e)*.08);return r=>Math.max(0,Math.min(1,(r-e)/n,(t-r)/n))}function fi(e){for(let t=Z.length-1;t>=0;t--){if(e===`tick`?Z[t].role!==`tick`:Z[t].role===`tick`)continue;let n=Z[t].node;n.dataset.poolKey&&!Gr.has(n.dataset.poolKey)?Gr.set(n.dataset.poolKey,n):n.remove(),Z[t].leader?.remove(),Z.splice(t,1)}}let pi=.215,mi=[0,10,20,30,42,54,68],hi=[0,12,-12,24,-24,36,-36,50,-50,64,-64],gi=1.6,_i=e=>Math.max(.6,Math.min(e,.35*(B.tickGapPx??8)));function vi(t,n,i,a,s,c,l,u,d=u){if(Rr(X),fi(`outer`),n===`System`)return;let f=n===`Year`||n===`System`,p=W(G(),i);X.position.copy(p);let m=d*1.35,h=(e,t=m)=>K(W(G(),e),t).sub(p),g=u>0?u:0,_=[],y=[],x=[],C=a-i,w=f?i:s-C,T=f?a-i:c-w+C,ee={Year:7*z,System:7*z,Month:z,Day:36e5,Hour:6e4,Minute:1e3}[n]??z,E=f?()=>1:di(s,c),te=Array.from({length:481},(e,t)=>w+T*t/480),O=[],A=[],ne=[];for(let e=0;e<480;e++){let t=te[e];O.push(h(t),h(te[e+1])),A.push(h(t+ee)),ne.push(E(t))}let j=Ur(O,A,ne,16777215,1.35);j.renderOrder=1,j.userData.kind=`band-rail`,j.userData.side=`outer`;let M=G()===`earth`;if(f){let e=M?Array.from({length:14},(e,n)=>+new Date(t,n-1,1)):[],n=[],r=[];for(let t=new Date(i);+t<a;t=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1))t.getDay()===1&&(e.some(e=>Math.abs(e-+t)<=1.5*z)||(n.push(h(+t,0),h(+t,u)),r.push(+t)));if(B.weekLineCount=r.length,r.length){let e=Ur(n,r.map(e=>h(e+7*z,0)),null,8423311,.6);e.userData.kind=`annual-week-ruler`,e.userData.ticks=r.map(e=>({time:e,kind:`week`})),X.add(e)}}if(f&&M)for(let e of bt(`Year`,s,c)){let t=qr(e.caption,h(e.time,u+l*.36),!0,.88,!1,`tick`,`w`+e.time);t.node.classList.add(`solar-week`),t.tick=e}let re=+new Date(t,0,1),N=et[G()]*z;if([`Year`,`Month`].includes(n)&&gt?.showMonthLabels!==!1){if(M){let e=new Date(s),n=new Date(c-1);for(let r=12*(e.getFullYear()-t)+e.getMonth();r<=12*(n.getFullYear()-t)+n.getMonth();r++){let e=new Date(t,r,1),n=new Date(t,r+1,1),i=f?Ur([h(+e,0),h(+e,m)],[h(+n,0)],[1],16777215,gi):Ur([h(+e,g),h(+e,m)],[h(+e+ee,0)],[E(+e)],16777215,_i(1.5));i.userData.kind=`month-boundary`,i.userData.ticks=[{time:+e,kind:`month`}],X.add(i),_.push({mesh:i,time:+e});let a=(+e+ +n)/2,o=qr(jt.format(e),h(a,u+l/2),!1,1,!1,`month`,+e);f?(o.monthTime=a,o.monthDuration=+n-e):o.month={start:+e,end:+n,span:C}}}else for(let e=0;e<12;e++){let t=re+N*e/12,n=re+N*(e+1)/12;if(!f&&(n<s||t>=c))continue;X.add(f?Ur([h(t,0),h(t,m)],[h(n,0)],[1],16777215,gi):Ur([h(t,g),h(t,m)],[h(t+ee,0)],[E(t)],16777215,_i(1.5)));let r=(t+n)/2,i=qr(`M`+(e+1),h(r,u+l/2),!1,1,!1,`month`);f?(i.monthTime=r,i.monthDuration=n-t):i.month={start:t,end:n,span:C}}}if(!f){let e=new Date(i),t=+new Date(e.getFullYear(),e.getMonth(),1);Z.sort((e,n)=>Number(n.month?.start===t)-Number(e.month?.start===t))}let ie=f?[t]:Array.from({length:new Date(c-1).getFullYear()-new Date(s).getFullYear()+1},(e,t)=>new Date(s).getFullYear()+t);if(M&&(f||n===`Month`)){let e=p.clone().negate();for(let t of ie)for(let n of ft(t)){let t=+n.date,r=h(t,0);if(!f&&(t<s||t>=c))continue;let i=n.key===`perihelion`||n.key===`aphelion`,a=i?12109008:15330801,o=n.key===`autumn-equinox`?`fall-equinox`:n.key;if(gt?.showSolstice===!1||gt?.hiddenAstronomicalKeys?.includes(o))continue;if(!i){let t=zr([e,r],a,.48);t.userData.seasonGuide=!0,X.add(t)}let u=i?Je(n.key).join(` `):n.key===`autumn-equinox`?`Fall equinox`:n.key===`spring-equinox`?`Spring equinox`:n.label.replace(`December`,`Dec`).replace(`June`,`Jun`),d=h(t,m+l*.83),p=Vr([h(t,g),h(t,m)],a,_i(1.5));X.add(p),y.push(t),x.push({mesh:p,time:t});let _=new D(new S(1,16,10),new v({color:a}));_.position.copy(h(t,m)),_.scale.setScalar(l*(i?.07:.095)),_.userData.outerMarker={role:`season`,time:t,key:n.key},X.add(_);let C=Pt.format(n.date),w=qr(u+` · `+C,d,!0,1,!1,`season`,t);if(w.node.dataset.markerTime=String(t),b.clientWidth<600){let e=(i?Je(n.key):u.split(` `)).map(e=>{let t=document.createElement(`span`);return t.textContent=e,t}),t=document.createElement(`small`);t.textContent=C,w.node.replaceChildren(...e,t),w.node.classList.add(`solar-season-caption`),w.node.dataset.longestLine=String(Math.max(...e.map(e=>e.textContent.length),C.length))}w.node.style.color=`#cfd6de`,w.season={anchor:h(t,m),time:t,apsis:i},w.leader=document.createElement(`i`),w.leader.className=`solar-season-leader`,w.leader.style.display=`none`,w.leader.style.background=w.node.style.color,k.appendChild(w.leader)}}let P=!M||gt?.showSolstice===!1?[]:ie.flatMap(e=>r(e,gt).filter(e=>e.key===`new-year`&&!gt?.hiddenAstronomicalKeys?.includes(e.key)).map(e=>({date:e.date,title:e.label,color:`#e9edf1`}))),ae=M?ie.flatMap(e=>o(gr,e)):[];for(let t of[...P,...ae]){if(t.ring===`inner`)continue;let n=+t.date;if(!f&&(n<s||n>=c))continue;let r=h(n,m);{let i=Vr([h(n,g),r],e(t.color),_i(1.5));X.add(i),y.push(n),x.push({mesh:i,time:n})}let i=new D(new S(1,16,10),new v({color:e(t.color)}));i.position.copy(r),i.scale.setScalar(l*.095),i.userData.outerMarker={role:`special`,time:n},X.add(i);let a=qr(t.icon?t.icon+` `+t.title:t.title,r.clone().addScaledVector(nn(n),l*.5),!0,1,!1,`special`,n);a.markerAnchor=r.clone(),a.markerColor=t.color,a.node.dataset.markerTime=String(n),a.leader=document.createElement(`i`),a.leader.className=`solar-season-leader`,a.leader.style.display=`none`,a.leader.style.background=e(t.color),k.appendChild(a.leader)}B.outerRail=X.children.some(e=>e.userData.kind===`band-rail`);let F=e=>{X.remove(e),e.geometry.dispose(),e.material.dispose()};if(f){for(let{mesh:e,time:t}of x)_.some(e=>Math.abs(e.time-t)<=z)&&F(e);if(R&&_.length){let{mesh:e,time:t}=_[0],n=W(G(),t),r=e.userData.centerlines,i=X.children.find(e=>e.userData.kind===`annual-week-ruler`),a=e=>{let t=e.material.color;return .2126*t.r+.7152*t.g+.0722*t.b};B.yearRuler={monthFrom:r[0].clone().add(p).distanceTo(n),monthTo:r[1].clone().add(p).distanceTo(n),rim:m,monthWidth:e.userData.baseWidth,weekWidth:i?.userData.baseWidth??0,monthLuma:a(e),weekLuma:i?a(i):0,months:_.filter(e=>e.mesh.parent===X).length}}}else for(let{mesh:e,time:t}of _)y.some(e=>Math.abs(e-t)<=z)&&F(e)}let yi=new D(new S(1,20,12),new v({color:15746116,depthTest:!0})),bi=new D(new S(1,20,12),new v({color:15922420,depthTest:!0})),xi=Vr([new x,new x],15746116,3.5,!1),Si=Vr([new x,new x],15922420,3.5,!1);xi.frustumCulled=Si.frustumCulled=!1,xi.material.depthTest=Si.material.depthTest=!1,xi.material.transparent=Si.material.transparent=!0,yi.material.transparent=bi.material.transparent=!0,xi.renderOrder=Si.renderOrder=20,yi.renderOrder=21,bi.renderOrder=21,yi.material.depthTest=bi.material.depthTest=!1,Vt.add(xi,yi,Si,bi);function Ci(e,t,n){let r=e.geometry.attributes.instanceStart,i=e.geometry.attributes.instanceEnd;e.position.copy(t),r.setXYZ(0,0,0,0),i.setXYZ(0,n.x-t.x,n.y-t.y,n.z-t.z),r.data.needsUpdate=!0,e.userData.centerlines[0].copy(t),e.userData.centerlines[1].copy(n)}let Q=document.createElement(`span`);Q.className=`orbit-label solar-focus-clock`;let wi=document.createElement(`strong`),Ti=document.createElement(`small`);Q.append(wi,Ti),k.appendChild(Q);let Ei=document.createElement(`span`);Ei.className=`orbit-label minor solar-ruler-unit`,Q.appendChild(Ei);function Di(e){let t=new Date(B.date),n=It.format(t),r=String(t.getMilliseconds()).padStart(3,`0`);wi.textContent=e?B.zoom>=.96?n+`.`+r:n:Ft.format(t);let i=Ft.format(t)+` · `+t.getFullYear();if(G()!==`earth`){let e=+new Date(t.getFullYear(),0,1),n=Math.floor((+t-e)/z)+1;wi.textContent=`Day `+n,Ti.textContent=Ke(G())+` year · day `+n+` / `+Math.round(et[G()])}else if(B.unit===`Month`){let{week:e,year:n}=l(t);Ti.textContent=`Week `+e+` · `+n}else Ti.textContent=e?i:String(t.getFullYear());Q.classList.toggle(`full-date`,!e),Q.classList.toggle(`fine-clock`,B.zoom>=.96)}let Oi=null,ki=null,Ai=[],ji=[0,10,22,36,54,76,104,138,180,230,290,360],Mi=(e,t,n,r)=>({x:Math.max(8,Math.min(r-8-150,e.x+t.x*n)),y:e.y+t.y*n}),Ni=(e,t)=>t!=null&&e.includes(t)?[t,...e.filter(e=>e!==t)]:e;function Pi(){if(!B.focusLabelAnchor)return null;let e=B.focusLabelAnchor.clone().project(U);return{x:(e.x*.5+.5)*b.clientWidth,y:(.5-e.y*.5)*b.clientHeight}}let Fi=!1,Ii=0,Li=0,Ri=!1,zi=0,Bi=null,Vi=null,Hi=null,Ui=.38,Wi=0,Gi=!1,Ki=``;function qi(e,t,n,r,i){return e===`month`?`translate(${t-(r-3)/2}px,${n-(i-1)/2}px)`:e===`clock`?`translate(${t}px,${n}px) translate(0,-50%)`:`translate(${t}px,${n}px) translate(-50%,-50%)`}function Ji(e,t,n,r,i,a,o,s){aa(e)&&(r=t,i=n),e.__want={x:t,y:n,ax:r,ay:i,kind:a,width:o,height:s,frame:H.drawn},e.style.transform=qi(a,t,n,o,s)}function Yi(e,t=!1){let n=Math.min(64,Math.max(0,e-Wi));Wi=e;let r=He.matches||!!Lt,i=1-Math.exp(-n/85);Gi=!1;let a=e=>{let n=e.__want;if(e.style.display===`none`||!n){e.__glide=null;return}if(!t&&n.frame!==H.drawn)return;let a=n.x-n.ax,o=n.y-n.ay,s=e.__glide;if(!s||r||Math.hypot(a-s.x,o-s.y)>72){e.__glide={x:a,y:o},t&&(e.style.transform=qi(n.kind,n.x,n.y,n.width,n.height));return}(s.x!==a||s.y!==o)&&(s.x+=(a-s.x)*i,s.y+=(o-s.y)*i,Math.hypot(a-s.x,o-s.y)<.08?(s.x=a,s.y=o):Gi=!0,e.style.transform=qi(n.kind,n.ax+s.x,n.ay+s.y,n.width,n.height))};for(let{node:e}of Z)a(e);for(let{node:e}of Cr.values())a(e);a(Q)}function Xi(e){let t=e.__want;if(!t||e.style.display===`none`)return null;let n=e.__glide,r=n?t.ax+n.x:t.x,i=n?t.ay+n.y:t.y,a=t.kind===`clock`?r:r-t.width/2;return{left:a,right:a+t.width,top:i-t.height/2,bottom:i+t.height/2}}function Zi(){if(Lt)return;let e=b.clientWidth,t=b.clientHeight,n=new x,r=r=>(n.copy(r).project(U),{x:(n.x*.5+.5)*e,y:(.5-n.y*.5)*t,z:n.z}),i=(e,t,n,r)=>{let i=Math.max(n.left,Math.min(n.right,t.x)),a=Math.max(n.top,Math.min(n.bottom,t.y)),o=i-t.x,s=a-t.y,c=Math.hypot(o,s);if(r!=null){let i=(n.left+n.right)/2,a=(n.top+n.bottom)/2;if(o=i-t.x,s=a-t.y,c=Math.hypot(o,s)||1,c<=r+3){e.style.display=`none`;return}return e.style.display=``,e.style.width=Math.max(2,c-r-2)+`px`,e.style.transform=`translate(${t.x+o/c*r}px,${t.y+s/c*r}px) rotate(${Math.atan2(s,o)}rad)`,{a:{x:t.x+o/c*r,y:t.y+s/c*r},b:{x:t.x+o/c*(c-2),y:t.y+s/c*(c-2)}}}if(c<=9){e.style.display=`none`;return}return e.style.display=``,e.style.width=c-3+`px`,e.style.transform=`translate(`+t.x+`px,`+t.y+`px) rotate(`+Math.atan2(s,o)+`rad)`,{a:{x:t.x,y:t.y},b:{x:t.x+o/c*(c-3),y:t.y+s/c*(c-3)}}},a=t/(2*Math.tan(U.fov*Math.PI/360)),o=null;{let e=J.get(G())?.group;if(e){let t=r(e.position),n=-e.position.clone().applyMatrix4(U.matrixWorldInverse).z,i=e.scale.x;n>i&&t.z>=-1&&t.z<=1&&(o={x:t.x,y:t.y,radius:i*a/Math.sqrt(n*n-i*i)})}o&&(B.earthScreen={...o},e.visible||(o=null))}let s=e=>!!(o&&e&&m(o,e.a,e.b)<o.radius+2),c=e=>{if(!o||!e)return!1;let t=Math.max(e.left-o.x,0,o.x-e.right),n=Math.max(e.top-o.y,0,o.y-e.bottom);return t*t+n*n<(o.radius+1)**2},l=(e,t)=>{e.style.display=`none`,t&&(t.style.display=`none`),R&&(e.dataset.dropReason=`globe`)};for(let e of Z){if(e.node!==Q&&e.node.style.display!==`none`&&c(Xi(e.node))){l(e.node,e.leader);continue}if(!e.leader)continue;let t=e.season?.anchor??e.markerAnchor,n=e.leaderOn&&t?Xi(e.node):null;if(!n){e.leader.style.display=`none`;continue}let a=r(t.clone().add(X.position));if(a.z<-1||a.z>1){e.leader.style.display=`none`;continue}s(i(e.leader,a,n))&&l(e.node,e.leader)}for(let[e,t]of Cr){if(t.node.style.display!==`none`&&c(Xi(t.node))){l(t.node,t.leader);continue}let n=t.leaderOn?Xi(t.node):null,o=J.get(e)?.group;if(!n||!o?.visible){t.leader.style.display=`none`;continue}let u=r(o.position);if(u.z<-1||u.z>1){t.leader.style.display=`none`;continue}let d=Math.max(1e-9,o.position.distanceTo(U.position)),f=i(t.leader,u,n,o.scale.x*a/d);e!==G()&&s(f)&&l(t.node,t.leader)}}function Qi(){let e=b.clientWidth,t=b.clientHeight,n=K(W(G(),B.date),B.calendarOuter).project(U),r=K(W(G(),B.date+z),B.calendarOuter).project(U),i=(r.x-n.x)*e/2,a=(r.y-n.y)*t/2,o=Math.hypot(i,a)||1,s=18*Math.abs(i)/o+14*Math.abs(a)/o+4;return o>=s?1:[2,5,10,15].find(e=>o*e>=s)||15}function $i(){let e=b.clientHeight/(2*Math.tan(U.fov*q/2));return W(G(),B.date+z).distanceTo(W(G(),B.date))*e/B.cameraDistance}let ea=!1,ta=()=>B.unit===`Year`||B.unit===`Month`&&G()===`earth`&&(ea||B.zoom<Ui&&$i()<21);function na(){return B.weeksInboard?[-B.calendarSpacing*.15,-B.calendarSpacing*.55]:[B.calendarDayTip+B.calendarSpacing*.5,B.calendarOuter-B.calendarSpacing*.08]}function ra(e,t,n,r,i,a,o){if(!e.live)return e.distance;o.copy(K(W(G(),t),e.live.from)).project(U);let s=Math.hypot(n-(o.x*.5+.5)*i,r-(-o.y*.5+.5)*a);return Math.min(e.live.cap??1/0,e.live.k*s+e.live.pad)}function ia(e,t,n){let r=e=>{let r=e.clone().project(U);return{x:(r.x*.5+.5)*t,y:(.5-r.y*.5)*n,z:r.z}},i=W(G(),e.time),a=r(i),o=r(K(i,B.calendarOuter)),s=o.x-a.x,c=o.y-a.y,l=Math.hypot(s,c);if(l<1e-6)return null;s/=l,c/=l;let u=e.distance;if(e.live){let t=r(K(i,e.live.from));u=Math.min(e.live.cap??1/0,e.live.k*Math.hypot(o.x-t.x,o.y-t.y)+e.live.pad)}return{x:o.x+e.sign*s*u,y:o.y+e.sign*c*u,z:o.z}}let aa=e=>e.dataset.solarLabel===`tick`;function oa(e,t,n){let r={Minute:1e3,Hour:6e4,Day:18e5,Month:z/3,Year:z}[B.unit]??z,i=e=>{let r=e.clone().project(U);return{x:(r.x*.5+.5)*t,y:(.5-r.y*.5)*n}},a=W(G(),e),o=i(W(G(),e-r)),s=i(W(G(),e+r)),c=i(a),l=i(a.clone().addScaledVector(nn(e,a),B.cameraDistance*.025)),u=Math.hypot(s.x-o.x,s.y-o.y)||1,d=(o.y-s.y)/u,f=(s.x-o.x)/u;return d*(l.x-c.x)+f*(l.y-c.y)<0&&(d=-d,f=-f),{x:d,y:f}}function sa(e,n,r=[]){let i=b.clientWidth,a=B.idealCenter.top+6,o=B.idealCenter.bottom-6,s=B.earthScreen,c=B.handScreen,l=Pi()??{x:i/2,y:B.idealCenter.y},u=e=>!s||Math.hypot(Math.max(e.left-s.x,0,s.x-e.right),Math.max(e.top-s.y,0,s.y-e.bottom))>=s.radius+6,d=e=>{if(!c)return!0;let t=Math.hypot(c.endX-c.x,c.endY-c.y),n=Math.max(2,Math.ceil(t/5));for(let t=0;t<=n;t++){let r=c.x+(c.endX-c.x)*t/n,i=c.y+(c.endY-c.y)*t/n;if(r>e.left-8&&r<e.right+8&&i>e.top-8&&i<e.bottom+8)return!1}return!0},f=(e,t)=>t.left<e.right+2&&e.left<t.right+2&&t.top<e.bottom+2&&e.top<t.bottom+2,p=null,m=e=>!Ai.some(n=>t(n.a,n.b,{x:e.left,y:e.top,w:e.right-e.left,h:e.bottom-e.top},n.pad+3));for(let[t,s]of[[!0,!0],[!1,!0],[!0,!1],[!1,!1]]){for(let c=a;c+n<=o;c+=8)for(let a=8;a+e<=i-8;a+=8){let i={left:a,right:a+e,top:c,bottom:c+n};if(!u(i)||!d(i)||t&&r.some(e=>f(i,e))||s&&!m(i))continue;let o=Math.hypot((i.left+i.right)/2-l.x,(i.top+i.bottom)/2-l.y);(!p||o<p.d)&&(p={d:o,left:a,y:c+n/2})}if(p)return p}return null}function ca(e){let t=b.clientWidth,n=b.clientHeight,r=new x,i=B.idealCenter.top+6,a=B.idealCenter.bottom-6,o=[],s={month:0,season:1,special:1,planet:2,tick:4},c=(e,i)=>{if(e.style.display===`none`)return;let a=e.__rec;if(!a){e.style.display=`none`;return}let s,c,l,u;if(a.rim){let i=aa(e)?ia(a.rim,t,n):null;if(i){if(i.z<-1||i.z>1){e.style.display=`none`;return}s=l=i.x,c=u=i.y}else{if(r.copy(K(W(G(),a.rim.time),B.calendarOuter)).project(U),r.z<-1||r.z>1){e.style.display=`none`;return}let i=oa(a.rim.time,t,n);l=(r.x*.5+.5)*t,u=(-r.y*.5+.5)*n;let o=ra(a.rim,a.rim.time,l,u,t,n,r);s=l+a.rim.sign*i.x*o-i.y*a.rim.slide,c=u+a.rim.sign*i.y*o+i.x*a.rim.slide}}else if(a.lane){let i=W(G(),a.lane.time),[o,d]=na();if(r.copy(i).project(U),r.z<-1||r.z>1){e.style.display=`none`;return}l=(r.x*.5+.5)*t,u=(-r.y*.5+.5)*n,r.copy(K(i,o)).project(U);let f=(r.x*.5+.5)*t,p=(-r.y*.5+.5)*n;r.copy(K(i,d)).project(U),s=an(f,(r.x*.5+.5)*t,a.lane.ratio),c=an(p,(-r.y*.5+.5)*n,a.lane.ratio)}else{let i=e.dataset.planet?J.get(e.dataset.planet).group:null;if(i&&!i.visible){e.style.display=`none`;return}if(r.copy(i?i.position:a.world).project(U),r.z<-1||r.z>1){e.style.display=`none`;return}l=(r.x*.5+.5)*t,u=(-r.y*.5+.5)*n,s=l+a.dx,c=u+a.dy}let d=a.kind===`clock`?s:s-a.width/2;o.push({node:e,r:a,x:s,y:c,ax:l,ay:u,rank:i,rect:{left:d,right:d+a.width,top:c-a.height/2,bottom:c+a.height/2}})};for(let e of Z)c(e.node,e.node.classList.contains(`solar-week`)?3:s[e.role]??4);for(let{node:e}of Cr.values())c(e,2);let l=[];e&&Q.style.display!==`none`&&l.push(e),o.sort((e,t)=>e.rank-t.rank);let u=0;for(let e of o){let{rect:n}=e;if(n.left<4||n.right>t-4||n.top<i||n.bottom>a||l.some(e=>e.left<n.right+2&&n.left<e.right+2&&e.top<n.bottom+2&&n.top<e.bottom+2)){e.node.style.display=`none`;continue}l.push(n),u++;let{x:r,y:o,r:s}=e;Ji(e.node,r,o,e.ax,e.ay,s.kind,s.width,s.height)}return u<Math.ceil(Li*.6)&&(Ri=!0),u}let la=!1,ua=0;function da(){let e=()=>B.unit===`Month`&&G()===`earth`,t=zi;if(Math.abs(B.zoom-ua)>.02&&(la=!1,Ri=!0),ea=la&&e(),pa(),zi===t){la=ea;return}if(ua=B.zoom,!e()){la=ea=!1;return}ea&&(ea=!1,Ri=!0,pa()),!B.weeksInboard&&fa()&&(ea=!0,Ri=!0,pa()),la=ea}function fa(){let e=b.clientWidth,t=b.clientHeight,n=B.idealCenter.top+40,r=B.idealCenter.bottom-40;for(let i of Z){if(!i.node.classList.contains(`solar-day-number`)||!i.tick)continue;let a=K(W(G(),i.tick.time),B.calendarDayTip).project(U);if(a.z<-1||a.z>1)continue;let o=(a.x*.5+.5)*e,s=(.5-a.y*.5)*t;if(o<60||o>e-60||s<n||s>r||ii(i.tick.time,e,t)<.15||i.node.style.display!==`none`)continue;let c=B.earthScreen,l=B.handScreen;if(!(c&&Math.hypot(o-c.x,s-c.y)<c.radius+46)&&!(l&&Math.hypot(o-l.endX,s-l.endY)<40))return R&&(B.dayIncomplete={text:i.node.textContent,x:o,y:s,reason:i.node.dataset.dropReason??null}),!0}return!1}function pa(){let e=Ii>Math.max(4,Z.length*.4)||Ri;if(Ir>=3&&!e&&!Fi&&performance.now()-zi<450){B.unit!==`System`&&!Lt&&Di([`Day`,`Hour`,`Minute`].includes(B.unit));{let e={Month:`Days + Hours`,Day:`Hours`,Hour:`Minutes`,Minute:`Seconds`}[B.unit];Ei.textContent!==(e||``)&&(Ei.textContent=e||``),Ei.style.display=e?``:`none`}let e=Pi(),t=null;if(Oi&&e&&Q.style.display!==`none`){Q.style.visibility=`visible`;let n=b.clientWidth,r=b.clientHeight,{width:i,height:a}=Oi,o,s;if(B.badgeMode===`free`){let e=sa(i,a);o=e?e.left:8,s=e?e.y:B.idealCenter.y}else{let t=oa(B.date,n,r),c=[`Day`,`Hour`,`Minute`].includes(B.unit),l=c?B.unit===`Day`?100:54:-1/0,u=c?84:38,d=B.idealCenter.top+6,f=B.idealCenter.bottom-6,p=r=>Mi(e,t,u+r,n),m=Ni(ji,B.badgeExtra).find(r=>{let o=p(r),s=o.x,c=o.x+i,u=o.y-a/2,m=o.y+a/2;return s>=8&&c<=n-8&&u>=d&&m<=f&&Math.min(...[[s,u],[c,u],[s,m],[c,m]].map(([n,r])=>(n-e.x)*t.x+(r-e.y)*t.y))>=l})??B.badgeExtra??0;B.badgeExtra=m,{x:o,y:s}=p(m)}Ji(Q,o,s,e.x,e.y,`clock`,i,a),t={left:o,right:o+i,top:s-a/2,bottom:s+a/2}}if((B.unit===`Month`&&ta()!==B.weeksInboard?-1:ca(t))>=Math.max(1,Math.ceil(Li*.6))||B.unit===`System`)return}zi=performance.now(),H.labelPlaces=(H.labelPlaces||0)+1,Bi=null,Ii=0,Ri=!1;for(let e of Z)e.leaderOn=!1;for(let e of Cr.values())e.leaderOn=!1;k.style.visibility=``,Q.style.visibility=``;let r=new x,i=b.clientWidth,a=b.clientHeight,o=[],s=e=>{let t=e.clone().project(U);return{x:(t.x*.5+.5)*i,y:(.5-t.y*.5)*a,z:t.z}},c=[];function l(e,t,n,r,o=!1,s=!1,l=!1,u=!1){let d=-U.near*1.001,f=new x,p=new x;for(let m=0;m<e.length-1;m+=r){if(f.copy(e[m]).add(n).applyMatrix4(U.matrixWorldInverse),p.copy(e[m+1]).add(n).applyMatrix4(U.matrixWorldInverse),f.z>d&&p.z>d)continue;f.z>d&&f.lerp(p,(d-f.z)/(p.z-f.z)),p.z>d&&p.lerp(f,(d-p.z)/(f.z-p.z)),f.applyMatrix4(U.projectionMatrix),p.applyMatrix4(U.projectionMatrix);let r={x:(f.x*.5+.5)*i,y:(.5-f.y*.5)*a},h={x:(p.x*.5+.5)*i,y:(.5-p.y*.5)*a},g=l?t/2+4:.65+t/2,_=Math.min(r.x,h.x)-g,v=Math.max(r.x,h.x)+g,y=Math.min(r.y,h.y)-g,b=Math.max(r.y,h.y)+g;_>i||v<0||y>a||b<0||c.push({a:r,b:h,pad:g,left:_,right:v,top:y,bottom:b,calendarInk:o,dayRuler:s,handInk:l,tickInk:u})}}for(let e of[ar,X,Y])if(e.visible)for(let t of e.children){if(!t.visible)continue;let n=t.userData.centerlines,r=e===Y||e===X&&t.userData.kind!==`band-rail`;n?l(n,t.userData.baseWidth,e.position,2,!0,!0,!1,r):t.userData.polyline&&l(t.userData.polyline,1,e.position,1,!0)}Ai=c.filter(e=>e.tickInk);let u=new x;for(let e of[xi,Si])e.visible&&l(e.userData.centerlines,e.userData.baseWidth,u,2,!1,!1,!0);for(let e of[yi,bi])if(e.visible){let t=s(e.position),n=B.todayRadius+14;o.push({left:t.x-n,right:t.x+n,top:t.y-n,bottom:t.y+n,dot:!0})}let d=J.get(G()).group.position.clone(),f=d.clone().project(U),p=(f.x*.5+.5)*i,h=(-f.y*.5+.5)*a,g=Math.max(1e-12,-d.clone().applyMatrix4(U.matrixWorldInverse).z),_=J.get(G()).group,v=_.scale.x,y=v*(a/(2*Math.tan(U.fov*q/2)))/Math.sqrt(Math.max(1e-24,g**2-v**2)),S=1/0,C=null;for(let e of c){if(!e.dayRuler)continue;let t=m({x:p,y:h},e.a,e.b)-e.pad;t<S&&(S=t,C=e)}B.earthScreen={x:p,y:h,radius:y};let w=_.visible&&g>v;R&&(B.earthInkGap=S-y,B.earthInkSeg=C&&{a:{...C.a},b:{...C.b},pad:C.pad,tick:!!C.tickInk,cal:!!C.calendarInk});let T=Math.max(y,9)+4,ee=X.children.filter(e=>e.userData.outerMarker).map(e=>{let t=e.position.clone().add(X.position).project(U);return{time:e.userData.outerMarker.time,x:(t.x*.5+.5)*i,y:(-t.y*.5+.5)*a}}),E=(e,t,n)=>{let r=1/0,i=1/0;for(let a of ee){let o=Math.hypot(a.x-e,a.y-t);Math.abs(a.time-n)<1?o<r&&(r=o):o<i&&(i=o)}return r<=i+2};for(let[e,{x:t,y:n}]of oi(i,a)){let r=e.kind===`event`?10:6;o.push({left:t-r,right:t+r,top:n-r,bottom:n+r})}let te=B.idealCenter.top+6,D=B.idealCenter.bottom-6,O=!1,A=(()=>{if(![`Year`,`Month`].includes(B.unit)||B.calendarOuter==null)return null;let e=+new Date(new Date(B.date).getFullYear(),0,1),t=+new Date(new Date(B.date).getFullYear()+1,0,1),[n,r]=B.unit===`Year`?[e,t]:vt(B.unit,B.date,B.zoom),i=B.unit===`Year`?240:120,a=[];for(let e=0;e<i;e++){let t=n+(r-n)*(e+.5)/i,o=W(G(),t),c=s(K(o,B.calendarOuter)),l=s(o);a.push({time:t,x:c.x,y:c.y,ix:l.x,iy:l.y,ok:c.z>=-1&&c.z<=1})}return{samples:a,closed:B.unit===`Year`,span:t-e}})(),ne=(e,t)=>{let n=null,r=1/0;for(let i of A.samples){if(!i.ok)continue;let a=(i.x-e)**2+(i.y-t)**2;a<r&&(r=a,n=i)}return n},j=(e,t)=>{if(!A.closed){let n=ne(e,t);return!n||(e-n.x)*(n.x-n.ix)+(t-n.y)*(n.y-n.iy)<0}let n=!1,r=A.samples;for(let i=0,a=r.length-1;i<r.length;a=i++){let o=r[i],s=r[a];o.y>t!=s.y>t&&e<(s.x-o.x)*(t-o.y)/(s.y-o.y)+o.x&&(n=!n)}return n},M=(e,t,n,r=30)=>{let i=ne(e,t);if(!i)return!1;let a=Math.abs(i.time-n);return A.closed&&(a=Math.min(a,Math.abs(A.span-a))),a<=r*z},re=(e,r,i)=>{let a=Math.hypot(r.x-e.x,r.y-e.y);if(a<=9)return!0;let s={x:e.x+(r.x-e.x)*6/a,y:e.y+(r.y-e.y)*6/a},l=Math.min(s.x,r.x),u=Math.max(s.x,r.x),d=Math.min(s.y,r.y),f=Math.max(s.y,r.y);for(let e of c)if(!(e.right<l-3||e.left>u+3||e.bottom<d-3||e.top>f+3)&&(e.leader||e.tickInk||e.calendarInk||e.handInk)&&n(s,r,e.a,e.b)<e.pad+1)return!1;return!o.some(n=>n.node!==i&&t(e,r,{x:n.left-2,y:n.top-2,w:n.right-n.left+4,h:n.bottom-n.top+4},1.5))},N=(e,t,n,r)=>{if(!A)return!0;let i={x:Math.max(e.left,Math.min(e.right,t.x)),y:Math.max(e.top,Math.min(e.bottom,t.y))};if(Math.hypot(i.x-t.x,i.y-t.y)>84)return!1;let a=(e.left+e.right)/2,o=(e.top+e.bottom)/2;return!M(a,o,n)||j(a,o)?!1:re(t,i,r)},ie=e=>{let t=e.className+`:`+e.textContent,n=Sr.get(e);if(n?.key!==t){let r=e.style.display;e.style.display=``;let i=e.getBoundingClientRect();e.style.display=r,n={key:t,width:i.width+3,height:i.height+1},Sr.set(e,n)}return n},P=(e,t,n)=>{let{width:r,height:i}=ie(e);return{left:t-r/2,right:t+r/2,top:n-i/2,bottom:n+i/2}},ae=(e,t,n,r,i)=>{let a=o.length,s=I(e,t,0,!1,!1,n);return s&&!N(s,r,i,e)?(o.length=a,e.style.display=`none`,null):s||null},F=null,oe=(e,t)=>c.push({a:{...e},b:{...t},pad:1.5,left:Math.min(e.x,t.x)-1.5,right:Math.max(e.x,t.x)+1.5,top:Math.min(e.y,t.y)-1.5,bottom:Math.max(e.y,t.y)+1.5,calendarInk:!1,dayRuler:!1,handInk:!1,tickInk:!0,leader:!0}),se=(e,n)=>{if(!F)return!1;let r={x:Math.max(e.left,Math.min(e.right,F.x)),y:Math.max(e.top,Math.min(e.bottom,F.y))};if(Math.hypot(r.x-F.x,r.y-F.y)<=9)return!1;let i={x:(e.left+e.right)/2,y:(e.top+e.bottom)/2},a={x:p,y:h};return w&&(m(a,F,r)<y+3||m(a,F,i)<y+3)?!0:o.some(e=>(e.node&&e.node!==n||e.body)&&!(F.x>=e.left&&F.x<=e.right&&F.y>=e.top&&F.y<=e.bottom)&&t(F,r,{x:e.left,y:e.top,w:e.right-e.left,h:e.bottom-e.top},1))},I=(e,n,l=0,u=!1,d=!0,f=null,m=!1)=>{if(Ir&&e.dataset.poolKey&&H.drawn-e.lastVisibleSolarFrame===2)return e.style.display=`none`,!1;r.copy(n).project(U);let g=(r.x*.5+.5)*i,_=(-r.y*.5+.5)*a,v=f?.x??g,y=f?.y??_-l,b=e===Q,x=e.className+`:`+(b?wi.textContent.length+`-`+Ti.textContent:e.textContent),S=Sr.get(e);if(S?.key!==x){e.style.display=``;let t=e.getBoundingClientRect();S={key:x,width:t.width+3,height:t.height+1},Sr.set(e,S)}let{width:C,height:w}=S,ee=[`month`,`season`,`special`].includes(e.dataset.solarLabel),E=[[v,y]];if(!u&&d)for(let[e,t]of[[0,-18],[0,18],[-18,0],[18,0],[-18,-18],[18,-18],[-18,18],[18,18],[0,-42],[0,42],[-42,0],[42,0],[-36,-36],[36,-36],[-36,36],[36,36]])E.push([v+e,y+t]);if(e.dataset.solarLabel===`season`&&d){let e=Math.min(i-8-C/2,Math.max(8+C/2,v));for(let t of[-10,10,-16,16,-24,24,-32,32,-44,44,-60,60,-82,82])for(let n of[0,-12,12,-24,24,-36,36,-48,48,-60,60,-72,72,-84,84])E.push([e+n,y+t])}if(b){let e=Math.min(i-8-C,Math.max(8,v));for(let t of[-10,10,-16,16,-24,24,-32,32,-44,44,-60,60,-82,82])for(let n of[0,-12,12,-24,24,-36,36,-48,48,-60,60,-72,72,-84,84])E.push([e+n,y+t])}if(e.dataset.solarLabel===`special`&&d&&B.unit===`Year`&&i<=600){let e=y>=s(en()).y?1:-1;for(let t of[48,64,82,104,128])for(let n of[0,-18,18,-36,36,-54,54,-72,72])E.push([v+n,y+e*t])}if(u){let e=Math.min(i-8-C/2,Math.max(8+C/2,v)),t=Math.min(D-w/2,Math.max(te+w/2,y));for(let n of[0,-9,9,-18,18,-27,27,-36,36])for(let r of[0,-6,6,-12,12,-18,18,-24,24])E.push([e+r,t+n])}let k=`bounds`,A=null;if(e.dataset.solarLabel===`tick`){let e=o.find(e=>e.node===Q);if(e){let t=v-C/2,n=v+C/2,r=y-w/2,i=y+w/2;Math.max(0,e.left-n,t-e.right)<3&&Math.max(0,e.top-i,r-e.bottom)<3&&(B.badgeDodges=(B.badgeDodges||0)+1)}}for(let a of e.dataset.solarLabel===`tick`?[!1,!0]:[!1])for(let[s,l]of E){let d=b?{left:s,right:s+C,top:l-w/2,bottom:l+w/2}:{left:s-C/2,right:s+C/2,top:l-w/2,bottom:l+w/2};if(b&&ki){let{line:e,n:t,min:n}=ki;if(Math.min(...[[d.left,d.top],[d.right,d.top],[d.left,d.bottom],[d.right,d.bottom]].map(([n,r])=>(n-e.x)*t.x+(r-e.y)*t.y))<n)continue}let f=e.dataset.solarLabel===`tick`,v=f||e.dataset.solarLabel===`month`,y=o.some(t=>{if(t.dot&&f&&e.dataset.handFree===`1`||t.body&&(v&&!(O&&e.dataset.solarLabel===`month`)||b||t.planet===e.dataset.planet))return!1;let n=Math.max(0,t.left-d.right,d.left-t.right),r=Math.max(0,t.top-d.bottom,d.top-t.bottom),i=n<3&&r<3||ee&&t.outerCaption&&Math.hypot(n,r)<10;return i&&!A&&(A=t),i}),x=Math.max(d.left-p,0,p-d.right),S=Math.max(d.top-h,0,h-d.bottom),E=e.dataset.planet?!0:x*x+S*S>=T*T,ne=d.left<8||d.right>i-8||d.top<te||d.bottom>D;if(y||!E||ne){k=y?`overlap`:E?`bounds`:`earth`;continue}if(se(d,e)){k=`leader`;continue}let j={x:d.left,y:d.top,w:C,h:w},M=c.find(n=>!(d.right<n.left||d.left>n.right||d.bottom<n.top||d.top>n.bottom)&&!(n.handInk&&f&&e.dataset.handFree!==`0`)&&!(n.leader&&e.dataset.solarLabel!==`season`&&e.dataset.solarLabel!==`special`&&e!==Q&&!e.dataset.planet)&&!(n.calendarInk&&(e.dataset.planet||m||a)&&!n.tickInk)&&t(n.a,n.b,j,n.pad)),re=!M,N=E&&re&&(u||r.z>=-1&&r.z<=1)&&d.left>=8&&d.right<=i-8&&d.top>=te&&d.bottom<=D&&!y;if(N||(k=re?`viewport`:`guides`,R&&M&&(e.dataset.blockSeg=JSON.stringify({a:M.a,b:M.b,pad:M.pad,ci:M.calendarInk,dr:M.dayRuler,hi:M.handInk}))),N){e.style.display=``,delete e.dataset.dropReason,delete e.dataset.blockSeg,o.push({...d,outerCaption:ee,node:e});let t=e.dataset.solarLabel===`month`?`month`:b?`clock`:`center`;return Ji(e,s,l,g,_,t,C,w),b&&(Bi=d),e.__rec={world:n.clone(),dx:s-g,dy:l-_,width:C,height:w,kind:t,rim:Vi&&{...Vi},lane:Hi&&{...Hi}},d}}return e.style.display=`none`,R&&(e.dataset.dropReason=k,A&&(e.dataset.blockRect=JSON.stringify({l:A.left|0,t:A.top|0,r:A.right|0,b:A.bottom|0,txt:A.node?.textContent||null}))),!1},ce=[],le={Minute:1e3,Hour:6e4,Day:18e5,Month:z/3,Year:z}[B.unit]??z;function ue(e){let t=W(G(),e),n=s(W(G(),e-le)),r=s(W(G(),e+le)),i=s(t),a=s(t.clone().addScaledVector(nn(e,t),B.cameraDistance*.025)),o=Math.hypot(r.x-n.x,r.y-n.y)||1,c=(n.y-r.y)/o,l=(r.x-n.x)/o;return c*(a.x-i.x)+l*(a.y-i.y)<0&&(c=-c,l=-l),{x:c,y:l}}function de(e,t,n,r,o,c=!1,l=[0,-16,16,-32,32,-52,52],u=null){let d=s(n),f=ue(t),p={x:-f.y,y:f.x},m=aa(e.node);for(let[s,h]of o.entries())for(let o of m?[0]:l){Vi={time:t,sign:r,distance:h,slide:o,live:u?.[s]??null};let l=m?ia(Vi,i,a):null,g=I(e.node,n,0,!1,!1,l?{x:l.x,y:l.y}:{x:d.x+r*f.x*h+p.x*o,y:d.y+r*f.y*h+p.y*o},c);if(Vi=null,g)return g}return null}let fe=Ir>0,pe=e=>e.__shown===H.drawn-1;function me(e,t=null,n=!1,c=null){let l=e.__rec;if(!fe||!l||!pe(e))return null;let u=o.length,d=null;if(l.rim){let t=K(W(G(),l.rim.time),B.calendarOuter),o=s(t),c=ue(l.rim.time),u=ra(l.rim,l.rim.time,o.x,o.y,i,a,r);Vi={...l.rim};let f=aa(e)?ia(l.rim,i,a):null;d=I(e,t,0,!1,!1,f?{x:f.x,y:f.y}:{x:o.x+l.rim.sign*c.x*u-c.y*l.rim.slide,y:o.y+l.rim.sign*c.y*u+c.x*l.rim.slide},n),Vi=null}else if(l.lane){let[t,n]=na();d=xe(e,l.lane.time,l.lane.ratio,!1,t,n)}else{let r=t??l.world,i=s(r);d=I(e,r,0,!1,!1,{x:i.x+l.dx,y:i.y+l.dy},n)}return d&&c&&!c(d)&&(o.length=u,e.style.display=`none`,d=null),d||null}let he=(e,t)=>fe?Ni(e,t):e;function ge(e,t,n,r,i,a,o){let c=[];for(let t of i)for(let i of a){let a=n.x+r.x*t-r.y*i,s=n.y+r.y*t+r.x*i;N(P(e,a,s),n,o,e)&&c.push([a,s])}let l=e.__rec;if(fe&&l&&pe(e)&&!l.rim&&!l.lane){let e=s(l.world),t=e.x+l.dx,n=e.y+l.dy;c.sort((e,r)=>Math.hypot(e[0]-t,e[1]-n)-Math.hypot(r[0]-t,r[1]-n))}for(let[n,r]of c){if(!E(n,r,o))continue;let i=I(e,t,0,!1,!1,{x:n,y:r});if(i)return i}return null}function _e(e,r,l,u){let d=Sr.get(e);if(!d)return null;let f=d.width/2,p=d.height/2,m=[],h=8+f+.5,g=i-8-f-.5,_=te+p+.5,v=D-p-.5,y=s(new x),b=Math.max(1e-30,U.position.length()),S=2.7*Nn.scale.x*a/(2*Math.tan(U.fov*Math.PI/360)*b)+4,C=o.filter(e=>e.dot).map(e=>{let t=Math.max(3,(e.right-e.left)/2-11);return{x:(e.left+e.right)/2-t,y:(e.top+e.bottom)/2-t,w:2*t,h:2*t}}),w=c.filter(e=>e.handInk);for(let r=Math.max(_,l.y-84);r<=Math.min(v,l.y+84);r+=6)for(let i=Math.max(h,l.x-84);i<=Math.min(g,l.x+84);i+=6){let a={left:i-f,right:i+f,top:r-p,bottom:r+p},s={x:Math.max(a.left,Math.min(a.right,l.x)),y:Math.max(a.top,Math.min(a.bottom,l.y))},c=Math.hypot(s.x-l.x,s.y-l.y);if(c<12||c>84||Math.hypot(Math.max(0,a.left-y.x,y.x-a.right),Math.max(0,a.top-y.y,y.y-a.bottom))<S||o.some(e=>{let t=Math.max(0,e.left-a.right,a.left-e.right),n=Math.max(0,e.top-a.bottom,a.top-e.bottom);return t<3&&n<3||e.outerCaption&&Math.hypot(t,n)<10})||se(a,e)||o.some(n=>n.node&&n.node!==e&&t(l,s,{x:n.left,y:n.top,w:n.right-n.left,h:n.bottom-n.top},3)))continue;let d={x:l.x+(s.x-l.x)*10/c,y:l.y+(s.y-l.y)*10/c};if(C.some(e=>t(d,s,e,1))||w.some(e=>n(d,s,e.a,e.b)<e.pad+1)||!N(a,l,+e.dataset.markerTime,e))continue;let h=Math.acos(Math.max(-1,Math.min(1,((i-l.x)*u.x+(r-l.y)*u.y)/(Math.hypot(i-l.x,r-l.y)||1))))/q;m.push([i,r,c+h*.45+Math.max(0,h-90)*1.6])}let T=e.__rec;if(fe&&T&&pe(e)&&!T.rim&&!T.lane){let e=s(T.world),t=e.x+T.dx,n=e.y+T.dy;m.sort((e,r)=>Math.hypot(e[0]-t,e[1]-n)-Math.hypot(r[0]-t,r[1]-n))}else m.sort((e,t)=>e[2]-t[2]);let ee=0;for(let[t,n]of m){if(++ee>400)break;let i=I(e,r,0,!1,!1,{x:t,y:n});if(i)return R&&(e.dataset.clearSpot=`1`),i}return null}let ve=(e,t)=>{let n=W(G(),t),r=s(K(n,B.calendarDayTip)),i=s(K(n,B.calendarOuter)),a=Math.hypot(i.x-r.x,i.y-r.y),o=K(n,B.calendarOuter);if(a>=22){let n=[.5,.55,.68,.42],c=de(e,t,o,-1,n.map(e=>Math.min(92,Math.round(a*e))),!0,void 0,n.map(e=>({from:B.calendarDayTip,k:e,pad:0,cap:92})));if(c)return R&&(e.node.dataset.monthAnchor=JSON.stringify({inner:r,outer:i,n:[(i.x-r.x)/a,(i.y-r.y)/a],c:s(en()),p:[(c.left+c.right)/2,(c.top+c.bottom)/2]})),!0}return R&&delete e.node.dataset.monthAnchor,!!de(e,t,o,1,[14,26,40])};Q.style.display=`none`,Ei.style.display=`none`;let ye=[`Day`,`Hour`,`Minute`].includes(B.unit);function be(){if(B.unit===`System`||!B.focusLabelAnchor||Lt)return;Di(ye);let e={Month:`Days + Hours`,Day:`Hours`,Hour:`Minutes`,Minute:`Seconds`}[B.unit];Ei.textContent=e||``,Ei.style.display=e?``:`none`;let t=s(B.focusLabelAnchor),n=ue(B.date);ki=[`Minute`,`Hour`,`Day`].includes(B.unit)?{line:t,n,min:B.unit===`Day`?100:54}:null;let r=ye?84:38,a=pe(Q);for(let e of he(ji.slice(0,8),a?B.badgeExtra:null))if(I(Q,B.focusLabelAnchor,0,!1,!1,Mi(t,n,r+e,i))){B.badgeExtra=e;break}if(Q.style.display===`none`)for(let e of he(ji.slice(8),a?B.badgeExtra:null)){if(!ki)break;if(I(Q,B.focusLabelAnchor,0,!1,!1,Mi(t,n,r+e,i))){B.badgeExtra=e;break}}if(ki=null,Q.classList.remove(`on-earth`),B.badgeMode=Q.style.display===`none`?`free`:`outside`,Q.style.display===`none`){Q.style.display=``;let e=Sr.get(Q)??{width:Q.offsetWidth+3,height:Q.offsetHeight+1},t=sa(e.width,e.height,o)??{left:8,y:B.idealCenter.y},n=t.left,r=t.y,i=Pi()??{x:p,y:h};Ji(Q,n,r,i.x,i.y,`clock`,e.width,e.height),Bi={left:n,right:n+e.width,top:r-e.height/2,bottom:r+e.height/2},o.push({...Bi,node:Q}),Q.__rec={world:B.focusLabelAnchor.clone(),dx:n-i.x,dy:r-i.y,width:e.width,height:e.height,kind:`clock`}}R&&(B.badgeRect=Bi&&{...Bi});let c=Pi();Oi=c&&Bi&&{...c,left:Bi.left,middle:(Bi.top+Bi.bottom)/2,width:Bi.right-Bi.left,height:Bi.bottom-Bi.top}}let xe=(e,t,n,r=!0,i=B.calendarDayTip,a=B.calendarOuter)=>{let o=W(G(),t),c=s(K(o,i)),l=s(K(o,a)),u={x:an(c.x,l.x,n),y:an(c.y,l.y,n)};Hi={time:t,ratio:n};let d=I(e,o,0,!1,!1,u,r);return Hi=null,d&&R&&(e.dataset.rulerAnchors=JSON.stringify({inner:c,outer:l})),d};{let e=(e,t,n=null)=>{let r=s(e);if(r.z<-1||r.z>1)return;let i=Math.max(1e-30,e.distanceTo(U.position)),c=t*a/(2*Math.tan(U.fov*Math.PI/360)*i)+3;o.push({left:r.x-c,right:r.x+c,top:r.y-c,bottom:r.y+c,body:!0,planet:n})};Nn.visible!==!1&&e(new x,Nn.scale.x);for(let[t,{group:n}]of J)n.visible&&t!==G()&&e(n.position,n.scale.x*(t===`saturn`?2.2:1),t);rr.visible&&e(rr.position,rr.scale.x);{let t=J.get(G())?.group;t?.visible&&e(t.position,t.scale.x,G())}}be();let Se=new Set;if(B.unit===`Year`&&i<=360)for(let e of Z.filter(e=>e.role===`special`)){let t=e.worldPos.clone().add(X.position);(me(e.node)||I(e.node,t,0,e.essential,!0))&&Se.add(e)}let Ce=Z.filter(e=>e.role===`season`);for(let e of[...Z.filter(e=>e.role===`month`),...Ce.filter(e=>!e.season?.apsis),...Ce.filter(e=>e.season?.apsis)])if(e.month){let{start:t,end:n,span:r}=e.month;if(me(e.node,null,e.node.__rec?.rim?.sign<0))continue;e.node.style.display=`none`;let i=(t+n)/2,a=[i,...[.12,.25,.38,-.12,-.25,-.38].map(e=>i+r*e),B.date,B.date-z,B.date+z,B.date-2*z,B.date+2*z],o=fe&&pe(e.node)?e.node.__rec?.rim?.time:null;o!=null&&a.sort((e,t)=>Math.abs(e-o)-Math.abs(t-o));for(let r of[!0,!1]){O=r;let i=!1;for(let r of a)if(ve(e,Math.max(t,Math.min(n-1,r)))){i=!0;break}if(O=!1,i)break}}else{let t=e.worldPos.clone().add(X.position);if(e.monthTime!==void 0){let n=s(t);if(n.x>=-10&&n.x<=i+10&&n.y>=-10&&n.y<=a+10){if(me(e.node,null,e.node.__rec?.rim?.sign<0))continue;e.node.style.display=`none`;let t=[0,.06,.11,.17,.22,.28,.33,.39,.44,-.06,-.11,-.17,-.22,-.28,-.33,-.39,-.44],n=fe&&pe(e.node)?e.node.__rec?.rim?.time:null;if(n!=null){let r=(n-e.monthTime)/e.monthDuration;t.sort((e,t)=>Math.abs(e-r)-Math.abs(t-r))}for(let n of[!0,!1]){O=n;let r=!1;for(let n of t)if(ve(e,e.monthTime+n*e.monthDuration)){r=!0;break}if(O=!1,r)break}}else e.node.style.display=`none`;continue}e.season&&(F=s(e.season.anchor.clone().add(X.position))),e.season&&delete e.node.dataset.clearSpot;let n=!e.season&&I(e.node,t,0,e.essential,!0);if(e.season&&B.unit===`Year`&&i<=360){let r=s(e.season.anchor.clone().add(X.position)),a=s(en());n=ae(e.node,t,{x:r.x>=a.x?i-42:42,y:r.y>=a.y?B.idealCenter.bottom-32:B.idealCenter.top+32},r,e.season.time)}if(!n&&e.season){let t=s(e.season.anchor.clone().add(X.position));n=me(e.node,null,!1,n=>N(n,t,e.season.time,e.node)&&E((n.left+n.right)/2,(n.top+n.bottom)/2,e.season.time))}if(!n&&e.season){let t=e.season.anchor.clone().add(X.position),r=s(t),i=s(en()),a=Math.hypot(r.x-i.x,r.y-i.y)||1,o={x:(r.x-i.x)/a,y:(r.y-i.y)/a};n=ge(e.node,t,r,o,mi,hi,e.season.time),!n&&!e.season.apsis&&B.unit===`Year`&&(n=_e(e.node,t,r,o))}if(F=null,!e.season||(e.leader.style.display=`none`,!n))continue;e.leaderOn=!0;let r=s(e.season.anchor.clone().add(X.position)),o=Math.max(n.left,Math.min(n.right,r.x)),c=Math.max(n.top,Math.min(n.bottom,r.y)),l=o-r.x,u=c-r.y,d=Math.hypot(l,u);d>9&&(e.leader.style.display=``,e.leader.style.width=d-3+`px`,e.leader.style.transform=`translate(`+r.x+`px,`+r.y+`px) rotate(`+Math.atan2(u,l)+`rad)`,ce.push({entry:e,origin:r,end:{x:o,y:c}}),oe(r,{x:o,y:c}))}let we=null,Te=null;{let e=s(new x);R&&(document.body.dataset.solarSunAnchor=JSON.stringify({x:e.x,y:e.y}));let r=new Map,l=o.length,u=0;for(let e of Cr.keys()){let t=J.get(e).group;if(!t.visible)continue;let n=t.position.clone().project(U),s=(n.x*.5+.5)*i,c=(-n.y*.5+.5)*a,l=Math.max(1e-9,t.position.distanceTo(U.position)),d=t.scale.x*a/(2*Math.tan(U.fov*Math.PI/360)*l)+2;r.set(e,{x:s,y:c}),o.push({left:s-d,right:s+d,top:c-d,bottom:c+d}),u++}{let t=Math.max(1e-9,U.position.length()),n=Nn.scale.x*a/(2*Math.tan(U.fov*Math.PI/360)*t)+2;o.push({left:e.x-n,right:e.x+n,top:e.y-n,bottom:e.y+n}),u++}we=(s,{node:l,leader:u})=>{if(!B.showPlanets||!ir.visible||!J.get(s).group.visible){l.style.display=`none`,u.style.display=`none`;return}let d=J.get(s).group.position.clone(),f=d.clone().project(U),g=(f.x*.5+.5)*i,_=(-f.y*.5+.5)*a,v=J.get(s).group.scale.x,b=Math.max(1e-9,d.distanceTo(U.position)),x=v*a/(2*Math.tan(U.fov*Math.PI/360)*b);R&&(l.dataset.planetAnchor=JSON.stringify({x:g,y:_}),l.dataset.planetRadius=String(x));let S={x:g-e.x,y:_-e.y},C=Math.hypot(S.x,S.y)||1;S.x/=C,S.y/=C;let T={x:-S.y,y:S.x},ee=[[S.x,S.y],[S.x*.71+T.x*.71,S.y*.71+T.y*.71],[S.x*.71-T.x*.71,S.y*.71-T.y*.71],[T.x,T.y],[-T.x,-T.y],[-S.x*.71+T.x*.71,-S.y*.71+T.y*.71],[-S.x*.71-T.x*.71,-S.y*.71-T.y*.71]],E=s===G()&&B.zoom>=.135,O=fe&&pe(l)&&l.__rec?{x:g+l.__rec.dx,y:_+l.__rec.dy}:null,k=(e,t,n,r,i,a,o)=>(E?Math.min(e-t,40)-n*.05-(r*S.x+i*S.y)*10:e-t-n*.05)-(O?Math.hypot(a-O.x,o-O.y)*(E?.5:.15):0),A=e=>Math.hypot(Math.max(e.left+1.5-g,0,g-e.right+1.5),Math.max(e.top+.5-_,0,_-e.bottom+.5))-x,ne=e=>{let t=Math.hypot(Math.max(e.left-g,0,g-e.right),Math.max(e.top-_,0,_-e.bottom));for(let[n,i]of r)if(n!==s&&Math.hypot(Math.max(e.left-i.x,0,i.x-e.right),Math.max(e.top-i.y,0,i.y-e.bottom))<=t)return!1;return!0},j=e=>{if(s===G()||!w)return!1;let t={x:(e.left+e.right)/2,y:(e.top+e.bottom)/2};return m({x:p,y:h},{x:g,y:_},t)<y+3},M=me(l,d,!1,e=>A(e)<=24&&ne(e)&&!j(e));M||(l.style.display=``);let re=l.getBoundingClientRect(),N=null;for(let e of M?[]:[4,10,16])for(let[t,n]of ee){let i=Math.abs(t)*re.width/2+Math.abs(n)*re.height/2,a=x+e+i,c=g+t*a,u=_+n*a,f=o.length,p=I(l,d,0,!1,!1,{x:c,y:u});if(o.length=f,!p)continue;if(A(p)>24||j(p)){l.style.display=`none`;continue}let m=1e9;for(let[e,t]of r){if(e===s)continue;let n=Math.max(p.left-t.x,0,t.x-p.right),r=Math.max(p.top-t.y,0,t.y-p.bottom);m=Math.min(m,Math.hypot(n,r))}let h=Math.hypot(Math.max(p.left-g,0,g-p.right),Math.max(p.top-_,0,_-p.bottom)),v=k(m,h,e,t,n,c,u);(!N||v>N.score)&&(N={score:v,cx:c,cy:u,pass:`tether`})}let ie=Math.hypot(Math.max(8-g,0,g-(i-8)),Math.max(te-_,0,_-D));if(!M&&!N&&ie<=26+x+re.height/2+re.width/4){let e=8+re.width/2+3,t=i-8-re.width/2-3,n=te+re.height/2+3,a=D-re.height/2-3;for(let i of[4,10,16,24,32,44]){for(let[c,u]of[...ee,[0,-1],[0,1],[-1,0],[1,0]]){let f=Math.abs(c)*re.width/2+Math.abs(u)*re.height/2,p=x+i+f,m=Math.min(t,Math.max(e,g+c*p)),h=Math.min(a,Math.max(n,_+u*p)),v=o.length,y=I(l,d,0,!1,!1,{x:m,y:h});if(o.length=v,!y)continue;let b=Math.max(y.left-g,0,g-y.right),S=Math.max(y.top-_,0,_-y.bottom);if(A(y)>24||j(y)){l.style.display=`none`;continue}let C=Math.hypot(b,S),w=1e9;for(let[e,t]of r){if(e===s)continue;let n=Math.max(y.left-t.x,0,t.x-y.right),r=Math.max(y.top-t.y,0,t.y-y.bottom);w=Math.min(w,Math.hypot(n,r))}let T=k(w,C,i,c,u,m,h);(!N||T>N.score)&&(N={score:T,cx:m,cy:h,pass:`clamp`})}if(N)break}}R&&(N||M)&&(l.dataset.placePass=M?`held`:N.pass);let P=M||(N?I(l,d,0,!1,!1,{x:N.cx,y:N.cy}):null);if(!P){l.style.display=`none`,u.style.display=`none`,R&&!N&&(l.dataset.dropReason=(l.dataset.dropReason||``)+` no-slot`);return}{let e=Math.hypot(Math.max(P.left-g,0,g-P.right),Math.max(P.top-_,0,_-P.bottom)),t=1e9;for(let[e,n]of r){if(e===s)continue;let r=Math.max(P.left-n.x,0,n.x-P.right),i=Math.max(P.top-n.y,0,n.y-P.bottom);t=Math.min(t,Math.hypot(r,i))}if(t<=e){o.pop(),l.style.display=`none`,u.style.display=`none`,R&&(l.dataset.dropReason=`conjunction`);return}}let ae=(P.left+P.right)/2,F=(P.top+P.bottom)/2,se=ae-g,ce=F-_,le=Math.hypot(se,ce)||1;if(Cr.get(s).leaderOn=!0,le>x+3){let e={x:g+se/le*x,y:_+ce/le*x},r={x:g+se/le*(le-2),y:_+ce/le*(le-2)};if(o.some(n=>n.node&&n.node!==l&&t(e,r,{x:n.left,y:n.top,w:n.right-n.left,h:n.bottom-n.top},.5))||c.some(t=>t.leader&&n(e,r,t.a,t.b)<t.pad+1)){o.pop(),l.style.display=`none`,u.style.display=`none`,Cr.get(s).leaderOn=!1,R&&(l.dataset.dropReason=`leader-cross`);return}u.style.display=``,u.style.width=Math.max(2,le-x-2)+`px`,u.style.transform=`translate(${e.x}px,${e.y}px) rotate(${Math.atan2(ce,se)}rad)`,oe(e,r),Cr.get(s).leaderSeg={a:e,b:r}}else u.style.display=`none`,Cr.get(s).leaderSeg=null};for(let[e,t]of Cr){if(e===G()&&B.zoom>=.135){Te=[e,t];continue}we(e,t)}o.splice(l,u)}let Ee=B.unit===`Month`?Qi():null;{let e=ta();if(e!==B.weeksInboard)for(let e of Z)e.node.classList.contains(`solar-week`)&&(e.node.__glide=null);B.weeksInboard=e}let De=Z.filter(e=>e.node.classList.contains(`solar-week`)),Oe=B.unit===`Month`&&B.zoom>=Ui&&!B.weeksInboard;if(Oe)for(let e of De)e.node.style.display=`none`;let ke=Oe?[]:De;if(ke.length){let e=o.length,[t,n]=na(),r=ke.filter(({tick:{time:e}})=>{let r=s(K(W(G(),e),an(t,n,.4)));return r.z>=-1&&r.z<=1&&r.x>=10&&r.x<=i-10&&r.y>=B.idealCenter.top+8&&r.y<=B.idealCenter.bottom-8}),a=e=>{let t=e.node.__rec?.lane;return t&&pe(e.node)?Math.round((t.time-e.tick.time)/z):null};for(let e of ke)e.node.style.display=`none`,e.node.__ownTime=e.tick.time;let c=B.unit===`Year`,l=c||B.weeksInboard?[0,1,2,3,4,5,6]:[0,1,2,3],u=r=>{for(let i of he([.3,.48,.66],B.weekRatio)){if(r.every(e=>he(l,a(e)).some(r=>xe(e.node,e.tick.time+r*z,i,!1,t,n))))return B.weekRatio=i,!0;for(let e of r)e.node.style.display=`none`;o.length=e}return!1};if(c)r.length===ke.length&&u(r);else if(!u(r)){let e=Date.UTC(1970,0,5),i=r.map(t=>{let n=new Date(t.tick.time);return{entry:t,ordinal:Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-e)/(7*z))}}),a=[2,3,4].flatMap(e=>Array.from({length:e},(t,n)=>e*10+n)),o=null;for(let e of he(a,B.weekThinning)){let t=Math.floor(e/10),n=e%10,r=i.filter(({ordinal:e})=>(e-n)%t===0).map(({entry:e})=>e);if(r.length>=3&&u(r)){o=e;break}}if(B.weekThinning=o,B.zoom>=.245&&!ke.some(e=>e.node.style.display!==`none`)){let e=r.filter(e=>Math.abs(e.tick.time-B.date)<=35*z);for(let r of e)for(let e of[.3,.48,.66])if(l.some(i=>xe(r.node,r.tick.time+i*z,e,!1,t,n)))break}}}let Ae=Z.filter(e=>e.role!==`month`&&e.role!==`season`);B.unit===`Month`&&Ae.sort((e,t)=>Number(t.role===`special`)-Number(e.role===`special`)||(e.tick&&t.tick?Math.abs(e.tick.time-B.date)-Math.abs(t.tick.time-B.date):0)),B.unit===`Day`&&Ae.sort((e,t)=>{let n=e=>e.role===`special`?2:e.tick&&new Date(e.tick.time).getHours()===0?1:0;return n(t)-n(e)});let je=(()=>{if(B.unit!==`Minute`&&B.unit!==`Hour`)return null;let e=B.unit===`Minute`,t=e?1e3:6e4,n=[];for(let e of Ae){if(!e.tick||e.role!==`tick`)continue;let r=s(W(G(),e.tick.time));if(r.x<0||r.x>i||r.y<0||r.y>a||ii(e.tick.time,i,a)<.15)continue;let o=s(W(G(),e.tick.time-t*2)),c=s(W(G(),e.tick.time+t*2));n.push(Math.hypot(o.x-c.x,o.y-c.y)/4)}if(!n.length)return null;n.sort((e,t)=>e-t);let r=n[n.length>>2];return[1,5,10,30,60].find(t=>r*t>=(e?19:61))??60})();for(let e of Ae){if(Se.has(e)||e.node.classList.contains(`solar-week`))continue;let t=e.role===`tick`?Y.position:X.position,n=e.worldPos.clone().add(t);if(e.tick&&(B.unit===`Minute`||B.unit===`Hour`||B.unit===`Day`)){let t=B.unit===`Minute`,n=t?1e3:B.unit===`Hour`?6e4:36e5,r=new Date(e.tick.time),i=t?r.getSeconds():B.unit===`Hour`?r.getMinutes():r.getHours();e.node.classList.toggle(`solar-second`,t);let a=s(W(G(),e.tick.time-n*2)),o=s(W(G(),e.tick.time+n*2)),c=t||B.unit===`Hour`?[1,5,10,30,60]:[1,6,12,24],l=i%(je??c.find(e=>Math.hypot(a.x-o.x,a.y-o.y)*e/4>=(t?19:B.unit===`Day`?12:61))??c.at(-1))===0||B.unit===`Day`&&i===12;if(!(t&&B.zoom>=.985&&je==null)&&!l){e.node.style.display=`none`;continue}}if(e.tick){let t=e.tick.time;if(B.unit!==`Year`){let n=ii(t,i,a);if(n<.15){e.node.style.display=`none`,R&&(e.node.dataset.dropReason=`band `+n.toFixed(2));continue}e.node.style.opacity=String((+e.node.dataset.baseOpacity||1)*Math.min(1,n*1.25))}let n=K(W(G(),t),B.calendarOuter);if(B.unit===`Month`){if(B.weeksInboard){e.node.style.display=`none`,R&&(e.node.dataset.dropReason=`week tier`);continue}if(Ee>1){let n=Ee,r=new Date(t).getDate();if(n===2?r%2==0:r!==1&&r%n){e.node.style.display=`none`;continue}}}let r=B.unit===`Day`&&new Date(t).getHours()===0;if(e.node.dataset.handFree=B.unit!==`Month`||new Date(t).toDateString()===new Date(B.date).toDateString()?`1`:`0`,B.unit===`Month`){let r=s(W(G(),t)),i=s(n);de(e,t,n,-1,[Math.hypot(i.x-r.x,i.y-r.y)+15],!1,[0],[{from:0,k:1,pad:15}])}else B.unit===`Minute`?de(e,t,n,1,[25],!1,[0]):r&&me(e.node)||de(e,t,n,1,r?[28,42,60,82]:[25],!1,[0])}else if(e.role===`special`){let t=null;if(B.unit===`Year`&&e.markerAnchor){e.leader&&(e.leader.style.display=`none`);let r=e.markerAnchor.clone().add(X.position),i=s(r),a=+e.node.dataset.markerTime,c=o.length;F=i,t=me(e.node,null,!1,t=>E((t.left+t.right)/2,(t.top+t.bottom)/2,a)&&N(t,i,a,e.node));let l=t?null:I(e.node,n,0,!1,!0);if(l&&(E((l.left+l.right)/2,(l.top+l.bottom)/2,a)&&N(l,i,a,e.node)?t=l:(e.node.style.display=`none`,o.length=c)),!t){let n=s(en()),o=Math.hypot(i.x-n.x,i.y-n.y)||1,c={x:(i.x-n.x)/o,y:(i.y-n.y)/o};t=ge(e.node,r,i,c,mi,hi,a)}if(F=null,t&&e.leader){e.leaderOn=!0;let n=Math.max(t.left,Math.min(t.right,i.x)),r=Math.max(t.top,Math.min(t.bottom,i.y)),a=n-i.x,o=r-i.y,s=Math.hypot(a,o);s>9&&(e.leader.style.display=``,e.leader.style.width=s-3+`px`,e.leader.style.transform=`translate(`+i.x+`px,`+i.y+`px) rotate(`+Math.atan2(o,a)+`rad)`,oe(i,{x:n,y:r}))}}else t=me(e.node)||I(e.node,n,0,!1,!0)}else I(e.node,n,0,!1,e.role===`special`)}Te&&we(...Te);for(let{entry:e,origin:n,end:r}of ce){let i=o.find(i=>i.node!==e.node&&t(n,r,{x:i.left-2,y:i.top-2,w:i.right-i.left+4,h:i.bottom-i.top+4},1));i&&(e.leader.style.display=`none`,e.leaderOn=!1,e.node.style.display=`none`,R&&(e.node.dataset.dropReason=`leader-crossed:`+(i.node?.textContent??(i.body?`body`:i.dot?`dot`:`?`))))}for(let[e,n]of Cr){let e=n.leaderSeg;e&&n.node.style.display!==`none`&&n.leader.style.display!==`none`&&o.some(r=>r.node&&r.node!==n.node&&t(e.a,e.b,{x:r.left,y:r.top,w:r.right-r.left,h:r.bottom-r.top},.5))&&(n.node.style.display=`none`,n.leader.style.display=`none`,n.leaderOn=!1,R&&(n.node.dataset.dropReason=`leader-crossed`))}if(R){let e=(e,t)=>Math.hypot(Math.max(e.left-t.x,0,t.x-e.right),Math.max(e.top-t.y,0,t.y-e.bottom));B.captionAnchors=Z.filter(e=>e.node.style.display!==`none`&&[`month`,`season`,`special`].includes(e.role)).map(t=>{let n=t.node.getBoundingClientRect(),r=k.getBoundingClientRect(),i={left:n.left-r.left,right:n.right-r.left,top:n.top-r.top,bottom:n.bottom-r.top},a=1/0;if(t.role===`month`){let n=t.month?.start??t.monthTime-t.monthDuration/2,r=t.month?.end??t.monthTime+t.monthDuration/2;for(let t=0;t<=16;t++)a=Math.min(a,e(i,s(K(W(G(),n+(r-n)*t/16),B.calendarOuter))))}else{let n=t.season?.anchor??t.markerAnchor;n&&(a=e(i,s(n.clone().add(X.position))))}return{role:t.role,text:t.node.textContent,gap:a,rect:i}})}if(Li=Z.reduce((e,t)=>e+(t.node.style.display!==`none`),0),!Li&&B.unit!==`System`){let e=null,t=1/0;for(let n of Z){if(n.role!==`tick`||!n.tick)continue;let r=n.tick.time;if(B.unit!==`Year`&&ii(r,i,a)<.15)continue;let o=K(W(G(),r),B.calendarOuter),s=o.clone().project(U);if(s.z<-1||s.z>1)continue;let c=B.unit===`Month`?-1:1,l=B.unit===`Month`?40:25,u=ia({time:r,sign:c,distance:l},i,a);if(!u)continue;let{x:d,y:f}=u,p=Sr.get(n.node)??{width:n.node.offsetWidth+3,height:n.node.offsetHeight+1};if(d-p.width/2<8||d+p.width/2>i-8||f-p.height/2<te||f+p.height/2>D)continue;let m=Math.hypot(d-i/2,f-B.idealCenter.y);m<t&&(t=m,e={entry:n,rim:o,x:d,y:f,dims:p,rimSlot:{time:r,sign:c,distance:l,slide:0}})}if(e){let{node:t}=e.entry,{x:n,y:r,dims:s}=e;t.style.display=``,delete t.dataset.dropReason;let c=e.rim.clone().project(U);Ji(t,n,r,(c.x*.5+.5)*i,(.5-c.y*.5)*a,`center`,s.width,s.height),t.__rec={world:e.rim.clone(),dx:n-(c.x*.5+.5)*i,dy:r-(.5-c.y*.5)*a,width:s.width,height:s.height,kind:`center`,rim:e.rimSlot},o.push({left:n-s.width/2,right:n+s.width/2,top:r-s.height/2,bottom:r+s.height/2,node:t}),Li=1}}}function ma(){let e=b.clientWidth,t=b.clientHeight;if(!e||!t)return;Wt.setPixelRatio(Bt(e,t)),Wt.setSize(e,t,!1),U.aspect=e/t,U.fov=Ht(e/t);let n=_.getBoundingClientRect(),r=_.closest(`.calendar-stage`),i=r?.querySelector(`.fab-top`)?.getBoundingClientRect(),a=r?.closest(`.app`)?.querySelector(`.bottom-bar`)?.getBoundingClientRect(),o=Fe?t*Fe.top:Math.max(0,(i?.bottom??n.top)-n.top)+10,s=Fe?t*Fe.bottom:Math.min(t,(a?.top??n.bottom)-n.top)-10;B.idealCenter={x:e/2,y:(o+Math.max(o,s))/2,top:o,bottom:s},U.setViewOffset(e,t,0,t/2-B.idealCenter.y,e,t),U.updateProjectionMatrix(),Ia()}let ha=``;function ga(){let e=[Math.floor(B.date/1e3),B.live,B.unit,B.spanLabel,B.returnLabel].join(`:`);e!==ha&&(ha=e,j?.({date:new Date(B.date),label:rn.format(new Date(B.date)),live:B.live,unit:B.unit,spanLabel:B.spanLabel,returnLabel:B.returnLabel}))}let _a=``,va=[];function ya(){let e=new Date(B.date).getFullYear(),t=`${e}:${B.displayEccentricity}:${B.direction}:${G()}`;if(t!==_a){_a=t;let n=+new Date(e,0,1,12),r=et[G()]*z;va=Array.from({length:241},(e,t)=>W(G(),n+r*t/240))}return va}function ba(e,t,n=0){let r=0;for(let n of e)r=Math.max(r,n.distanceTo(t));let{x:i,y:a,top:o,bottom:s}=B.idealCenter,c=Math.max(0,Math.min(20,(393-b.clientWidth)*.27)),l=Math.max(30,Math.min(i,a-o,s-a)-(U.aspect<.8?72:70)-c-n),u=b.clientHeight/(2*Math.tan(U.fov*q/2));return r*Math.hypot(u/l,1)+.09}let xa=``,Sa=0;function Ca(e){let t=Xr(e),{x:n,y:r,top:i,bottom:a}=B.idealCenter,o=[Jr,b.clientWidth,b.clientHeight,n,r,i,a,U.aspect].join(`:`);return o===xa?Sa:(Sa=ba(t.flatMap(e=>e.points),new x,34),xa=o,Sa)}let wa=``,Ta=1/0;function Ea(e){let t=Xr(e),n=[Jr,b.clientWidth,b.clientHeight,U.aspect,U.fov].join(`:`);if(n===wa)return Ta;let r=0,i=1/0;for(let e of t){let t=0,n=1/0;for(let r of e.points){let e=r.length();t=Math.max(t,e),n=Math.min(n,e)}t>r&&(r=t,i=n)}r=(r+i)/2;let a=Math.max(30,Math.min(b.clientWidth,b.clientHeight)*St/2),o=b.clientHeight/(2*Math.tan(U.fov*q/2));return Ta=r>0?r*o/a:1/0,wa=n,Ta}let Da=new x,Oa=null;function ka(e,t,n){let r=e.clone().applyMatrix4(U.matrixWorldInverse),i=new x().applyMatrix4(U.matrixWorldInverse);if(r.z>-U.near||i.z>-U.near)return null;let a=e.clone().project(U),o=new x().project(U);return Math.hypot((a.x-o.x)*t/2,(a.y-o.y)*n/2)}function Aa(e,t,n){Da.copy(e),U.position.copy(e).addScaledVector(t,n),U.lookAt(e),U.updateMatrixWorld()}function ja(e){if(B.frameRequested=!1,Le=null,Ie||Wt.getContext().isContextLost()||!B.idealCenter)return;let t=performance.now(),n=Date.now();if(lt){let t=(e-lt.started)/360;t>=1?(lt=null,B.live=!0):B.date=an(lt.from,n,on(t))}else if(ut){let t=(e-ut.started)/Pa;t>=1?(B.date=ut.to,ut=null):B.date=an(ut.from,ut.to,on(t))}else!B.live&&$?.mode!==`time`&&dt!==null&&B.date>dt&&B.date<=n&&Fa.has(Et(B.zoom))&&(B.live=!0);dt=n,B.live&&(B.date=n);let r=Et(B.zoom),[i,a]=_t(r,B.date),[o,c]=vt(r,B.date,B.zoom);if(r===`Year`&&G()!==`earth`&&(i=+new Date(new Date(B.date).getFullYear(),0,1),a=i+et[G()]*z,o=i,c=a),B.live&&mt!==null&&B.date-mt<12e4&&r!==`Minute`){let e=yt(r,mt,B.date);e&&!Pe&&s(e)}mt=B.live?B.date:null;let l=new Date(B.date).getFullYear(),u=+new Date(l,0,1);B.displayEccentricity=3;let d=W(G()),{yaw:f}=B,p=yn(B.zoom),g=Ht(U.aspect),v=an(g,Math.max(g,76),p);Math.abs(U.fov-v)>1e-9&&(U.fov=v,U.updateProjectionMatrix());let y=_n+(B.pitch-_n)*(1-.72*p);if(p>0){let e=W(G(),B.date+z).sub(W(G(),B.date-z)),t=Math.atan2(-e.x,-e.z);f+=bn(f,t,.8*p)}B.viewPitch=y,B.viewYaw=f;let S=new x(Math.sin(f)*Math.cos(y),Math.sin(y),Math.cos(f)*Math.cos(y));U.up.set(-Math.sin(f)*Math.sin(y),Math.cos(y),-Math.cos(f)*Math.sin(y));let C=ya(),w=new M().setFromPoints(C).getCenter(new x),T=on((B.zoom-xt)/(.215-xt)),ee=w.clone().multiplyScalar(on(B.zoom/xt)),E=ee.clone().lerp(d,T),te=ba(C,w),D=B.showPlanets?Math.min(Ca(u),Ea(u)):te*3,O=sn(B.zoom,te,D);B.cameraDistance=O,U.near=Math.max(1e-9,O/1500),U.updateProjectionMatrix(),Aa(E,S,O);let k=b.clientWidth,A=b.clientHeight,j=A/(2*Math.tan(U.fov*q/2));Br.value.set(O,1.3*O*Math.min(k,A)/2/j,Lt?1:.55);let re=Math.min(k,A),N=B.inspect?110:Tn(B.zoom,k,A,j,re);if(!B.inspect){let e=Math.max(1e-30,-new x().applyMatrix4(U.matrixWorldInverse).z),t=pn()*j/e-1;N=Math.max(1,Math.min(N,.3*t));let n=ka(d,k,A);if(n!==null){let e=mn(B.zoom),t=1;if(e>0){let e=Math.max(1e-30,O*1e-4),n=d.clone().project(U),r=d.clone().addScaledVector(d.clone().negate().normalize(),e).project(U),i=W(G(),B.date+z).sub(W(G(),B.date-z)).normalize().multiplyScalar(e).add(d).project(U),a=(r.x-n.x)*k,o=(r.y-n.y)*A,s=(i.x-n.x)*k,c=(i.y-n.y)*A,l=Math.hypot(a,o),u=Math.hypot(s,c);l>0&&u>0&&(t=Math.max(.05,Math.abs(a*c-o*s)/(l*u)))}N=Math.max(1,Math.min(N,(n-1-2-e*2/t)/(e/t+1+1.3)))}}let ie=Math.max(37,Math.min(43,re*.09)),P=Math.max(55,Math.min(72,re*.15)),ae=an(6.4,an(ie,P,on((B.zoom-.24)/.36)),on((B.zoom-.016)/.07)),F=O/j*ae/1,oe=[`Year`,`Month`].includes(r)?F*h:0,se=oe>0?oe:F*h*1.34,I=r===`Month`?Math.max(F,O/j*(ie-2)*on((.35-B.zoom)/.09)/1):F,ce=se*1.35,le=R?performance.now():0,ue=e=>Math.round(Math.log(Math.max(1e-30,e))/.012),de=r===`Year`||r===`System`||r===`Month`,fe=Math.max(1e3,(c-o)/16),pe=de?o:Math.floor(o/fe)*fe-fe,me=de?c:Math.ceil(c/fe)*fe+fe,he={Year:7*z,Month:z,Day:36e5,Hour:6e4,Minute:1e3}[r]??z,ge=W(G(),B.date).project(U),_e=W(G(),B.date+he).project(U),ve=Math.max(.5,Math.hypot((ge.x-_e.x)*k/2,(ge.y-_e.y)*A/2));B.tickGapPx=ve;let ye=[r,pe,me,ue(O),ue(ae),ue(I),Math.round(Math.log(ve)/.2),G(),B.displayEccentricity].join(`:`);jr!==ye&&(jr=ye,ui(r,i,a,pe,me,F,oe,ce,F*j/O,ve));let be=an(10,52,on((B.zoom-.19)/.6)),Se=mn(B.zoom),Ce=d.clone().negate().normalize(),we=d.clone(),Te=K(d,ce),Ee=0,De=0,Oe=()=>{we.copy(d).addScaledVector(Ce,Ee),Aa(ee.clone().lerp(we.clone().lerp(Te,De),T),S,O)};R&&(H.phases.geom=performance.now()-le),Oe();let ke=R?performance.now():0;if(Se>0){let e=e=>{let t=e.clone().project(U);return{x:t.x*k/2,y:t.y*A/2}},t=W(G(),B.date+z).sub(W(G(),B.date-z)).normalize(),n=Se*(N+Math.min(12,be)),i={Year:7*z,Month:z,Day:36e5,Hour:6e4,Minute:1e3}[r]??z,a=[...new Set([-64,-32,-16,-8,-4,-2,-1,-.5,-.25,0,.25,.5,1,2,4,8,16,32,64].map(e=>e*i).concat([-60,-30,-15,-7,-3,3,7,15,30,60].map(e=>e*z)))].sort((e,t)=>e-t).map(e=>W(G(),B.date+e)),o=[],s=()=>{o=a.map(t=>t.clone().applyMatrix4(U.matrixWorldInverse).z<-U.near?e(t):null)};for(let r=0;r<6;r++){s();let r=e(d),i=Ee>O*1e-6?Ee:Math.max(1e-30,O*1e-4),a=e(d.clone().addScaledVector(Ce,i)),c=e(d.clone().addScaledVector(t,O*1e-4)),l=(a.x-r.x)/i,u=(a.y-r.y)/i,f=Math.hypot(l,u),p=Math.hypot(c.x-r.x,c.y-r.y)||1,h=(c.x-r.x)/p,g=(c.y-r.y)/p,_=Math.abs(l*g-u*h),v=ka(d,k,A),y=1.15*n;v!==null&&(y=Math.min(y,Math.max(0,v-N*2.3-1-2)));let b=new x(0,0,-1).applyQuaternion(U.quaternion),S=Math.max(1e-30,-d.clone().applyMatrix4(U.matrixWorldInverse).z),C=.8*S/Math.max(1e-6,Math.abs(Ce.dot(b))),w=f>1e-30?y/f:0;if(_>1e-30){let t=Se*(N+2)/_;if(Ee>0){let n=e(we),r=1/0;for(let e=1;e<o.length;e++){let t=o[e-1],i=o[e];t&&i&&(r=Math.min(r,m(n,t,i)))}Number.isFinite(r)&&r>1e-9&&(t=Math.max(t,Ee*Se*(N+2)/r))}let r=Math.min(v===null?1/0:Math.max(0,v-N*2.3-1-2)/Math.max(f,1e-30),t);w=Math.min(n/_,Math.max(w,r))}let T=N*S/j,ee=Math.max(1e-30,-new x().applyMatrix4(U.matrixWorldInverse).z),E=d.length()-T*3.21-2*ee/j;w=Math.max(0,Math.min(d.length()*.6,C,E,w)),Ee=w,Oe();let te=e(we),D=e(Te),ne=Math.hypot(D.x-te.x,D.y-te.y);De=ne>1e-6?hn(B.zoom)*Math.max(0,Math.min(.5,(ne+30-N)/2/ne)):0,Oe()}}if(Oa){let t=He.matches?1:on((e-Oa.started)/900);if(t>=1)Oa=null;else{let e=Oa.target.clone().lerp(Da,t),n=Oa.target.distanceTo(Da),r=Math.max(0,Math.log(Math.max(1e-30,n)/Math.max(Oa.distance,O)))*.7,i=Math.exp(an(Math.log(Oa.distance),Math.log(O),t)+r*Math.sin(Math.PI*t));U.near=Math.max(1e-9,Math.min(O,i)/1500),U.updateProjectionMatrix(),Aa(e,S,i)}}if(R){H.phases.globe=performance.now()-ke;let e=new x().project(U);B.sunScreen={x:(e.x*.5+.5)*k,y:(-e.y*.5+.5)*A}}Bn.position.copy(U.position),Bn.visible=!!(B.showStars&&Bn.material.map&&!Rt),Gn.visible=!!B.showStars,Gn.position.copy(U.position);let Ae=+!!B.showPlanets;ir.visible=Ae>.005;let je=(()=>{let e=N*er;if(!rr.visible)return e;let t=-rr.position.clone().applyMatrix4(U.matrixWorldInverse).z,n=-we.clone().applyMatrix4(U.matrixWorldInverse).z;return t>0&&n>0?e*Math.max(1,Math.min(4,n/t)):e})(),Me=[];for(let[e,{group:t,globe:n}]of J){let r=e===`earth`,i=e===G();if(t.visible=i||Ae>.02,!t.visible)continue;t.position.copy(i?we:W(e));let a=Math.max(O*.01,-t.position.clone().applyMatrix4(U.matrixWorldInverse).z),o=Ze[e]??.2,s=Math.max(.8+o,Math.min(12*o,$e[e]*j/a)),c=Math.max(.8+o,je*(1.1+.3*(o-Ze.mercury)/(1-Ze.mercury))),l=i?N:Math.max(c,Math.min(Math.max(12*o,c),$e[e]*j/a)),u=i?N*a/Math.hypot(j,N):a/j*l;if(t.scale.setScalar(u),i||Me.push({group:t,from:a/j*s,to:u}),r||(n.material.uniforms.night.value=an(st,.06,on(((i?N:l)-4)/9)),t.position.lengthSq()>0&&n.material.uniforms.sunDirection.value.copy(t.position).negate().normalize()),r&&!i&&t.quaternion.copy(mr(B.date)),i&&r){let e=N>90?On:Dn;n.geometry!==e&&(n.geometry=e);let r=U.position.clone().sub(we).normalize();t.quaternion.copy(mr(B.date)),B.north=Zt.clone().applyQuaternion(t.quaternion).toArray(),B.earthQuaternion=t.quaternion.toArray();let i=lr?.clone().applyQuaternion(t.quaternion);B.pinFacing=i?.dot(r)??null,B.pinSunlight=i?.dot(qn.sunDirection.value)??null}else{let r=Ot[e]*36e5,i=(B.date-Date.UTC(2e3,0,1,12))%r/r;t.quaternion.setFromAxisAngle(dr,(kt[e]??0)*q),n.rotation.y=(B.direction===`clockwise`?-1:1)*i*Math.PI*2}}{let e=1-on((B.zoom-xt)/(pi-xt)),t=ka(we,k,A),n=Math.max(1e-30,-new x().applyMatrix4(U.matrixWorldInverse).z),r=t===null?1/0:Math.max(0,t-N-1-1)*n/j,i=e=>Math.max(0,...Me.map(t=>t.from+(t.to-t.from)*e)),a=e;if(a>0&&Qe*i(a)>r){let e=0,t=a;for(let n=0;n<12;n++){let n=(e+t)/2;Qe*i(n)>r?t=n:e=n}a=e}for(let e of Me)e.group.scale.setScalar(e.from+(e.to-e.from)*a);B.planetGrowth=a}cr.visible=!!(lr&&B.zoom>=.51&&!Lt);let Ne=Math.max(0,-new x().applyMatrix4(U.matrixWorldInverse).z),L=0;for(let[e,{group:t}]of J)e!==G()&&t.visible&&(L=Math.max(L,t.scale.x));let Fe=J.get(G())?.group.scale.x??0,ze=Math.max(Qe*L,1.08*Fe),Be=Math.max($e.sun,Ne*Math.max(7,N*1.9)/j,ze),Ve=Math.max(1e-30,Ne)/j,Ue=Math.max(2*Ve,ze),We=1*Ve,Ge=e=>on((e-Ue)/(.3*Ue)),Ke=1/0,qe=new Map;for(let[e,{group:t}]of J){let n=e===G();if(!n&&!B.showPlanets)continue;let r=(n?pn():fn(e))-We,i=t.position.length()-t.scale.x*(e===`saturn`?2.2:1)-We;Ke=Math.min(Ke,r,i);let a=Ge(r);qe.set(e,{orbit:a,body:Math.min(a,Ge(i)),orbitBoundPx:r/Ve})}{let e=ka(we,k,A);e!==null&&(Ke=Math.min(Ke,Math.max(0,e-N-1-1)*Ve))}let Je=Math.max(Ue,Math.min(Be,Ke));if(Nn.scale.setScalar(Je),Ln.scale.setScalar(Je*5.4),zn.scale.setScalar(Math.max(30*Ve,Math.min(260*Ve,Je*15))*2),zn.visible=!Lt,L>0&&Je<Qe*L){let e=Je/(Qe*L);for(let[t,{group:n}]of J)t!==G()&&n.scale.multiplyScalar(e)}B.bodySizes={sun:Je,...Object.fromEntries([...J].map(([e,{group:t}])=>[e,{world:t.scale.x,visible:t.visible,cal:e===G(),px:t.scale.x*j/Math.max(1e-30,t.position.distanceTo(U.position)),orbitBoundPx:qe.get(e)?.orbitBoundPx,orbitAlpha:qe.get(e)?.orbit,bodyAlpha:qe.get(e)?.body}])),sunPx:Je*j/Math.max(1e-30,Ne),sunFloorPx:Ue*j/Math.max(1e-30,Ne),globePx:N};for(let[e,{group:t,globe:n,halo:r}]of J){let i=qe.get(e)?.body??1;if(!t.visible)continue;if(i<=.01){t.visible=!1;continue}let a=e===`earth`?i:(e===G()?1:Ae)*i;n.material.uniforms.opacity.value=a,r&&(r.material.uniforms.opacity.value=a,r.visible=!Lt)}B.sunClearance=qe;{let e=J.get(`earth`).group,t=e.visible&&(qe.get(`earth`)?.body??1)>.01;if(rr.visible=t&&!Lt,rr.visible){let t=B.date,n=ot(t),r=W(`earth`,t),i=r.clone().negate().normalize(),a=W(`earth`,t+z).sub(W(`earth`,t-z)).normalize(),o=i.multiplyScalar(Math.cos(n)).addScaledVector(a,-Math.sin(n)).normalize(),s=e.scale.x;rr.scale.setScalar(s*er);let c=Math.max(1e-30,e.position.distanceTo(U.position)),l=.2*Math.min(k,A)*c/j,u=Math.min(l,.11*e.position.length()),d=Math.min(s*60.3,Math.max(s*1.85,u));rr.position.copy(e.position).addScaledVector(o,d),nr.sunDirection.value.copy(r).addScaledVector(o,d).negate().normalize(),rr.lookAt(e.position),B.moon={elongationDeg:n*180/Math.PI,world:rr.position.toArray(),radius:rr.scale.x,orbitRadius:d,orbitRadii:d/s,earth:e.position.toArray(),earthRadius:s}}else B.moon=null;if(R){let e=e=>{let t=-e.position.clone().applyMatrix4(U.matrixWorldInverse).z;return t>0?e.scale.x*j/t:null};B.bodyScreenPx={moon:rr.visible?e(rr):null,sun:e(Nn),...Object.fromEntries([...J].map(([t,{group:n}])=>[t,n.visible&&(qe.get(t)?.body??1)>.05?e(n):null]))}}}He.matches||(Mn.uniforms.time.value=e/1e3);let Ye=r;Object.assign(B,{calendarSpacing:F,calendarDayTip:oe,calendarOuter:ce,visibleStart:o,visibleEnd:c,geomWindow:[pe,me],baseStep:{Year:7*z,Month:z,Day:36e5,Hour:6e4,Minute:1e3}[r]??z});let Xe=R?performance.now():0,tt=`${l}:${G()}`;kr!==tt&&(kr=tt,Zr(u)),yr!==l&&$r(l);let nt=[Ye,pe,me,50,G(),B.displayEccentricity].join(`:`);Ar!==nt&&(Ar=nt,Qr(Ye,i,a,pe,me)),Mr!==ye&&(Mr=ye,vi(l,Ye,i,a,pe,me,I,oe,se)),Gr.size&&Kr();for(let e of X.children)if(e.userData.kind===`annual-week-ruler`){let t=on((B.pitch/q-18)/8)*(B.sunClearance?.get(G())?.orbit??1);e.visible=t>.02,e.material.opacity=t}let rt=ye+`:`+yr;Nr!==rt&&(Nr=rt,ei(Ye===`Year`?i:pe,Ye===`Year`?a:me,ce)),R&&(H.phases.geom+=performance.now()-Xe),ar.position.copy(Dr),Y.position.copy(Or);for(let e of[ir,ar,or,X])for(let t of e.children)t.material.uniforms?.viewDistance&&(t.material.uniforms.viewDistance.value=O);for(let e of ir.children){let t=B.sunClearance?.get(e.userData.planet)?.orbit??1;e.material.opacity=.55*Ae*t,e.visible=t>.01}{let e=B.sunClearance?.get(G())?.orbit??1;for(let t of[ar,Y,X,or])for(let n of t.children)if(n.material&&n.userData.kind!==`annual-week-ruler`){if(n.userData.seasonGuide){let t=.48*e*(1-on((B.zoom-xt)/.05));n.material.uniforms.opacity.value=t,n.visible=t>.005;continue}n.material.transparent=!0,n.material.opacity=e,n.visible=e>.01}}X.visible=!Lt,or.visible=B.showEvents&&!Lt&&Ye!==`System`;let it=Math.floor(n/1e3)+`:`+G();Tt?.key!==it&&(Tt={key:it,point:W(G(),n)});let at=B.live?d:Tt.point,ct=xe(new Date(B.date),new Date(n)),ft=ce,V=e=>e.clone().negate().normalize(),pt=(e,t,n,r)=>K(n,r),ht=V(we),bt=V(at),St=an(.6,1,on((B.zoom-Ct)/(pi-Ct))),wt=pt(we,ht,d,ft*St),At=pt(at,bt,at,ft*St),jt=d.clone();{let e=we.clone().project(U),t=e.x*k/2,n=e.y*A/2,r=((B.sunClearance?.get(G())?.body??1)>.01?N:0)+2,i=e=>{let r=d.clone().lerp(wt,e).project(U);return Math.hypot(r.x*k/2-t,r.y*A/2-n)};if(i(1)<=r)B.handHidden=!0;else if(B.handHidden=!1,i(0)<r){let e=0,t=1;for(let n=0;n<24;n++){let n=(e+t)/2;i(n)<r?e=n:t=n}jt.lerp(wt,t)}}B.handWorldFull={a:d.toArray(),b:wt.toArray()};let Mt=at.clone(),Nt=At.clone().project(U),Pt=wt.clone().project(U),Ft=Nt.z>=-1&&Nt.z<=1&&Math.abs(Nt.x)<=1&&Math.abs(Nt.y)<=1,It=B.live||Math.abs(n-B.date)<1e3,Bt=Math.hypot((Nt.x-Pt.x)*k,(Nt.y-Pt.y)*A)/2<13,Ut=ct&&gt?.showToday!==!1;xi.visible=yi.visible=Ye!==`System`&&!Lt&&gt?.showToday!==!1&&new Date(n).getFullYear()===l&&!(Bt||Ut)&&Ft,Si.visible=Ye!==`System`&&!Lt&&!B.handHidden&&Pt.z>=-1&&Pt.z<=1,bi.visible=Si.visible&&Ye!==`System`,B.handVisible=Si.visible,bi.material.color.set(Ut?15746116:15922420),Si.material.color.set(Ut?15746116:15922420);let Gt=(()=>{let e=d.clone().project(U),t=wt.clone().project(U);return Math.hypot((e.x-t.x)*k/2,(e.y-t.y)*A/2)})(),Kt=Math.max(1.2,Math.min(an(2,3.5,on((B.zoom-Ct)/(pi-Ct))),Gt*.075));Si.userData.baseWidth=Kt,Si.material.linewidth=Kt,xi.userData.baseWidth=Kt,xi.material.linewidth=Kt,B.todayRadius=Math.max(2.5,Math.min(an(5.2,4.2,on((B.zoom-.15)/.52)),Gt*.12)),yi.position.copy(At),yi.scale.setScalar(Math.max(1e-9,-At.clone().applyMatrix4(U.matrixWorldInverse).z*B.todayRadius/j)),bi.position.copy(wt),bi.scale.setScalar(Math.max(1e-9,-wt.clone().applyMatrix4(U.matrixWorldInverse).z*B.todayRadius/j)),Ci(Si,jt,wt),Ci(xi,Mt,At),B.focusLabelAnchor=St<1?pt(we,ht,d,ft):wt,B.handDirection=ht.toArray();let qt=jt.clone().project(U);B.handScreen={x:(qt.x*.5+.5)*k,y:(-qt.y*.5+.5)*A,endX:(Pt.x*.5+.5)*k,endY:(-Pt.y*.5+.5)*A},B.todayScreen={x:(Nt.x*.5+.5)*k,y:(-Nt.y*.5+.5)*A,visible:yi.visible};let Jt=Mt.clone().project(U);B.todayHandScreen={x:(Jt.x*.5+.5)*k,y:(-Jt.y*.5+.5)*A,endX:B.todayScreen.x,endY:B.todayScreen.y,visible:xi.visible},B.handWorld={a:jt.toArray(),b:wt.toArray()},B.todayWorld={a:Mt.toArray(),b:At.toArray(),orbit:at.toArray()},B.earthWorld=we.toArray(),B.orbitWorld=d.toArray(),B.globeRadiusPx=N,B.globeGapPx=N+be,B.unit=Ye,B.spanMs=a-i,B.spanLabel=Dt(Ye,B.date),B.returnLabel=B.live||It?``:ct?`Now`:`Today`,Mn.uniforms.time.value=He.matches?0:e/1e3;let Yt=Math.abs(B.zoom-(Pr??B.zoom)),Xt=Fr?Math.abs(f-Fr[0])+Math.abs(y-Fr[1]):0;Fr=[f,y];let Qt=Ir>0;Yt>1e-6||Xt>1e-6?(Ir++,Lr=0):(Lr++,Lr>=2&&(Ir=0)),Fi=Yt>1e-6,Qt&&Ir===0&&(Ri=!0,Ki=``),Pr=B.zoom;let $t=R?performance.now():0,en=[B.date,B.zoom,f,y,k,A,jr,Nr,Z.length,B.showPlanets,G(),B.inspect,B.live].join(`:`);Gi&&en===Ki?(ga(),Yi(e,!0)):(Ki=en,ga(),da(),Yi(e)),Zi(),Er();for(let{node:e}of Z)e.style.display!==`none`&&(e.lastVisibleSolarFrame=e.__shown=H.drawn);for(let{node:e}of Cr.values())e.style.display!==`none`&&(e.__shown=H.drawn);Q.style.display!==`none`&&(Q.__shown=H.drawn),R&&(H.phases.labels=performance.now()-$t,H.phases.markers=performance.now()),si(),R&&(H.phases.markers=performance.now()-H.phases.markers),Wt.render(Vt,U),R&&_.dispatchEvent(new CustomEvent(`circal-space-frame`,{detail:{earth:{...B.earthScreen},center:{...B.idealCenter},date:B.date}})),_.dataset.zoom3=B.zoom.toFixed(3),_.dataset.solarMotion=String(B.live&&Ye===`Minute`);let tn=B.live||lt,nn=[Math.floor(B.date/(Ye===`Minute`?100:1e3)),B.zoom,f,y,k,A,yr].join(`:`);nn!==Ma&&(Ma=nn,xr++,_.dispatchEvent(new CustomEvent(`circal-3d-projection`,{bubbles:!0})));let rn=performance.now()-t;H.costs.push(rn),H.costs.length>500&&H.costs.shift(),R&&(H.phaseLog.push({...H.phases}),H.phaseLog.length>500&&H.phaseLog.shift()),B.lastPaint&&(H.frames.push(e-B.lastPaint),H.frames.length>500&&H.frames.shift());let cn=(Yt>1e-6||Xt>1e-6)&&Ir>1;if(B.lastPaint&&!Rt&&(B.live&&Ye===`Minute`||lt||cn)&&(zt=e-B.lastPaint>40?zt+1:Math.max(0,zt-2),zt>=6&&(Rt=!0,ma())),B.lastPaint=e,H.calls=Wt.info.render.calls,H.triangles=Wt.info.render.triangles,H.drawn++,tn&&ne?.(new Date(B.date)),lt||ut||Oa||B.live&&Ye===`Minute`||Gi)Ia();else{let e=Ir>0?34:Ae>.02&&B.zoom<.045&&!He.matches&&!document.hidden?66:null;if(e===null){let t=Date.now();e=1e3-t%1e3+Na,!B.live&&B.date>t&&B.date-t<e&&Fa.has(Ye)&&(e=B.date-t+Na)}Re=setTimeout(()=>{Re=null,Ia()},e)}}let Ma=``,Na=4,Pa=180,Fa=new Set([`Day`,`Hour`,`Minute`]);function Ia(){Ie||(Re!==null&&(clearTimeout(Re),Re=null),B.frameRequested||(B.frameRequested=!0,Le=requestAnimationFrame(ja)))}function La(e,t=!1,n=!1){if(e.date!==void 0&&(lt=null,ut=null,n)){let t=yt(Et(B.zoom),B.date,e.date);t&&s(t)}e.zoom!==void 0&&e.zoom!==B.zoom&&(V===null&&(pt=e.zoom),Et(e.zoom)!==Et(B.zoom)&&ae?.(Et(e.zoom))),Object.assign(B,e),t&&e.date!==void 0&&ne?.(new Date(e.date)),Ia()}let Ra=e=>{e.preventDefault();let t=e.deltaMode===1?16:e.deltaMode===2?b.clientHeight:1;if(!e.ctrlKey&&Math.abs(e.deltaX)>Math.abs(e.deltaY))La({date:B.date+e.deltaX*t*io(B.zoom),live:!1},!0,!0),clearTimeout(uo),uo=setTimeout(lo,260);else{let n=B.zoom<.18?2e-4:29e-5;if(pt=Math.max(0,Math.min(1,pt-e.deltaY*t*n)),He.matches){La({zoom:pt});return}if(V===null){let e=()=>{if(Ie){V=null;return}let t=pt-B.zoom;if(Math.abs(t)<2e-4){La({zoom:pt}),V=null;return}La({zoom:B.zoom+t*.24}),V=requestAnimationFrame(e)};V=requestAnimationFrame(e)}}};Pe||b.addEventListener(`wheel`,Ra,{passive:!1});let za=new Map,$=null,Ba=null,Va=null,Ha=[],Ua=null,Wa=0,Ga=0,Ka=null;function qa(){Ha=[B.zoom],Ua=null,clearTimeout(Ka)}function Ja(e){clearTimeout(Ka),Ua=null,Ha.push(e),Ha.length>8&&Ha.shift(),La({zoom:e})}function Ya(e){let t=Math.max(0,Math.min(1,e)),n=performance.now(),r=Ha.length?Ha[Ha.length-1]:B.zoom,i=[];for(let e=Math.max(1,Ha.length-5);e<Ha.length;e++)i.push(Math.abs(Ha[e]-Ha[e-1]));i.sort((e,t)=>e-t);let a=Math.max(.006,3*(i[i.length>>1]||0)),o=Ua!==null&&Math.sign(t-Ua)!==-Math.sign(Ua-r);if(Ha.length<3||Math.abs(t-r)<=a||Ua!==null&&(n-Wa>=120||o&&Ga>=2)){Ja(t);return}if(Ua!==null&&o)Ga++;else{clearTimeout(Ka),Wa=n,Ga=1;let e=c.owner;Ka=setTimeout(()=>{Ua!==null&&c.owner===e&&Ja(Ua)},120)}Ua=t}function Xa(e){c.owner===e&&(clearTimeout(Ka),Ua=null,Ha=[]),u(e)}let Za=null,Qa=0,$a=[],eo=-1;function to(){if(eo===xr)return $a;let e=_.getBoundingClientRect(),t=new Date(B.date).getFullYear(),n=new Date(t,1,29).getMonth()===1?366:365;return $a=Array.from({length:n},(n,r)=>{let i=new Date(t,0,1+r,12),a=W(G(),+i).project(U);return{day:r,date:i,x:e.x+(a.x*.5+.5)*e.width,y:e.y+(-a.y*.5+.5)*e.height,z:a.z,ink:[]}}),eo=xr,$a}function no(e,t,n=1/0){let r=null,i=n;for(let n of to()){if(n.z<-1||n.z>1)continue;let a=Math.hypot(n.x-e,n.y-t);a<i&&(i=a,r=n)}return r}function ro(e,t){let n=_.getBoundingClientRect(),r=B.earthScreen;return!!r&&Math.hypot(e-n.x-r.x,t-n.y-r.y)<=Math.max(28,r.radius+10)}let io=e=>({System:2*z,Year:z,Month:z/6,Day:36e4,Hour:18e3,Minute:420})[Et(e)],ao=()=>({yaw:B.yaw/q,pitch:B.pitch/q});function oo(){let e=Date.now();ut=null,He.matches||Math.abs(e-B.date)>z*45?La({date:e,live:!0},!0):(lt={from:B.date,started:performance.now()},B.live=!1,Ia())}let so=e=>{if(!(e.pointerType===`touch`&&e.clientY>=window.innerHeight-40)){if(V!==null&&(cancelAnimationFrame(V),V=null,pt=B.zoom),ut=null,lt&&(lt=null,B.live=!1),b.setPointerCapture(e.pointerId),za.set(e.pointerId,{x:e.clientX,y:e.clientY}),za.size===1){let t={Minute:1e3,Hour:6e4,Day:3e5}[Et(B.zoom)]??36e5,n=W(G(),B.date-t).project(U),r=W(G(),B.date+t).project(U),i=(r.x-n.x)*b.clientWidth/2,a=-(r.y-n.y)*b.clientHeight/2,o=Math.hypot(i,a)||1;$={x:e.clientX,y:e.clientY,date:B.date,yaw:B.yaw,pitch:B.pitch,mode:`pending`,tangent:{x:i/o,y:a/o}},!ro(e.clientX,e.clientY)&&!no(e.clientX,e.clientY,12)&&(Ba=setTimeout(()=>{if($?.mode===`pending`){let t=za.get(e.pointerId);if(t&&Math.hypot(t.x-$.x,t.y-$.y)>2)return;$.mode=`yaw`,re?.(ao())}},650))}else if(za.size===2){clearTimeout(Ba),$?.mode===`yaw`&&P?.(ao()),$=null;let[e,t]=[...za.values()];f(`pointer`)&&(Va={distance:Math.hypot(e.x-t.x,e.y-t.y),zoom:B.zoom},qa())}}},co=e=>{if(!za.has(e.pointerId)){if(e.pointerType!==`touch`&&De&&performance.now()-Qa>50){Qa=performance.now();let t=no(e.clientX,e.clientY,12);t?.day!==Za&&(Za=t?.day??null,t?De(t.date,e.clientX,e.clientY):Ae?.())}return}if(za.set(e.pointerId,{x:e.clientX,y:e.clientY}),Va&&c.owner===`pointer`&&za.size===2){let[e,t]=[...za.values()],n=Math.hypot(e.x-t.x,e.y-t.y)/Math.max(1,Va.distance);Ya(Va.zoom+Math.log(n)*.18);return}if(!$)return;let t=e.clientX-$.x,n=e.clientY-$.y;if($.mode===`pending`&&Math.hypot(t,n)>7){clearTimeout(Ba),$.mode=`time`;let e=Math.hypot(t,n);$.x+=t*7/e,$.y+=n*7/e}if($.mode===`yaw`){let e=Math.max(1,b.clientWidth),r=Math.max(1,b.clientHeight),i=$.yaw+2*Math.PI*1.45*t/e;La({yaw:Math.atan2(Math.sin(i),Math.cos(i)),pitch:Math.max(10*q,Math.min(90*q,$.pitch-n*(80*q*1.5)/r))}),ie?.(ao())}if($.mode===`time`){let t=a(e.clientX-$.x,e.clientY-$.y,$.tangent)*io(B.zoom),n=$.date+t;if(B.zoom<.5){let e=t/z,r=Math.trunc(e),i=e-r,a=new Date($.date),o=+new Date(a.getFullYear(),a.getMonth(),a.getDate()+r,a.getHours(),a.getMinutes(),a.getSeconds(),a.getMilliseconds()),s=+new Date(a.getFullYear(),a.getMonth(),a.getDate()+r+Math.sign(i),a.getHours(),a.getMinutes(),a.getSeconds(),a.getMilliseconds());n=o+Math.abs(i)*(s-o)}La({date:n,live:!1},!0,!0)}};function lo(){if(B.live||lt)return;let e={Minute:4e3,Hour:9e4,Day:9e5}[Et(B.zoom)];e&&B.date<=Date.now()&&Date.now()-B.date<=e&&oo()}let uo=null;function fo(e){if($?.mode===`yaw`&&P?.(ao()),$?.mode===`time`&&B.zoom>=.5&&lo(),$?.mode===`time`&&B.zoom<.5){let e=new Date(B.date),t=Se(e.getFullYear(),e.getMonth(),e.getDate());He.matches?La({date:+t,live:xe(t,new Date)},!0,!0):xe(t,new Date)?oo():Math.abs(+t-B.date)>1e3?(ut={from:B.date,to:+t,started:performance.now()},B.live=!1,Ia()):La({date:+t,live:!1},!0,!0)}if($?.mode===`pending`){if(ro(e.clientX,e.clientY)){let e=new Date(B.date);Ce?.(new Date(e.getFullYear(),e.getMonth(),e.getDate()))}else{let t=no(e.clientX,e.clientY,12);t&&(La({date:+t.date,live:xe(t.date,new Date)},!0,!0),Ee?.(t.date))}}za.delete(e.pointerId),clearTimeout(Ba),$=null,Va=null,za.size<2&&Xa(`pointer`)}function po(e){$?.mode===`yaw`&&P?.(ao()),za.delete(e.pointerId),clearTimeout(Ba),$=null,Va=null,za.size<2&&Xa(`pointer`)}let mo=()=>{Za!==null&&(Za=null,Ae?.())};Pe||(b.addEventListener(`pointerdown`,so),b.addEventListener(`pointermove`,co),b.addEventListener(`pointerup`,fo),b.addEventListener(`pointercancel`,po),b.addEventListener(`pointerleave`,mo));let ho=e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target?.closest?.(`input,textarea,select,button,[contenteditable="true"],[role="dialog"]`))return;let t=null,n=[`ArrowLeft`,`ArrowDown`].includes(e.key)?-1:+!![`ArrowRight`,`ArrowUp`].includes(e.key),r={Day:36e5,Hour:6e4,Minute:1e3}[Et(B.zoom)];if(n)t=r?new Date(B.date+n*r*(e.shiftKey?5:1)):we(new Date(B.date),n*(e.shiftKey?7:1));else if(e.key===`PageUp`)t=Te(new Date(B.date),-1);else if(e.key===`PageDown`)t=Te(new Date(B.date),1);else if(e.key===`Home`){e.preventDefault(),oo();return}else if(e.key===`+`||e.key===`=`){e.preventDefault(),La({zoom:Math.min(1,B.zoom+.1)});return}else if(e.key===`-`){e.preventDefault(),La({zoom:Math.max(0,B.zoom-.1)});return}t&&(e.preventDefault(),La({date:+t,live:!r&&xe(t,new Date)},!0,!0))};Pe||window.addEventListener(`keydown`,ho);let go=e=>{e.preventDefault(),ye?.(!0)},_o=()=>{ye?.(!1),Ia()};b.addEventListener(`webglcontextlost`,go),b.addEventListener(`webglcontextrestored`,_o);let vo=window.__circalPinch,yo=B.zoom,bo=B.zoom,xo=(e,t,n)=>{t===`began`&&f(`native`)?(yo=B.zoom,qa(),$?.mode===`yaw`&&P?.(ao()),$=null,clearTimeout(Ba)):t===`changed`&&c.owner===`native`?n<2?(clearTimeout(Ka),Ua=null):Ya(yo+Math.log(Math.max(.01,e))*.18):t!==`began`&&t!==`changed`&&Xa(`native`)};window.__circalPinch=xo;let So=e=>{e.preventDefault(),f(`gesture`)&&(bo=B.zoom,qa(),$?.mode===`yaw`&&P?.(ao()),$=null,clearTimeout(Ba))},Co=e=>{e.preventDefault(),c.owner===`gesture`&&e.scale&&Ya(bo+Math.log(Math.max(.01,e.scale))*.18)},wo=()=>Xa(`gesture`);Pe||(b.addEventListener(`gesturestart`,So,{passive:!1}),b.addEventListener(`gesturechange`,Co,{passive:!1}),b.addEventListener(`gestureend`,wo),b.addEventListener(`gesturecancel`,wo));let To=Pe?()=>{}:i(_,()=>({hit:(e,t)=>ro(e,t)?new Date(B.date):null,dateAt:(e,t,n)=>{let r=no(e,t);if(!r)return n;let i=r.date.getMonth(),a=r.date.getDate(),o=n.getFullYear();return[o-1,o,o+1].map(e=>new Date(e,i,a,12)).filter(e=>e.getMonth()===i).sort((e,t)=>Math.abs(e-n)-Math.abs(t-n))[0]||n},rangeAnchor:e=>{let t=W(G(),+e).project(U),n=_.getBoundingClientRect();return{x:n.x+(t.x*.5+.5)*n.width,y:n.y+(-t.y*.5+.5)*n.height}},rangePoints:(e,t)=>to().filter(n=>n.date>=e&&n.date<=t&&n.z>=-1&&n.z<=1),cancelNavigation:()=>{clearTimeout(Ba),$=null,Va=null,za.clear(),Xa(`pointer`)}}),(e,t)=>Me?.(e,t)),Eo=-1,Do=[];_.circalEventProjection=()=>(Eo!==xr&&(Do=ci(),Eo=xr),{...br,bodySegments:Do}),_.circalEventAnchors=()=>br,_.circalEventProjectionStamp=()=>xr,_.circalDayProjection=to;let Oo=new ResizeObserver(ma);Oo.observe(_),ma(),Ia();function ko(e=!0){let t=b.clientWidth,n=b.clientHeight,r=new x,i=[];for(let a of Y.children){let o=a.userData.centerlines;for(let s=0;s<a.userData.ticks.length;s++){r.copy(o[s*2]).add(Y.position).project(U);let c=(r.x*.5+.5)*t,l=(-r.y*.5+.5)*n;(!e||r.z>=-1&&r.z<=1&&c>=0&&c<=t&&l>=0&&l<=n)&&i.push({...a.userData.ticks[s],kind:a.userData.kind,x:c,y:l})}}return i}return{getTickInk:()=>Ai.map(e=>({a:{...e.a},b:{...e.b},pad:e.pad})),setTime(e,t=!1,n=!1){let r=+new Date(e);Number.isFinite(r)&&La({date:r,live:n},t)},goToNow:oo,setStars:Kn,setShowEvents(e){B.showEvents=!!e,yr=null,Ia()},setZoom(e){Number.isFinite(Number(e))&&(V!==null&&(cancelAnimationFrame(V),V=null),pt=Math.max(0,Math.min(1,Number(e))),La({zoom:pt}))},setEccentricity(e){B.eccentricity=Number(e)},setDirection(e){kr=``,Ar=``,jr=``,Mr=``,yr=null,Tt=null,La({direction:e===`counterclockwise`?`counterclockwise`:`clockwise`})},setPlanets(e){La({showPlanets:!!e})},setLive(e){e?oo():La({live:!1})},setYaw(e){La({yaw:e*q})},setPitch(e){La({pitch:Math.max(10,Math.min(90,e))*q})},setInspect(e){La({inspect:!!e})},setLightingFixture(e){if(e&&!Lt){let e=J.get(`earth`).group;Lt={day:qn.hasDay.value,night:qn.hasNight.value,spec:qn.hasSpec.value,clouds:e.children[1].visible},qn.hasDay.value=qn.hasNight.value=qn.hasSpec.value=0,e.children[1].visible=!1,ar.visible=Y.visible=xi.visible=yi.visible=!1}else if(!e&&Lt){let e=J.get(`earth`).group;qn.hasDay.value=Lt.day,qn.hasNight.value=Lt.night,qn.hasSpec.value=Lt.spec,e.children[1].visible=Lt.clouds,ar.visible=Y.visible=!0,Lt=null}Ia()},getLightingVectors(){let e=J.get(`earth`).group.position;return{right:new x(1,0,0).applyQuaternion(U.quaternion).toArray(),up:new x(0,1,0).applyQuaternion(U.quaternion).toArray(),towards:U.position.clone().sub(e).normalize().toArray(),sun:qn.sunDirection.value.toArray()}},setOptions(e){gt=e,jr=``,Mr=``,Ia()},setCalendarPlanet(e){Ye.includes(e)&&e!==B.calendarPlanet&&(B.cameraDistance&&!He.matches&&(Oa={target:Da.clone(),distance:B.cameraDistance,started:performance.now()}),B.calendarPlanet=e,$t=null,Jr=``,_a=``,kr=``,Ar=``,jr=``,Mr=``,Nr=``,Ia())},setEvents(e,t){hr=e||[],gr=t||[],yr=null,Mr=``,Ia()},getTickSamples:ko,getAudit(){let e=b.clientWidth,t=b.clientHeight,n=n=>{let r=n.clone().project(U);return{x:(r.x*.5+.5)*e,y:(-r.y*.5+.5)*t,z:r.z}},r=0,i=0,a=0,o={},s=[],c={},l=(e,t)=>{let l=t.userData.centerlines;if(!l||t.userData.kind===`band-rail`||!t.visible)return;let u=e===Y?t.userData.kind:t.userData.kind||`marker-spoke`;(c[u]||=new Set).add(+t.material.linewidth.toFixed(2));for(let o=0;o+1<l.length;o+=2){let c=l[o].clone().add(e.position),d=l[o+1].clone().add(e.position),f=d.clone().sub(c);if(f.length()<1e-15)continue;let p=f.angleTo(c.clone().normalize())*180/Math.PI;i++,p>.5&&a++,r=Math.max(r,p);let m=n(c),h=n(d);m.z>=-1&&m.z<=1&&h.z>=-1&&h.z<=1&&s.push({a:[m.x,m.y],b:[h.x,h.y],w:t.material.linewidth,kind:u})}if(t.userData.ticks)for(let e of t.userData.ticks)(o[u]||=[]).push([e.time,+!!e.minor])};for(let e of Y.children)l(Y,e);for(let e of X.children)l(X,e);let u=(r,i,a)=>{if(!i)return null;let o=i.userData.centerlines.map(e=>n(e.clone().add(r.position))),s=0,c=0;for(let n of a){if(n.z<-1||n.z>1||n.x<0||n.x>e||n.y<0||n.y>t)continue;if(++c>80)break;let r=1/0;for(let e=0;e+1<o.length;e+=2){let t=o[e],i=o[e+1];if(t.z<-1||t.z>1||i.z<-1||i.z>1)continue;let a=i.x-t.x,s=i.y-t.y,c=a*a+s*s||1,l=Math.max(0,Math.min(1,((n.x-t.x)*a+(n.y-t.y)*s)/c));r=Math.min(r,Math.hypot(t.x+a*l-n.x,t.y+s*l-n.y))}r<1/0&&(s=Math.max(s,r))}return c?s:null},d=[];for(let e of Y.children){let t=e.userData.centerlines;for(let e=0;e<t.length;e+=2)d.push(n(t[e].clone().add(Y.position)))}let f=u(ar,ar.children[0],d),p=[];for(let[e,t]of[[`selected`,Si],[`today`,xi]]){if(!t.visible)continue;let[r,i]=t.userData.centerlines,a=i.clone().sub(r);p.push({name:e,skewDeg:a.angleTo(i.clone().normalize())*180/Math.PI,a:n(r),b:n(i)})}let m=[...ir.children].map(r=>{let i=r.userData.centerlines,a=1/0,o=0;for(let e of i){let t=e.length();a=Math.min(a,t),o=Math.max(o,t)}let s=i.map(n).filter(n=>n.z>=-1&&n.z<=1&&n.x>=0&&n.x<=e&&n.y>=0&&n.y<=t);return{planet:r.userData.planet,visible:r.visible&&ir.visible,opacity:r.material.opacity,eDisplay:(o-a)/(o+a),rmin:a,rmax:o,onScreenSamples:s.length,first:i[0].toArray()}}),h=[...J].map(([e,{group:r}])=>{let i=n(r.position),a=Math.max(1e-12,-r.position.clone().applyMatrix4(U.matrixWorldInverse).z);return{name:e,visible:r.visible,x:i.x,y:i.y,z:i.z,radiusPx:r.scale.x*t/(2*Math.tan(U.fov*Math.PI/360)*a)}});return{unit:B.unit,zoom:B.zoom,maxSkewDeg:r,strokes:i,skewed:a,kinds:o,ink:s,widths:Object.fromEntries(Object.entries(c).map(([e,t])=>[e,[...t]])),gapPx:B.tickGapPx,hands:p,innerRailGapPx:f,orbits:m,bodies:h,badgeRect:B.badgeRect,badgeMode:B.badgeMode,earthScreen:B.earthScreen,window:[B.visibleStart,B.visibleEnd],weekLines:B.weekLineCount,seasons:X.children.filter(e=>e.userData.outerMarker?.role===`season`).map(e=>{let t=e.position.clone().add(X.position).clone();return B.direction===`clockwise`&&(t.x=-t.x),t.applyAxisAngle(Zt,-Xt),{key:e.userData.outerMarker.key,time:e.userData.outerMarker.time,lonDeg:(Math.atan2(-t.z,t.x)*180/Math.PI+360)%360}})}},getGeometryProbe(){let e=b.clientWidth,t=b.clientHeight,n=n=>{let r=n.clone().project(U);return{x:(r.x*.5+.5)*e,y:(-r.y*.5+.5)*t,z:r.z}},r=e=>-e.clone().applyMatrix4(U.matrixWorldInverse).z,i=t/(2*Math.tan(U.fov*q/2)),a=n=>n.z>=-1&&n.z<=1&&n.x>=0&&n.x<=e&&n.y>=0&&n.y<=t,o=J.get(G()).group,s=n(o.position),c=r(o.position),l=o.scale.x,u=l*i/Math.sqrt(Math.max(1e-30,c*c-l*l)),d=0,f=1/0,p=0;if(Si.visible&&o.visible){let[e,t]=Si.userData.centerlines,i=null;for(let a=0;a<=200;a++){let m=e.clone().lerp(t,a/200),h=n(m),g=m.distanceTo(o.position)>l*1.0001,_=Math.hypot(h.x-s.x,h.y-s.y);g&&h.z>=-1&&h.z<=1?(i&&(p+=Math.hypot(h.x-i.x,h.y-i.y)),f=Math.min(f,_-u),_<u&&r(m)<c&&i&&(d+=Math.hypot(h.x-i.x,h.y-i.y)),i=h):i=null}}let h=Nn.scale.x,g=n(new x),_=r(new x),v=h*i/Math.sqrt(Math.max(1e-30,_*_-h*h)),y=[];for(let[e,{group:t}]of J){if(e===G()||!t.visible)continue;let o=n(t.position),s=r(t.position),c=t.scale.x*i/Math.max(1e-30,s),l=ir.children.find(t=>t.userData.planet===e),u=1/0,d=1/0;if(l)for(let e of l.userData.centerlines){u=Math.min(u,e.length());let t=n(e);t.z>=-1&&t.z<=1&&r(e)>0&&(d=Math.min(d,Math.hypot(t.x-g.x,t.y-g.y)))}y.push({name:e,worldClear:t.position.length()-t.scale.x-h,orbitClear:u-h,orbitOpacity:l?.material.opacity??0,orbitVisible:!!l?.visible&&ir.visible,screenClear:Math.hypot(o.x-g.x,o.y-g.y)-c-v,orbitScreenClear:d-v,px:c,onScreen:a(o)})}let S=(e,t)=>{if(!t)return null;let r=t.userData.centerlines,i=0,o=r.map(t=>n(t.clone().add(e.position)));for(let e of o)a(e)&&i++;return{n:o.length,inside:i,firstOn:a(o[0]),lastOn:a(o.at(-1)),first:o[0],last:o.at(-1)}},C=X.children.find(e=>e.userData.kind===`band-rail`),w=C?C.userData.centerlines.map(e=>n(e.clone().add(X.position))):[],T=(e,t)=>{let n=1/0;for(let r=0;r+1<w.length;r+=2){let i=w[r],a=w[r+1];i.z<-1||i.z>1||a.z<-1||a.z>1||(n=Math.min(n,m({x:e,y:t},i,a)))}return n},ee=vr.filter(e=>e.screen).map(e=>({key:e.key,kind:e.kind,x:e.screen.x,y:e.screen.y,railPx:T(e.screen.x,e.screen.y)})),E=[];for(let e of Z){if(e.role!==`tick`||!e.tick||e.node.style.display===`none`)continue;let t=/translate\(([-\d.e]+)px,\s*([-\d.e]+)px\)/.exec(e.node.style.transform);if(!t)continue;let r=e.tick.time,i=n(K(W(G(),r),B.calendarOuter));E.push({text:e.node.textContent,time:r,x:+t[1],y:+t[2],rimX:i.x,rimY:i.y})}let te=Y.children.map(e=>({kind:e.userData.kind,n:e.userData.ticks?.length,alpha:e.material.opacity})),D=0;for(let e of[Y,X,ar])if(e.visible)for(let t of e.children){let r=t.userData.centerlines;if(r&&t.visible)for(let t of r)a(n(t.clone().add(e.position)))&&D++}return{zoom:B.zoom,unit:B.unit,pitch:B.pitch/q,yaw:B.yaw/q,w:e,h:t,earth:{x:s.x,y:s.y,r:u,wanted:B.globeRadiusPx,cap:B.earthCap??null},hand:{visible:Si.visible,overlapPx:d,gapPx:f,visiblePx:p,end:B.handScreen?{x:B.handScreen.endX,y:B.handScreen.endY}:null},sun:{worldR:h,px:v,x:g.x,y:g.y},bodies:y,orbit:S(ar,ar.children[0]),outerRail:S(X,C),calendarInside:D,markers:ee,tickLabels:E,tickAlpha:te,cameraDistance:B.cameraDistance}},getPlanetScreens(){return[...J].map(([e,{group:t}])=>{let n=t.position.clone().project(U);return{name:e,x:(n.x*.5+.5)*b.clientWidth,y:(-n.y*.5+.5)*b.clientHeight,z:n.z,visible:t.visible}})},getOrbitScreens(){let e=[];for(let t of[ir,ar])for(let n of t.children){let r=n.userData.centerlines??n.userData.polyline,i=[];for(let e=0;e<r.length;e++){n.updateMatrixWorld();let t=r[e].clone().applyMatrix4(n.matrixWorld).project(U);i.push({x:(t.x*.5+.5)*b.clientWidth,y:(-t.y*.5+.5)*b.clientHeight,z:t.z})}e.push({name:t===ar?G():n.userData.planet,points:i})}return e},getRadialScreen(e){if(B.calendarOuter==null)return null;let t=b.clientWidth,n=b.clientHeight,r=e=>{let r=e.clone().project(U);return{x:(r.x*.5+.5)*t,y:(-r.y*.5+.5)*n,z:r.z}},i=W(G(),+e);return{a:r(i),b:r(K(i,B.calendarOuter))}},getGlobeOffset(){return J.get(G()).group.position.distanceTo(W(G()))},getOrbitPosition(e){let t=W(`earth`,+new Date(e));return{x:t.x,y:t.y,z:t.z}},getOrbitScreen(e){let t=W(`earth`,+new Date(e)).project(U);return{x:(t.x*.5+.5)*b.clientWidth,y:(-t.y*.5+.5)*b.clientHeight,z:t.z}},getState(){return{...B,...H,location:cr.visible?sr:null,iso:new Date(B.date).toISOString(),eventArcCount:or.children.length,eventArcs:or.children.map(e=>({...e.userData})),markerData:vr.map(e=>({key:e.key,kind:e.kind,start:e.start.toISOString(),end:e.end.toISOString()})),focusPosition:nt(G(),new Date(B.date),{earthEccentricity:B.eccentricity}),annualRuler:{opacity:Math.max(0,...X.children.filter(e=>e.userData.kind===`annual-week-ruler`).map(e=>e.material.opacity||0)),visible:X.children.some(e=>e.userData.kind===`annual-week-ruler`&&e.visible),count:X.children.filter(e=>e.userData.kind===`annual-week-ruler`).length,weekLines:B.weekLineCount},outerRailEnds:(()=>{let e=X.children.find(e=>e.userData.centerlines);if(!e)return null;let t=e.userData.centerlines,n=e=>{let t=e.clone().add(X.position).project(U);return{x:(t.x*.5+.5)*b.clientWidth,y:(-t.y*.5+.5)*b.clientHeight,z:t.z}};return{first:n(t[0]),last:n(t.at(-1))}})(),tickEndsVsRail:(()=>{if(B.calendarSpacing==null)return null;let e=[];for(let t of Y.children){let n=t.userData.centerlines;for(let r=0;r+1<n.length&&e.length<400;r+=2){let i=n[r].clone().add(Y.position).project(U),a=n[r+1].clone().add(Y.position).project(U),o=(i.x*.5+.5)*b.clientWidth,s=(-i.y*.5+.5)*b.clientHeight,c=(a.x*.5+.5)*b.clientWidth,l=(-a.y*.5+.5)*b.clientHeight;if(!(o>0&&o<b.clientWidth&&s>0&&s<b.clientHeight&&i.z<1))continue;let u=Math.hypot(c-o,l-s);e.push({kind:t.userData.kind,x:Math.round(o),y:Math.round(s),tickLen:+u.toFixed(1),dir:[+(c-o).toFixed(1),+(l-s).toFixed(1)]})}}return{outerRim:B.calendarOuter,rows:e}})(),tickGeom:Y.children.map(e=>{let t=e.userData.centerlines,n=e=>{let t=e.clone().add(Y.position).project(U);return{x:(t.x*.5+.5)*b.clientWidth,y:(-t.y*.5+.5)*b.clientHeight,z:t.z}},r=[],i=[];for(let e=0;e+1<t.length;e+=2){let a=n(t[e]),o=n(t[e+1]);a&&o&&a.z<1&&o.z<1&&(r.push(+Math.hypot(o.x-a.x,o.y-a.y).toFixed(1)),i.push({a:[+a.x.toFixed(0),+a.y.toFixed(0)],b:[+o.x.toFixed(0),+o.y.toFixed(0)]}))}return{kind:e.userData.kind,count:t.length/2,screenLens:r.slice(0,60),segs:i.filter(e=>e.a[0]>0&&e.a[0]<b.clientWidth&&e.a[1]>0&&e.a[1]<b.clientHeight).slice(0,80)}}),bandRails:X.children.filter(e=>e.userData.kind===`band-rail`).map(e=>{let t=e.userData.centerlines,n=e=>{let t=e.clone().add(X.position).project(U);return{x:(t.x*.5+.5)*b.clientWidth,y:(-t.y*.5+.5)*b.clientHeight,z:t.z}},r=e=>n(t[Math.floor((t.length-1)*e)]);return{side:e.userData.side,visible:e.visible,opacity:e.material?.opacity,samples:Array.from({length:49},(e,t)=>r(t/48))}}),orbitCenter:en().toArray(),outerMarkers:X.children.filter(e=>e.userData.outerMarker).map(e=>({role:e.userData.outerMarker.role,time:e.userData.outerMarker.time,world:e.position.clone().add(X.position).toArray(),screen:(()=>{let t=e.position.clone().add(X.position).project(U);return{x:(t.x*.5+.5)*b.clientWidth,y:(-t.y*.5+.5)*b.clientHeight,z:t.z}})()})),geometries:Wt.info.memory.geometries,textures:Wt.info.memory.textures}},destroy(){Ie=!0,clearTimeout(Ba),clearTimeout(uo),Re!==null&&clearTimeout(Re),V!==null&&cancelAnimationFrame(V),Le!==null&&cancelAnimationFrame(Le);for(let e of ze)`cancelIdleCallback`in window?cancelIdleCallback(e):clearTimeout(e);Oo.disconnect(),window.removeEventListener(`keydown`,ho),b.removeEventListener(`wheel`,Ra),b.removeEventListener(`pointerdown`,so),b.removeEventListener(`pointermove`,co),b.removeEventListener(`pointerup`,fo),b.removeEventListener(`pointercancel`,po),b.removeEventListener(`pointerleave`,mo),b.removeEventListener(`gesturestart`,So),b.removeEventListener(`gesturechange`,Co),b.removeEventListener(`gestureend`,wo),b.removeEventListener(`gesturecancel`,wo),To(),clearTimeout(Ka),u(`pointer`),u(`gesture`),u(`native`),b.removeEventListener(`webglcontextlost`,go),b.removeEventListener(`webglcontextrestored`,_o),window.__circalPinch===xo&&(vo?window.__circalPinch=vo:delete window.__circalPinch),delete _.circalEventProjection,delete _.circalEventProjectionStamp,delete _.circalEventAnchors,delete _.circalDayProjection;for(let e of vr)e.node.remove();for(let{node:e,leader:t}of Z)e.remove(),t?.remove();Kr(),Q.remove(),Ei.remove();for(let{node:e,leader:t}of Cr.values())e.remove(),t.remove();wr.remove();let e=new Set,t=new Set;Vt.traverse(n=>{n.geometry&&e.add(n.geometry);for(let e of[].concat(n.material||[]))e&&t.add(e)});for(let t of e)t.dispose();for(let e of t)e.dispose();for(let e of Be)e.dispose();Ln.material.map?.dispose(),zn.material.map?.dispose(),rr.material.dispose(),Wt.dispose(),Ve&&(Ve.memoryAfterDisposal.push({...Wt.info.memory}),Ve.disposed++,Ve.active--),Wt.forceContextLoss()}}}export{Se as a,Ce as i,wt as n,xe as r,Pt as t};
//# sourceMappingURL=CalendarSolar3D-CEKyCwJw.js.map