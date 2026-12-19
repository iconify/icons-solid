import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qe2c13y2h.css';
import '../../css/t/tk4h36tad.css';
import '../../css/i/i7y2axrpn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qe2c13y2h"/><path class="tk4h36tad"/><path class="i7y2axrpn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-5-seconds-twotone"} {...others} />);
}

export default Component;
