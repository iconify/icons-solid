import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/a/a-auembfm.css';
import '../../css/r/r1j7fcbuw.css';
import '../../css/l/l0foj6d0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdsuo_7cs"/><path class="a-auembfm"/><path class="r1j7fcbuw"/><path class="l0foj6d0m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-3-broken"} {...others} />);
}

export default Component;
