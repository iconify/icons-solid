import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vxg3b-bxf.css';
import '../../css/w/w8guef4qw.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/w/w91a65b3s.css';
import '../../css/b/b0xv9pkrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vxg3b-bxf"/><path class="w8guef4qw"/><path class="e4huvq9ck"/></g><path class="w91a65b3s"/><path class="b0xv9pkrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slash-duotone"} {...others} />);
}

export default Component;
