import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vfd1-slxa.css';
import '../../css/q/qwq6f0xiz.css';
import '../../css/h/hy4x90b4g.css';
import '../../css/t/tsiufjb-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vfd1-slxa"/><path class="qwq6f0xiz"/><path class="hy4x90b4g"/><path class="tsiufjb-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-slash-bulk"} {...others} />);
}

export default Component;
