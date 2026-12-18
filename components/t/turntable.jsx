import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/t/tx2mynt0y.css';
import '../../css/t/t5oh4o42b.css';
import '../../css/i/itdp0abav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="tx2mynt0y"/><circle class="t5oh4o42b"/><path class="itdp0abav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:turntable"} {...others} />);
}

export default Component;
