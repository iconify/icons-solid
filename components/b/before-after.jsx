import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0s561ses.css';
import '../../css/i/ik88rynpc.css';
import '../../css/x/xwp1ujbig.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o0s561ses"/><line x1="12" x2="12" y1="2.75" y2="21.25"/><path class="ik88rynpc"/><circle class="xwp1ujbig"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:before-after"} {...others} />);
}

export default Component;
