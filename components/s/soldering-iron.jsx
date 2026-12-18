import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t6fhtp0og.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t6fhtp0og"/><line x1="10.32" x2="5.45" y1="13.68" y2="18.55"/><line x1="14.18" x2="17.21" y1="6.79" y2="9.82"/><line x1="12.17" x2="15.19" y1="8.81" y2="11.83"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:soldering-iron"} {...others} />);
}

export default Component;
