import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cxsbytbra.css';
import '../../css/m/mkrn8lbjm.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cxsbytbra"/><path class="mkrn8lbjm"/><path class="y8koknbkr"/><path class="is8r5ibtx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-bulk"} {...others} />);
}

export default Component;
