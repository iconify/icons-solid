import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r4tc6ybzd.css';
import '../../css/q/qi6ue37aj.css';
import '../../css/z/zv1t_r2fs.css';
import '../../css/y/yzj653_qs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r4tc6ybzd"/><path class="qi6ue37aj"/></g><path class="zv1t_r2fs"/><path class="yzj653_qs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-duotone"} {...others} />);
}

export default Component;
