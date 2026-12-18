import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kdxku_wtz.css';
import '../../css/s/shxjwv2xi.css';
import '../../css/u/uoee961up.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kdxku_wtz"/><path class="shxjwv2xi"/><circle class="uoee961up"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lost-and-found"} {...others} />);
}

export default Component;
