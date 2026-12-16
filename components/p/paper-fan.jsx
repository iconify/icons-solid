import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tsvf1-k4e.css';
import '../../css/f/fhxy51bnc.css';
import '../../css/t/ty47v435k.css';
import '../../css/q/qmn1jmbvx.css';
import '../../css/p/p1qrv8byt.css';
import '../../css/h/hautu-r8d.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="tsvf1-k4e"/><path class="fhxy51bnc wm-s"/><path class="ty47v435k wm-shine"/><path class="qmn1jmbvx wm-k"/><path class="p1qrv8byt wm-a"/><path class="hautu-r8d wm-s"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:paper-fan"} {...others} />);
}

export default Component;
