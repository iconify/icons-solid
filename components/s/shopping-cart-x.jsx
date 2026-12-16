import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z4pr2_bka.css';
import '../../css/b/bmwqn_w7z.css';
import '../../css/q/qnisa3_6k.css';
import '../../css/t/tontm0bys.css';
import '../../css/s/s5lennb5r.css';
import '../../css/p/ptil-cc-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow z4pr2_bka"/><path class="bmwqn_w7z"/><path class="qnisa3_6k"/><path class="tontm0bys"/><path class="s5lennb5r"/><path class="ptil-cc-j wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:shopping-cart-x"} {...others} />);
}

export default Component;
