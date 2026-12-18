import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl741l90m.css';
import '../../css/t/tdwpezbwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kl741l90m"/><path class="tdwpezbwh"/><line x1="6.914" x2="11.722" y1="12.278" y2="17.086"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paint-tube"} {...others} />);
}

export default Component;
