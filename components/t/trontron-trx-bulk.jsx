import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jguzaactp.css';
import '../../css/j/j0c6oxb_y.css';
import '../../css/u/u7d2vab-k.css';
import '../../css/k/k14_8ub6i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jguzaactp"/><path class="j0c6oxb_y"/><path class="u7d2vab-k"/><path class="k14_8ub6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trontron-trx-bulk"} {...others} />);
}

export default Component;
