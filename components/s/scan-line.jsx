import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/y/yys__yant.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="l9lv5_bcf wm-k"/><path class="wm-a x26a8iq1c"/><path class="wm-deco yys__yant"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:scan-line"} {...others} />);
}

export default Component;
