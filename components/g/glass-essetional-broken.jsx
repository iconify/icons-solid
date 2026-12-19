import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/un1qn-u-v.css';
import '../../css/m/m41ivi4zj.css';
import '../../css/x/xxdacgbug.css';
import '../../css/q/qili_nbjg.css';
import '../../css/d/d2ct2m38i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="un1qn-u-v"/><path class="m41ivi4zj"/><path class="xxdacgbug"/><path class="qili_nbjg"/><path class="d2ct2m38i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:glass-essetional-broken"} {...others} />);
}

export default Component;
