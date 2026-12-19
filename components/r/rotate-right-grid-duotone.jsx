import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/x593s2b1w.css';
import '../../css/z/zk54bniag.css';
import '../../css/j/jd8jg1b6z.css';
import '../../css/l/l99r8bc-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="x593s2b1w"/><path class="zk54bniag"/></g><path class="jd8jg1b6z"/><path class="l99r8bc-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-right-grid-duotone"} {...others} />);
}

export default Component;
