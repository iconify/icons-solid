import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qcs_7qqsg.css';
import '../../css/s/s_6suum4s.css';
import '../../css/p/pk2ho4bik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="qcs_7qqsg"/><rect class="s_6suum4s"/><path class="pk2ho4bik"/><line x1="10" x2="14" y1="18.25" y2="18.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:astronaut"} {...others} />);
}

export default Component;
