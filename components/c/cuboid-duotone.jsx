import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t50u13bhc.css';
import '../../css/x/xdgau2blj.css';
import '../../css/w/w8n7905bv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t50u13bhc"/><path class="xdgau2blj"/><path class="w8n7905bv"/><path class="t50u13bhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cuboid-duotone"} {...others} />);
}

export default Component;
