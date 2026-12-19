import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gv2bidbok.css';
import '../../css/d/d24g9rmtc.css';
import '../../css/g/gowsttcbs.css';
import '../../css/h/hvwztvblc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gv2bidbok"/><path class="d24g9rmtc"/><path class="gowsttcbs"/><path class="hvwztvblc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-bold"} {...others} />);
}

export default Component;
