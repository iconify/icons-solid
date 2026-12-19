import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hshlzvbpv.css';
import '../../css/w/w36ok-bcn.css';
import '../../css/h/hf7o8acbg.css';
import '../../css/p/pap57qbqn.css';
import '../../css/g/ghqyohbtv.css';
import '../../css/f/fvijc2azd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hshlzvbpv"/><path class="w36ok-bcn"/><path class="hf7o8acbg"/></g><path class="pap57qbqn"/><path class="ghqyohbtv"/><path class="fvijc2azd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-change-duotone"} {...others} />);
}

export default Component;
