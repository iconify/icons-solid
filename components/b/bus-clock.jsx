import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l9x5vk0zq.css';
import '../../css/h/h4qqidb6i.css';
import '../../css/d/dpblx9k-f.css';
import '../../css/v/vvc-0gm3n.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l9x5vk0zq"/><line x1="5" x2="19" y1="7" y2="7"/><path class="h4qqidb6i"/><circle class="dpblx9k-f"/><line x1="8" x2="8" y1="18.5" y2="20.5"/><path class="vvc-0gm3n"/><path class="am7e-zb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bus-clock"} {...others} />);
}

export default Component;
