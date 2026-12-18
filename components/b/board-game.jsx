import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x76g5xb3a.css';
import '../../css/d/diidsp0xr.css';
import '../../css/g/gso7v-jci.css';
import '../../css/j/jslzt8cna.css';
import '../../css/d/dh4ssrb7s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="x76g5xb3a"/><path class="diidsp0xr"/><rect class="gso7v-jci"/><circle class="jslzt8cna"/><circle class="dh4ssrb7s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:board-game"} {...others} />);
}

export default Component;
