import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/a1e327bci.css';
import '../../css/w/w_lx3acts.css';
import '../../css/t/tvpeo7bxs.css';
import '../../css/b/bs69b3m7p.css';
import '../../css/j/j-5k1yz9l.css';
import '../../css/u/uactofb-u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="a1e327bci wm-shadow"/><path class="w_lx3acts wm-shadow"/><path class="tvpeo7bxs"/><path class="bs69b3m7p"/><path class="j-5k1yz9l"/><path class="uactofb-u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:map-pinned"} {...others} />);
}

export default Component;
