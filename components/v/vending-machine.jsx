import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/x/xs6bxfxeu.css';
import '../../css/e/eumd3nxmm.css';
import '../../css/j/jqwypxbou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="r74nz77gr"/><rect class="xs6bxfxeu"/><line x1="6.5" x2="14" y1="10" y2="10"/><line x1="9" x2="9" y1="10" y2="7.75"/><line x1="11.5" x2="11.5" y1="10" y2="7.75"/><line x1="9" x2="9" y1="14.75" y2="12.5"/><line x1="11.5" x2="11.5" y1="14.75" y2="12.5"/><line x1="17" x2="17" y1="5.75" y2="7.75"/><circle class="eumd3nxmm"/><rect class="jqwypxbou"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vending-machine"} {...others} />);
}

export default Component;
