import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/v8m7inbfb.css';
import '../../css/r/rpdx0gq6z.css';
import '../../css/r/r2d67x-so.css';
import '../../css/w/wtf2aqptx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="v8m7inbfb"/><path class="rpdx0gq6z wm-k"/><path class="r2d67x-so wm-a"/><path class="wm-deco wtf2aqptx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chinese-knot"} {...others} />);
}

export default Component;
