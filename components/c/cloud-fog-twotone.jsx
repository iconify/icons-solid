import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sba716bkm.css';
import '../../css/t/tbwh06bds.css';
import '../../css/v/vdvjumuwj.css';
import '../../css/d/d-_8bsy1e.css';
import '../../css/u/uh0i__bfg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="sba716bkm"/><path class="tbwh06bds"/><path class="vdvjumuwj"/><path class="d-_8bsy1e"/><path class="uh0i__bfg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-fog-twotone"} {...others} />);
}

export default Component;
