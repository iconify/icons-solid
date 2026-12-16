import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pqhzlkrmx.css';
import '../../css/y/ynufu420n.css';
import '../../css/m/mwociv_xe.css';
import '../../css/w/w-x3gdboj.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pqhzlkrmx"/><path class="wm-shine ynufu420n"/><path class="mwociv_xe wm-k"/><path class="w-x3gdboj wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:face-mask"} {...others} />);
}

export default Component;
