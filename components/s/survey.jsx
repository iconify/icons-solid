import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bz6jd_2qk.css';
import '../../css/q/qe8fp320q.css';
import '../../css/x/xkdn2ac7s.css';
import '../../css/c/cgbnkemkj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bz6jd_2qk"/><rect class="qe8fp320q"/><circle class="xkdn2ac7s"/><line x1="12" x2="16" y1="11" y2="11"/><circle class="cgbnkemkj"/><line x1="12" x2="16" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:survey"} {...others} />);
}

export default Component;
