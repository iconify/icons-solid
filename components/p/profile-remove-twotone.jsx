import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9ecpb3bt.css';
import '../../css/u/u5-uxtbcv.css';
import '../../css/n/nowwtabic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m9ecpb3bt"/><path class="u5-uxtbcv"/><path class="nowwtabic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-remove-twotone"} {...others} />);
}

export default Component;
