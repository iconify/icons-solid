import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/elad3ybqp.css';
import '../../css/i/i7x-64p2x.css';
import '../../css/o/o18hzqbxf.css';
import '../../css/r/rh9cileug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="elad3ybqp"/><path class="i7x-64p2x"/><path class="o18hzqbxf"/><path class="rh9cileug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-calling-bulk"} {...others} />);
}

export default Component;
