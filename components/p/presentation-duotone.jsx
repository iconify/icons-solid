import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nity_-cbm.css';
import '../../css/y/yv0l18bcs.css';
import '../../css/l/lxv4hb_ve.css';
import '../../css/x/xhdllw1aw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nity_-cbm"/><path class="yv0l18bcs"/><path class="lxv4hb_ve"/><path class="xhdllw1aw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:presentation-duotone"} {...others} />);
}

export default Component;
