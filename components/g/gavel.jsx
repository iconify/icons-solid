import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k-ugg3b_x.css';
import '../../css/p/p8_kr4cwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k-ugg3b_x"/><line x1="10.5" x2="18.5" y1="10.5" y2="18.5"/><rect class="p8_kr4cwx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gavel"} {...others} />);
}

export default Component;
