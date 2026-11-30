import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oyb-ncgiy.css';
import '../../css/e/ey45k9b5w.css';
import '../../css/f/fsc2y0boq.css';
import '../../css/q/qtj-xccdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oyb-ncgiy"/><path class="ey45k9b5w"/><path class="fsc2y0boq"/><path class="qtj-xccdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-out-up-right-duotone"} {...others} />);
}

export default Component;
