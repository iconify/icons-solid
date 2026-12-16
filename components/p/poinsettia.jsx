import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/ol7-5zbjo.css';
import '../../css/p/pt7c9b1eg.css';
import '../../css/w/w7h1gjbom.css';
import '../../css/v/vu63tokel.css';
import '../../css/n/n91w8ab-x.css';
import '../../css/b/bz-_jo4mb.css';
import '../../css/v/v-v_6oblr.css';
import '../../css/m/mneuh7b4a.css';
import '../../css/r/rrirkccie.css';
import '../../css/b/bdfkihjaj.css';
import '../../css/b/b17gx5blf.css';
import '../../css/g/gpj0v2hwq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ol7-5zbjo wm-a"/><path class="pt7c9b1eg wm-a"/><path class="w7h1gjbom wm-a"/><path class="vu63tokel wm-k"/><path class="n91w8ab-x wm-k"/><path class="bz-_jo4mb wm-k"/><path class="v-v_6oblr wm-k"/><path class="mneuh7b4a wm-k"/><path class="rrirkccie wm-shine"/><path class="bdfkihjaj wm-s"/><path class="b17gx5blf wm-s"/><path class="gpj0v2hwq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:poinsettia"} {...others} />);
}

export default Component;
