import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5h-i-bae.css';
import '../../css/m/m6nobvxiu.css';
import '../../css/t/tbyg-fb7o.css';
import '../../css/z/zpntpcbkb.css';
import '../../css/u/u7l_q6bhh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="v5h-i-bae wm-k"/><path class="m6nobvxiu wm-shine"/><path class="tbyg-fb7o wm-shine"/><path class="wm-shine zpntpcbkb"/><path class="u7l_q6bhh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:file-box"} {...others} />);
}

export default Component;
