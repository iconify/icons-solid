import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pu4c23bji.css';
import '../../css/p/pdc5y4b1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pu4c23bji"/><rect class="pdc5y4b1j"/><line x1="17.5" x2="17.5" y1="15" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trackball"} {...others} />);
}

export default Component;
