import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vmk7neyay.css';
import '../../css/j/ju7v7klts.css';
import '../../css/o/oiu-3i4pj.css';
import '../../css/y/y6y_ajbni.css';
import '../../css/u/uadefenvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vmk7neyay"/><path class="ju7v7klts"/><path class="oiu-3i4pj"/><path class="y6y_ajbni"/><path class="uadefenvd"/><path class="vmk7neyay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mirror-round-duotone"} {...others} />);
}

export default Component;
