import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zhb0zqwhe.css';
import '../../css/c/c3gk6ob4s.css';
import '../../css/y/yh2qbhc2c.css';
import '../../css/a/aiow4fb5d.css';
import '../../css/i/iik8fd9rs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zhb0zqwhe"/><path class="c3gk6ob4s"/></g><path class="yh2qbhc2c"/><path class="aiow4fb5d"/><path class="iik8fd9rs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-cross-duotone"} {...others} />);
}

export default Component;
