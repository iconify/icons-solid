import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qmbkmjdrx.css';
import '../../css/o/o18hzqbxf.css';
import '../../css/r/rh9cileug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qmbkmjdrx"/><path class="o18hzqbxf"/><path class="rh9cileug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-minus-bulk"} {...others} />);
}

export default Component;
