import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zzbc-l-9l.css';
import '../../css/h/hq1mpsbbf.css';
import '../../css/v/vv3pd41wg.css';
import '../../css/g/glwwmsgdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zzbc-l-9l"/><path class="hq1mpsbbf"/><path class="vv3pd41wg"/><path class="glwwmsgdz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:computing-bulk"} {...others} />);
}

export default Component;
