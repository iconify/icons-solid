import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wv54r-bsc.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/q/qlnie9bzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wv54r-bsc"/><path class="z3xgsmbkk"/><path class="qlnie9bzd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-tick-outline"} {...others} />);
}

export default Component;
