import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vqze9-b7v.css';
import '../../css/v/v86pncb_w.css';
import '../../css/m/m-rpbwbgx.css';
import '../../css/h/h1c0uccju.css';
import '../../css/d/dml9xbb_c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vqze9-b7v"/><path class="v86pncb_w"/><path class="m-rpbwbgx"/><path class="h1c0uccju"/><path class="dml9xbb_c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radar-security-bold"} {...others} />);
}

export default Component;
