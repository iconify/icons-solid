import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u2za87bvg.css';
import '../../css/y/yoa7hutwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u2za87bvg"/><path class="yoa7hutwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tornado-alert"} {...others} />);
}

export default Component;
