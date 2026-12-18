import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl68b0b6w.css';
import '../../css/a/akzqxxb0w.css';
import '../../css/l/ltth-xonc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kl68b0b6w"/><rect class="akzqxxb0w"/><path class="ltth-xonc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:concierge-bell"} {...others} />);
}

export default Component;
