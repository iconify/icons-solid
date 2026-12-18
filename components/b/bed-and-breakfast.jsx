import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_bh73prh.css';
import '../../css/r/rmriee5jk.css';
import '../../css/s/s7gy-bqpa.css';
import '../../css/n/n6o3tccco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_bh73prh"/><path class="rmriee5jk"/><path class="s7gy-bqpa"/><path class="n6o3tccco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bed-and-breakfast"} {...others} />);
}

export default Component;
