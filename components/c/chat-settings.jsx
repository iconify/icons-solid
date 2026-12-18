import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pdvs6-vwo.css';
import '../../css/y/yghwbpbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pdvs6-vwo"/><line x1="8" x2="16" y1="9.25" y2="9.25"/><line x1="8" x2="13" y1="12.75" y2="12.75"/><path class="yghwbpbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chat-settings"} {...others} />);
}

export default Component;
