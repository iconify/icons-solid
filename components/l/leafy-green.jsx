import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n3celub9k.css';
import '../../css/x/xphfgvbpc.css';
import '../../css/t/ta7pzvarb.css';
import '../../css/n/nenybebgx.css';
import '../../css/j/jhlmv4beo.css';
import '../../css/n/nudfyhluf.css';
import '../../css/w/w24301qkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="n3celub9k wm-k"/><path class="wm-deco xphfgvbpc"/><path class="ta7pzvarb wm-k"/><path class="nenybebgx wm-k"/><path class="jhlmv4beo wm-shadow"/><path class="nudfyhluf wm-shine"/><path class="w24301qkm wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:leafy-green"} {...others} />);
}

export default Component;
