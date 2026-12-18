import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_ovf_b8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5" x2="5" y1="3" y2="21"/><path class="h_ovf_b8f"/><line x1="10" x2="10" y1="5.36" y2="12.31"/><line x1="14.75" x2="14.75" y1="6.18" y2="11.66"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:windsock"} {...others} />);
}

export default Component;
