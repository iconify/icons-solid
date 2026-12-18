import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iq7f3iqnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="6" y2="6"/><line x1="3.5" x2="13" y1="11" y2="11"/><line x1="3.5" x2="9" y1="16" y2="16"/><path class="iq7f3iqnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:grammar-check"} {...others} />);
}

export default Component;
