import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k4-nqmb7i.css';
import '../../css/u/ua2g1fjxu.css';
import '../../css/x/x7edwmc1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k4-nqmb7i"/><path class="ua2g1fjxu"/><path class="x7edwmc1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wind-2-bold"} {...others} />);
}

export default Component;
