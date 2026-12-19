import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xs83-0lts.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/p/p0mx1xs6k.css';
import '../../css/b/b2mfl-vdp.css';
import '../../css/g/ghlckzkbl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="xs83-0lts"/><path class="c5mf0sgjz"/><path class="p0mx1xs6k"/><path class="b2mfl-vdp"/><path class="ghlckzkbl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gift-twotone"} {...others} />);
}

export default Component;
