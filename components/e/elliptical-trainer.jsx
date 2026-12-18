import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ce3hqgewq.css';
import '../../css/o/obqf9mbim.css';
import '../../css/p/ppl22lbut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ce3hqgewq"/><path class="obqf9mbim"/><path class="ppl22lbut"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:elliptical-trainer"} {...others} />);
}

export default Component;
