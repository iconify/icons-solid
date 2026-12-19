import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w3lf38y-e.css';
import '../../css/y/y-lldw5bz.css';
import '../../css/e/ezj4abcch.css';
import '../../css/m/m8hv695ix.css';
import '../../css/g/gs_22ob6y.css';
import '../../css/h/hhfo7acsy.css';
import '../../css/w/w7-y4_bcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w3lf38y-e"/><path class="y-lldw5bz"/></g><path class="ezj4abcch"/><path class="m8hv695ix"/><path class="gs_22ob6y"/><path class="hhfo7acsy"/><path class="w7-y4_bcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-2-duotone"} {...others} />);
}

export default Component;
