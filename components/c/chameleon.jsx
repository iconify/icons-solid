import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oih00xjoi.css';
import '../../css/a/aul60jrbk.css';
import '../../css/e/e81alkboc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oih00xjoi"/><circle class="aul60jrbk"/><line x1="10.25" x2="21" y1="20.25" y2="18.25"/><path class="e81alkboc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chameleon"} {...others} />);
}

export default Component;
