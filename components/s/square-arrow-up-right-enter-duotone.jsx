import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/x/xlh9svbyw.css';
import '../../css/x/xug_ioboh.css';
import '../../css/v/v4ir8qg5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="xlh9svbyw"/><path class="xug_ioboh"/><path class="v4ir8qg5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-up-right-enter-duotone"} {...others} />);
}

export default Component;
