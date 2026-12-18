import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j192v50xi.css';
import '../../css/o/o4dnxbbvm.css';
import '../../css/x/xv5udabog.css';
import '../../css/j/jp6xyabyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j192v50xi"/><circle class="o4dnxbbvm"/><circle class="xv5udabog"/><line x1="11" x2="13" y1="9.25" y2="9.25"/><path class="jp6xyabyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-glasses"} {...others} />);
}

export default Component;
