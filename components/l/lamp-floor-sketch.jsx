import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qc3-xj6-i.css';
import '../../css/m/mxdv7qadd.css';
import '../../css/h/hpbxmhb5n.css';
import '../../css/c/c9c98qbqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="qc3-xj6-i wm-deco"/><path class="mxdv7qadd wm-k"/><path class="hpbxmhb5n wm-k"/><path class="c9c98qbqi wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lamp-floor-sketch"} {...others} />);
}

export default Component;
