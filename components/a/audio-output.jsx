import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5q-6vbrf.css';
import '../../css/y/y58k7bb-w.css';
import '../../css/l/l5goj9tdn.css';
import '../../css/l/lw5q9cc5m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="m5q-6vbrf"/><circle class="y58k7bb-w"/><circle class="l5goj9tdn"/><line x1="16" x2="21" y1="12" y2="12"/><path class="lw5q9cc5m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:audio-output"} {...others} />);
}

export default Component;
