import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qx98-ihln.css';
import '../../css/k/kbb9txk3y.css';
import '../../css/j/j0p-ai9un.css';
import '../../css/t/tapy__bhg.css';
import '../../css/j/j21xooo1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qx98-ihln"/><circle class="kbb9txk3y"/><path class="j0p-ai9un"/><circle class="tapy__bhg"/><path class="j21xooo1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:selfie"} {...others} />);
}

export default Component;
