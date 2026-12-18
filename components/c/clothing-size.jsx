import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rt75mfbou.css';
import '../../css/w/wani3qboz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rt75mfbou"/><path class="wani3qboz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clothing-size"} {...others} />);
}

export default Component;
