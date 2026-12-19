import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m2r18pbyn.css';
import '../../css/u/uygnymbty.css';
import '../../css/e/eg6_9zb4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m2r18pbyn"/><path class="uygnymbty"/><path class="eg6_9zb4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:siacoin-sc-bold"} {...others} />);
}

export default Component;
