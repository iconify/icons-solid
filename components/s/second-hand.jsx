import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzavb3ozt.css';
import '../../css/u/untf9pflr.css';
import '../../css/d/d4pgmbcwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mzavb3ozt"/><circle class="untf9pflr"/><path class="d4pgmbcwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:second-hand"} {...others} />);
}

export default Component;
