import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k17urnbuc.css';
import '../../css/q/qgvifgbek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k17urnbuc"/><path class="qgvifgbek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:earth-layers"} {...others} />);
}

export default Component;
