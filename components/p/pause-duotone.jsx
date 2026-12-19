import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/ylxlzfbbt.css';
import '../../css/g/gcjuodbvw.css';
import '../../css/t/tnlk3j-zj.css';
import '../../css/i/ir9_k94ge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ylxlzfbbt"/><path class="gcjuodbvw"/></g><path class="tnlk3j-zj"/><path class="ir9_k94ge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pause-duotone"} {...others} />);
}

export default Component;
