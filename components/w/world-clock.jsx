import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kh6vhqwtp.css';
import '../../css/e/ee6_qlchy.css';
import '../../css/j/jrylrymav.css';
import '../../css/t/t7ell2bge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kh6vhqwtp"/><path class="ee6_qlchy"/><circle class="jrylrymav"/><path class="t7ell2bge"/><line x1="10.75" x2="21.25" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:world-clock"} {...others} />);
}

export default Component;
