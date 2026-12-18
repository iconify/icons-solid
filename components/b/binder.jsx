import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrdcgcu4a.css';
import '../../css/n/np5-m8bdl.css';
import '../../css/k/km8emob2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wrdcgcu4a"/><rect class="np5-m8bdl"/><circle class="km8emob2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:binder"} {...others} />);
}

export default Component;
