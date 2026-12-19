import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kzl_yxbjj.css';
import '../../css/r/rhfmf6b3l.css';
import '../../css/t/twv3j4isz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kzl_yxbjj"/><path class="rhfmf6b3l"/></g><path class="twv3j4isz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-mute-duotone"} {...others} />);
}

export default Component;
