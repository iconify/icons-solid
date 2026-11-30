import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vdre5g_ef.css';
import '../../css/e/e_u2dmbxd.css';
import '../../css/r/rwmwf3bvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vdre5g_ef"/><path class="e_u2dmbxd"/><path class="vdre5g_ef"/><path class="rwmwf3bvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-search-2-duotone"} {...others} />);
}

export default Component;
