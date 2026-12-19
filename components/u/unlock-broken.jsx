import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qdb82y5fn.css';
import '../../css/c/cr377tu4x.css';
import '../../css/l/ldrzt-b-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qdb82y5fn"/><path class="cr377tu4x"/><path class="ldrzt-b-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:unlock-broken"} {...others} />);
}

export default Component;
