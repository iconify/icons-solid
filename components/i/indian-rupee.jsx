import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hgsuqx9ph.css';
import '../../css/s/s5ur64nst.css';
import '../../css/t/tgsx53bsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="hgsuqx9ph wm-k"/><path class="s5ur64nst wm-a"/><path class="tgsx53bsj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:indian-rupee"} {...others} />);
}

export default Component;
