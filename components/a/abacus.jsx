import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/ps14ueb3o.css';
import '../../css/z/z780hfb4f.css';
import '../../css/g/gb_x8kbkx.css';
import '../../css/c/ch4lqdy1f.css';
import '../../css/e/eq6o6xskn.css';
import '../../css/n/nlcz0fbwe.css';
import '../../css/b/b8s1vk3yr.css';
import '../../css/j/ju8a_kunl.css';
import '../../css/n/npg_owbwy.css';
import '../../css/o/o39w4jy1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ps14ueb3o wm-shadow"/><path class="wm-shadow z780hfb4f"/><path class="gb_x8kbkx"/><path class="ch4lqdy1f"/><path class="eq6o6xskn"/><path class="nlcz0fbwe"/><path class="b8s1vk3yr"/><path class="ju8a_kunl wm-shine"/><path class="npg_owbwy wm-shine"/><path class="o39w4jy1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:abacus"} {...others} />);
}

export default Component;
