import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pwpq6lbgm.css';
import '../../css/n/niq1mueci.css';
import '../../css/i/ifxqnhbmj.css';
import '../../css/s/s2aozjh3m.css';
import '../../css/d/dzt839bdk.css';
import '../../css/c/c5og3ibdj.css';
import '../../css/v/vg1ylce6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="pwpq6lbgm wm-shadow"/><path class="niq1mueci"/><path class="ifxqnhbmj"/><path class="s2aozjh3m"/><path class="dzt839bdk wm-s"/><path class="c5og3ibdj wm-s"/><path class="vg1ylce6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:roller-coaster"} {...others} />);
}

export default Component;
