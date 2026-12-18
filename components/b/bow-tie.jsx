import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/heighzz2f.css';
import '../../css/n/nmvj1lbic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="heighzz2f"/><rect class="nmvj1lbic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bow-tie"} {...others} />);
}

export default Component;
