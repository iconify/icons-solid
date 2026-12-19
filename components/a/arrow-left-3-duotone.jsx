import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/g/gr6cd7boa.css';
import '../../css/b/b84i6sbup.css';
import '../../css/u/uy_w0fbul.css';
import '../../css/u/upfyjdb8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="gr6cd7boa"/></g><path class="b84i6sbup"/><path class="uy_w0fbul"/><path class="upfyjdb8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-left-3-duotone"} {...others} />);
}

export default Component;
