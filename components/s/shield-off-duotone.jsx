import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/c/c9k9amb7n.css';
import '../../css/l/l8lkb5b2g.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/l/lgoprtc4n.css';
import '../../css/j/jlhqlxbcs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s8-s61bjk"/><path class="c9k9amb7n"/><path class="l8lkb5b2g"/><path class="sxs-rfblv"/><path class="lgoprtc4n"/><path class="jlhqlxbcs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shield-off-duotone"} {...others} />);
}

export default Component;
