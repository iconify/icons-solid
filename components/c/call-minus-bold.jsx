import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qmbkmjdrx.css';
import '../../css/x/x1ulq7zja.css';
import '../../css/r/rh9cileug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qmbkmjdrx"/><path class="x1ulq7zja"/><path class="rh9cileug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-minus-bold"} {...others} />);
}

export default Component;
