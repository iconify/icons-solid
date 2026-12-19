import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z09_jkr6y.css';
import '../../css/x/xheme-bxj.css';
import '../../css/z/z4vspd0eb.css';
import '../../css/r/rnlcpxbqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z09_jkr6y"/><path class="xheme-bxj"/></g><path class="z4vspd0eb"/><path class="rnlcpxbqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-duotone"} {...others} />);
}

export default Component;
