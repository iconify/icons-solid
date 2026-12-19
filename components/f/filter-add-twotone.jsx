import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vn2v1qwvq.css';
import '../../css/q/qbnlo887d.css';
import '../../css/i/i3do4-bhm.css';
import '../../css/h/hkgdy5znz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="vn2v1qwvq"/><path class="qbnlo887d"/><path class="i3do4-bhm"/><path class="hkgdy5znz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-add-twotone"} {...others} />);
}

export default Component;
