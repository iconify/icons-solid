import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsu9tz82r.css';
import '../../css/h/h8at-9bec.css';
import '../../css/u/uo9ay9mnl.css';
import '../../css/x/x64w0obso.css';
import '../../css/a/a6rtahbog.css';
import '../../css/q/qjib61blw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dsu9tz82r"/><path class="h8at-9bec"/><path class="uo9ay9mnl"/><path class="x64w0obso"/><path class="a6rtahbog"/><path class="qjib61blw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:split-horizontal-duotone"} {...others} />);
}

export default Component;
