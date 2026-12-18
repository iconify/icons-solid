import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tjmgi4b-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="19" x2="14" y1="2.71" y2="11.37"/><path class="tjmgi4b-w"/><line x1="9.38" x2="15.87" y1="11.87" y2="15.62"/><line x1="11.11" x2="8.18" y1="12.87" y2="16.95"/><line x1="14.14" x2="12.07" y1="14.62" y2="19.2"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:broom"} {...others} />);
}

export default Component;
