import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vuvw6540m.css';
import '../../css/t/tti6z5b5n.css';
import '../../css/p/pfmxle_1l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="vuvw6540m wm-k"/><path class="tti6z5b5n wm-a"/><path class="pfmxle_1l wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:split"} {...others} />);
}

export default Component;
