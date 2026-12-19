import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sf4t1nbks.css';
import '../../css/q/qq6m98bpu.css';
import '../../css/c/cht7w9b9l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sf4t1nbks"/><path class="qq6m98bpu"/><path class="cht7w9b9l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-octagon-twotone"} {...others} />);
}

export default Component;
