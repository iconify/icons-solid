import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lcgkaac9w.css';
import '../../css/k/kv915tb6j.css';
import '../../css/t/t4mn2jbsa.css';
import '../../css/r/rqdbhfbgo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lcgkaac9w"/><line x1="12" x2="12" y1="9" y2="11.5"/><path class="kv915tb6j"/><circle class="t4mn2jbsa"/><circle class="rqdbhfbgo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:decision-tree"} {...others} />);
}

export default Component;
