import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1lxjpbnc.css';
import '../../css/r/rs-d_y_0o.css';
import '../../css/z/zgegdolie.css';
import '../../css/m/m7mr37bqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q1lxjpbnc"/><circle class="rs-d_y_0o"/><path class="zgegdolie"/><rect class="m7mr37bqu"/><line x1="4" x2="20" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:remote-work"} {...others} />);
}

export default Component;
