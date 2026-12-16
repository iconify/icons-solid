import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/t/tdti23btk.css';
import '../../css/z/zmalbab2t.css';
import '../../css/h/h4wtccbdi.css';
import '../../css/l/luhse5gje.css';
import '../../css/h/hghldebog.css';
import '../../css/p/pdv3w7vnu.css';
import '../../css/w/w-5ciabzv.css';
import '../../css/y/ywbxdmmah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGsu7gbyMG" x1="0" x2="0" y1="6" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVG7w1PUcRs" x1="3.5" x2="20.5" y1="6" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path stroke="url(#SVG7w1PUcRs)" class="tdti23btk wm-k"/><path stroke="url(#SVGsu7gbyMG)" class="wm-k zmalbab2t"/><path class="h4wtccbdi wm-k"/><path fill="url(#SVGsu7gbyMG)" stroke="url(#SVG7w1PUcRs)" class="luhse5gje wm-k"/><path class="hghldebog wm-k"/><path class="pdv3w7vnu wm-k"/><path class="w-5ciabzv wm-k"/><path class="wm-shine ywbxdmmah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:worm"} {...others} />);
}

export default Component;
