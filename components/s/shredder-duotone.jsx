import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/ws45hkb-u.css';
import '../../css/q/q8mkg-blv.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/c/ch7vg_pcy.css';
import '../../css/u/uuhsz3qvp.css';
import '../../css/a/au5trjb_s.css';
import '../../css/z/zugrvnb7t.css';
import '../../css/c/cgt867x3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ws45hkb-u"/><path class="q8mkg-blv"/><path class="boz1ay-3b"/><path class="ch7vg_pcy"/><path class="uuhsz3qvp"/><path class="au5trjb_s"/><path class="zugrvnb7t"/><path class="cgt867x3b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shredder-duotone"} {...others} />);
}

export default Component;
