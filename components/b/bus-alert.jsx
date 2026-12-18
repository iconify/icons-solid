import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l9x5vk0zq.css';
import '../../css/h/h4qqidb6i.css';
import '../../css/d/dpblx9k-f.css';
import '../../css/c/cubv_ibhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l9x5vk0zq"/><line x1="5" x2="19" y1="7" y2="7"/><path class="h4qqidb6i"/><circle class="dpblx9k-f"/><line x1="8" x2="8" y1="18.5" y2="20.5"/><path class="cubv_ibhf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bus-alert"} {...others} />);
}

export default Component;
