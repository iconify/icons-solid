import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t79bdvuhb.css';
import '../../css/e/egqaq7b_b.css';
import '../../css/m/m0-4g3brk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t79bdvuhb"/><path class="egqaq7b_b"/><path class="m0-4g3brk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-horizontal-2-bold"} {...others} />);
}

export default Component;
