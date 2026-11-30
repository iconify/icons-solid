import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ugqyk1lne.css';
import '../../css/e/e_p-jesxv.css';
import '../../css/j/j1pa82bfe.css';
import '../../css/d/dczjb5bms.css';
import '../../css/y/y_o-wpb0w.css';
import '../../css/r/ricsl-blc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ugqyk1lne"/><path class="e_p-jesxv"/><path class="e_p-jesxv"/><path class="j1pa82bfe"/><path class="dczjb5bms"/><path class="y_o-wpb0w"/><path class="ricsl-blc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:archive-arrow-down-duotone"} {...others} />);
}

export default Component;
