import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z87tm_vbd.css';
import '../../css/w/whfjimcrd.css';
import '../../css/i/iwd3nxazu.css';
import '../../css/a/a8joulb0a.css';
import '../../css/w/w73iv4bfc.css';
import '../../css/w/w3b7au2xd.css';
import '../../css/m/mwwdyfbfu.css';
import '../../css/r/rz_l8r3ud.css';
import '../../css/r/r612cabnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="z87tm_vbd"/><path class="whfjimcrd"/><path class="iwd3nxazu"/><path class="a8joulb0a wm-shine"/><path class="w73iv4bfc wm-k"/><path class="w3b7au2xd wm-k"/><path class="mwwdyfbfu"/><path class="rz_l8r3ud wm-shine"/><path class="r612cabnj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:dolphin"} {...others} />);
}

export default Component;
