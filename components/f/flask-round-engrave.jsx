import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gyaa5abee.css';
import '../../css/x/xz7e_sbnt.css';
import '../../css/g/g3u0o6b0i.css';
import '../../css/s/sdswpzb7r.css';
import '../../css/f/f6qq51jnz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="gyaa5abee wm-k"/><path class="wm-a xz7e_sbnt"/><path class="g3u0o6b0i wm-shadow"/><path class="sdswpzb7r wm-k"/><path class="f6qq51jnz wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:flask-round-engrave"} {...others} />);
}

export default Component;
