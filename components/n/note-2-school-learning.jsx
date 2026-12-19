import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/v/v7vqb1wyq.css';
import '../../css/e/ezrdh2bfe.css';
import '../../css/u/u4rmrxbzs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vz3t3ybuh"/><path class="v7vqb1wyq"/><path class="ezrdh2bfe"/><path class="u4rmrxbzs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-2-school-learning"} {...others} />);
}

export default Component;
