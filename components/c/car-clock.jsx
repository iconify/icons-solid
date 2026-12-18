import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o1ggwzbvo.css';
import '../../css/s/seobvyb4q.css';
import '../../css/v/vvc-0gm3n.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o1ggwzbvo"/><circle class="seobvyb4q"/><line x1="5.5" x2="18" y1="10.5" y2="10.5"/><line x1="11.5" x2="11.5" y1="6" y2="10.5"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car-clock"} {...others} />);
}

export default Component;
