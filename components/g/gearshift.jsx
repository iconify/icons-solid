import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dx8o83bfs.css';
import '../../css/c/c70vv4bjr.css';
import '../../css/m/mgmelrbob.css';
import '../../css/e/e3ijufb_j.css';
import '../../css/l/lr6up4b9b.css';
import '../../css/g/gwot16bqd.css';
import '../../css/m/mpmgnz5bl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="dx8o83bfs"/><circle class="c70vv4bjr"/><circle class="mgmelrbob"/><circle class="e3ijufb_j"/><circle class="lr6up4b9b"/><circle class="gwot16bqd"/><path class="mpmgnz5bl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gearshift"} {...others} />);
}

export default Component;
