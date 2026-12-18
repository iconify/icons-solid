import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvpiawbws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvpiawbws"/><line x1="11" x2="10" y1="18.5" y2="21"/><line x1="14.5" x2="13.5" y1="18.5" y2="21"/><line x1="18" x2="17" y1="18.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-moon-rain"} {...others} />);
}

export default Component;
