import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/m6bc7rb-w.css';
import '../../css/d/dtvjouc9z.css';
import '../../css/u/u9prk0bvw.css';
import '../../css/j/jp3x6ibiu.css';
import '../../css/b/bhhrc_b6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="m6bc7rb-w"/><path class="dtvjouc9z"/><path class="u9prk0bvw"/><path class="jp3x6ibiu"/><path class="bhhrc_b6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-connection-twotone"} {...others} />);
}

export default Component;
