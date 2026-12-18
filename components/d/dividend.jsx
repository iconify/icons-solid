import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h49cvnuyt.css';
import '../../css/c/crc1j1oau.css';
import '../../css/e/e3vj2tb_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h49cvnuyt"/><line x1="10" x2="5.05" y1="14" y2="18.95"/><circle class="crc1j1oau"/><path class="e3vj2tb_k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dividend"} {...others} />);
}

export default Component;
