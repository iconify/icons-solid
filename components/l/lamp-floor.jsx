import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/djyuddo7p.css';
import '../../css/r/rnq9gvbdo.css';
import '../../css/w/w6zn--n7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="djyuddo7p wm-shadow"/><path class="rnq9gvbdo"/><path class="w6zn--n7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:lamp-floor"} {...others} />);
}

export default Component;
