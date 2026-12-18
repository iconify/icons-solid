import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/h/hu6e09b4f.css';
import '../../css/w/w8t5kccfm.css';
import '../../css/z/zpr-w2b6k.css';
import '../../css/l/l3t1y8bgc.css';
import '../../css/x/xwk2-xv_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="hu6e09b4f"/><path class="w8t5kccfm"/><path class="zpr-w2b6k"/><path class="l3t1y8bgc"/><path class="xwk2-xv_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mushroom"} {...others} />);
}

export default Component;
