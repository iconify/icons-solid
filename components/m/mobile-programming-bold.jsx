import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rs_2lm3cv.css';
import '../../css/c/cgo3-4lly.css';
import '../../css/i/ir5gm-nvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rs_2lm3cv"/><path class="cgo3-4lly"/><path class="ir5gm-nvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-programming-bold"} {...others} />);
}

export default Component;
