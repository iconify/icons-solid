import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u9c7lsb8x.css';
import '../../css/c/cdlud1bch.css';
import '../../css/c/cl7k6p2hq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u9c7lsb8x"/><path class="cdlud1bch"/><path class="cl7k6p2hq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-swap-horizontal-bulk"} {...others} />);
}

export default Component;
