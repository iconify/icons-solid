import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ly_482brr.css';
import '../../css/z/z697ahbnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ly_482brr"/><line x1="3" x2="21" y1="9.5" y2="9.5"/><path class="z697ahbnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gem"} {...others} />);
}

export default Component;
