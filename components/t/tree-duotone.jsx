import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jx1cjjs_r.css';
import '../../css/b/beqadqclv.css';
import '../../css/p/p6age_fja.css';
import '../../css/a/a9cjh4w0t.css';
import '../../css/m/mgummfbes.css';
import '../../css/d/disazjb8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jx1cjjs_r"/><path class="beqadqclv"/><path class="p6age_fja"/></g><path class="a9cjh4w0t"/><path class="mgummfbes"/><path class="disazjb8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tree-duotone"} {...others} />);
}

export default Component;
