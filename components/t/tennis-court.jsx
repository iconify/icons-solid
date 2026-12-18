import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e4x8k5bwb.css';
import '../../css/q/qzn2qt_7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="e4x8k5bwb"/><path class="qzn2qt_7v"/><line x1="2.75" x2="21.25" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tennis-court"} {...others} />);
}

export default Component;
