import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4h0en3ea.css';
import '../../css/q/q0h88ubjs.css';
import '../../css/l/l-_od8b0l.css';
import '../../css/l/l04l4iqam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="k4h0en3ea"/><path class="q0h88ubjs"/><circle class="l-_od8b0l"/><circle class="l04l4iqam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:movie-camera"} {...others} />);
}

export default Component;
