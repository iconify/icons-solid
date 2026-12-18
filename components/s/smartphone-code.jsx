import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tx62z9bis.css';
import '../../css/h/hiwphggrh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tx62z9bis"/><path class="hiwphggrh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smartphone-code"} {...others} />);
}

export default Component;
