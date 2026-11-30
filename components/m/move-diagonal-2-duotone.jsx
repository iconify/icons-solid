import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pu9d3fb0f.css';
import '../../css/v/vsb9_-ifk.css';
import '../../css/f/fhsudedww.css';
import '../../css/r/rhoxld16y.css';
import '../../css/c/ct1bxcbac.css';
import '../../css/e/edg0x3nuq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pu9d3fb0f"/><path class="vsb9_-ifk"/><path class="fhsudedww"/><path class="rhoxld16y"/><path class="ct1bxcbac"/><path class="edg0x3nuq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:move-diagonal-2-duotone"} {...others} />);
}

export default Component;
