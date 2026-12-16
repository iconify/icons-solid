import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xc4vamc_j.css';
import '../../css/a/a8x5t_b-l.css';
import '../../css/w/wwhv6_kpd.css';
import '../../css/e/eid1twrme.css';
import '../../css/h/hy0vflbxo.css';
import '../../css/v/vzn7c9bvp.css';
import '../../css/y/y7bo3sbfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k xc4vamc_j"/><path class="a8x5t_b-l wm-s"/><path class="wm-k wwhv6_kpd"/><path class="eid1twrme wm-k"/><path class="hy0vflbxo wm-s"/><path class="vzn7c9bvp wm-shadow"/><path class="wm-shine y7bo3sbfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:ticket-check"} {...others} />);
}

export default Component;
