import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfrmtx7cx.css';
import '../../css/r/riee92bcr.css';
import '../../css/q/qoogxpb_o.css';
import '../../css/e/elyw8zbeq.css';
import '../../css/t/tnwjwpd9h.css';
import '../../css/o/onif7626i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xfrmtx7cx"/><path class="riee92bcr"/><rect class="qoogxpb_o"/><circle class="elyw8zbeq"/><circle class="tnwjwpd9h"/><circle class="onif7626i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mattress"} {...others} />);
}

export default Component;
