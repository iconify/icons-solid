import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gex-jpeer.css';
import '../../css/f/fdd-rs1xc.css';
import '../../css/t/t0cgwhbkl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gex-jpeer"/><circle class="fdd-rs1xc"/><path class="t0cgwhbkl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:security-tag"} {...others} />);
}

export default Component;
