import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e3cjk6bzz.css';
import '../../css/i/ihpn8ek8a.css';
import '../../css/u/uyzfcrbnn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e3cjk6bzz"/><path class="ihpn8ek8a"/><path class="uyzfcrbnn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:login-2-outline"} {...others} />);
}

export default Component;
