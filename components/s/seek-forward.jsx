import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o76dtdb2y.css';
import '../../css/x/xkve_acdr.css';
import '../../css/b/b9pgbwb8f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o76dtdb2y"/><path class="xkve_acdr"/><rect class="b9pgbwb8f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:seek-forward"} {...others} />);
}

export default Component;
