import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tdz9v5bjp.css';
import '../../css/d/dbl6ebcyi.css';
import '../../css/k/kzhburmbu.css';
import '../../css/p/ptl1b_wvq.css';
import '../../css/o/o0b413gcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="tdz9v5bjp"/><path class="dbl6ebcyi wm-shine"/><path class="kzhburmbu wm-k"/><path class="ptl1b_wvq wm-a"/><path class="o0b413gcn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:crayon"} {...others} />);
}

export default Component;
