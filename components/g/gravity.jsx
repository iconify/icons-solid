import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e_z7jvbkl.css';
import '../../css/l/lsjf-9bsn.css';
import '../../css/v/vibnoqh0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e_z7jvbkl"/><path class="lsjf-9bsn"/><line x1="12" x2="12" y1="16.25" y2="21"/><path class="vibnoqh0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gravity"} {...others} />);
}

export default Component;
