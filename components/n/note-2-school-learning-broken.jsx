import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v7vqb1wyq.css';
import '../../css/e/ezrdh2bfe.css';
import '../../css/u/u4rmrxbzs.css';
import '../../css/m/mpm2foxat.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v7vqb1wyq"/><path class="ezrdh2bfe"/><path class="u4rmrxbzs"/><path class="mpm2foxat"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-2-school-learning-broken"} {...others} />);
}

export default Component;
