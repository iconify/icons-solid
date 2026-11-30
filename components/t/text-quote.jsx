import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tifs31qnz.css';
import '../../css/u/u5c5o9bhk.css';
import '../../css/e/e20973bpd.css';
import '../../css/o/oqllb_brw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tifs31qnz"/><path class="u5c5o9bhk"/><path class="e20973bpd"/><path class="oqllb_brw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:text-quote"} {...others} />);
}

export default Component;
