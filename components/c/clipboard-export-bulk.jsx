import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i0v3-sbjh.css';
import '../../css/q/q01io_0oy.css';
import '../../css/u/uiyqq5bcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i0v3-sbjh"/><path class="q01io_0oy"/><path class="uiyqq5bcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-export-bulk"} {...others} />);
}

export default Component;
