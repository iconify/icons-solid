import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg7p7jjhb.css';
import '../../css/m/mgdp1pz8x.css';
import '../../css/s/so-kkeban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gg7p7jjhb"/><line x1="10.5" x2="13.5" y1="7.5" y2="7.5"/><rect class="mgdp1pz8x"/><path class="so-kkeban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:audio-jack"} {...others} />);
}

export default Component;
