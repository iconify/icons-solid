import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xm9izwb1o.css';
import '../../css/e/e_jvt6jrv.css';
import '../../css/s/sk7mcjbbx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xm9izwb1o"/><path class="e_jvt6jrv"/><path class="sk7mcjbbx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:walker"} {...others} />);
}

export default Component;
