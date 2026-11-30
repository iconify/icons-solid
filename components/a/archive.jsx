import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e_p-jesxv.css';
import '../../css/c/cfdkj1bhe.css';
import '../../css/y/y0y0ccsoe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e_p-jesxv"/><path class="cfdkj1bhe"/><path class="y0y0ccsoe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:archive"} {...others} />);
}

export default Component;
