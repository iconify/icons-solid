import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zsj7a9gzq.css';
import '../../css/l/lezyjxbdg.css';
import '../../css/o/omsgn3mjp.css';
import '../../css/e/eci0ikb-s.css';
import '../../css/e/e-gsjcw2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zsj7a9gzq"/><path class="lezyjxbdg wm-shine"/><path class="omsgn3mjp wm-k"/><path class="eci0ikb-s wm-a"/><path class="e-gsjcw2p wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:ship"} {...others} />);
}

export default Component;
