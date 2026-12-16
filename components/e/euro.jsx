import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p6dhlqbtd.css';
import '../../css/h/hjp_0mr0w.css';
import '../../css/w/wg-8r2bsi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="p6dhlqbtd wm-k"/><path class="hjp_0mr0w wm-a"/><path class="wg-8r2bsi wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:euro"} {...others} />);
}

export default Component;
