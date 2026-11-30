import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zzbw80nge.css';
import '../../css/e/esrs6gbae.css';
import '../../css/o/ov3egc4gp.css';
import '../../css/t/t3bxpc1ys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zzbw80nge"/><path class="esrs6gbae"/><path class="ov3egc4gp"/><path class="t3bxpc1ys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wifi"} {...others} />);
}

export default Component;
