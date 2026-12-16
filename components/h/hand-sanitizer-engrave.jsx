import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rzxi50-pr.css';
import '../../css/f/fbwnhlb4x.css';
import '../../css/k/kj9zbubgh.css';
import '../../css/d/dsw0gkb3y.css';
import '../../css/u/uaudrsbah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="rzxi50-pr wm-k"/><path class="fbwnhlb4x wm-a"/><path class="kj9zbubgh wm-shadow"/><path class="dsw0gkb3y wm-k"/><path class="uaudrsbah wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-sanitizer-engrave"} {...others} />);
}

export default Component;
