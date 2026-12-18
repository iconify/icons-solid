import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/janmvuicj.css';
import '../../css/m/mho2msfkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="janmvuicj"/><line x1="4" x2="20" y1="13" y2="13"/><line x1="10" x2="14" y1="17" y2="17"/><path class="mho2msfkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:air-fryer"} {...others} />);
}

export default Component;
