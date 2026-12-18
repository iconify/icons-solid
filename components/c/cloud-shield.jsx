import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxom_vlok.css';
import '../../css/u/uk7hr0bhv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lxom_vlok"/><path class="uk7hr0bhv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-shield"} {...others} />);
}

export default Component;
