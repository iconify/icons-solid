import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/h/hg51yxb4e.css';
import '../../css/k/kx0k5kbbq.css';
import '../../css/m/mltnncbik.css';
import '../../css/z/zxa1dszdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="hg51yxb4e"/><path class="kx0k5kbbq"/><path class="mltnncbik"/><path class="zxa1dszdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-waterfall"} {...others} />);
}

export default Component;
