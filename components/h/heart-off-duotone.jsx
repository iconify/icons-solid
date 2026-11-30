import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/resclzqco.css';
import '../../css/m/mpkx_peku.css';
import '../../css/h/hh8x6woxl.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="resclzqco"/><path class="mpkx_peku"/><path class="hh8x6woxl"/><path class="sxs-rfblv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:heart-off-duotone"} {...others} />);
}

export default Component;
