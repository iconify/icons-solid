import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ypvkfgblx.css';
import '../../css/w/wp00pebcc.css';
import '../../css/l/l3tkrzbjz.css';
import '../../css/v/v8d0sx5wa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ypvkfgblx"/><path class="wp00pebcc"/><path class="l3tkrzbjz"/><path class="v8d0sx5wa"/><path class="ypvkfgblx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:watch-duotone"} {...others} />);
}

export default Component;
