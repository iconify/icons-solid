import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o583htbnd.css';
import '../../css/z/zr8ze3fet.css';
import '../../css/x/x1455jvuw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o583htbnd"/><line x1="12" x2="12" y1="18.5" y2="21.25"/><path class="zr8ze3fet"/><path class="x1455jvuw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:radish"} {...others} />);
}

export default Component;
