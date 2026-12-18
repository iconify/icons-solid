import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vxh-ftnjv.css';
import '../../css/t/t95wvvbrq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vxh-ftnjv"/><path class="t95wvvbrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-down-left"} {...others} />);
}

export default Component;
