import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cwr3bm00y.css';
import '../../css/l/lxcvytbme.css';
import '../../css/o/ogahqnwjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cwr3bm00y"/><path class="cwr3bm00y"/><path class="lxcvytbme"/><path class="ogahqnwjw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pinned-duotone"} {...others} />);
}

export default Component;
