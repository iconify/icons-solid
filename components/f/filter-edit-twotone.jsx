import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dhytr074o.css';
import '../../css/u/u8s2g6bxj.css';
import '../../css/i/idfl8xrux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dhytr074o"/><path class="u8s2g6bxj"/><path class="idfl8xrux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-edit-twotone"} {...others} />);
}

export default Component;
