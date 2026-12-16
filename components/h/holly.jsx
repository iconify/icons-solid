import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l8e4-mbup.css';
import '../../css/i/i7hob057o.css';
import '../../css/p/pif1rxb3f.css';
import '../../css/x/xzt5jp8vw.css';
import '../../css/d/d_skvxfys.css';
import '../../css/l/le9sz1c3z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="l8e4-mbup wm-shadow"/><path class="i7hob057o"/><path class="pif1rxb3f wm-a"/><path class="wm-shine xzt5jp8vw"/><path class="d_skvxfys"/><path class="le9sz1c3z wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:holly"} {...others} />);
}

export default Component;
