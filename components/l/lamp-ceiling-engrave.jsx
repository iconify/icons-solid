import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/skysjxbuf.css';
import '../../css/b/b9zf5hb9i.css';
import '../../css/n/nhvfj6hnf.css';
import '../../css/s/stvxzvfvb.css';
import '../../css/h/h6_bi0bnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="skysjxbuf wm-k"/><path class="b9zf5hb9i wm-a"/><path class="nhvfj6hnf wm-shadow"/><path class="stvxzvfvb wm-k"/><path class="h6_bi0bnd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lamp-ceiling-engrave"} {...others} />);
}

export default Component;
