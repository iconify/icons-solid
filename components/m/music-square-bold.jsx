import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/damiv_bfn.css';
import '../../css/w/w49dqcysz.css';
import '../../css/e/e1k1e0bmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="damiv_bfn"/><path class="w49dqcysz"/><path class="e1k1e0bmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-bold"} {...others} />);
}

export default Component;
