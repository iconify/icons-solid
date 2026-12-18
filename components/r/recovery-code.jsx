import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-cafvbnh.css';
import '../../css/h/hwt6gzbuh.css';
import '../../css/x/xtjkkgygd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j-cafvbnh"/><line x1="6.5" x2="8.5" y1="7" y2="7"/><line x1="11.5" x2="13.5" y1="7" y2="7"/><line x1="6.5" x2="8.5" y1="11" y2="11"/><line x1="11.5" x2="13.5" y1="11" y2="11"/><path class="hwt6gzbuh"/><path class="xtjkkgygd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:recovery-code"} {...others} />);
}

export default Component;
