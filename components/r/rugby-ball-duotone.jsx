import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q22ybybsc.css';
import '../../css/l/lxtc-wp5b.css';
import '../../css/u/uxwe25bjt.css';
import '../../css/y/ygf6n4b0k.css';
import '../../css/g/gx5t5bbfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q22ybybsc"/><path class="lxtc-wp5b"/><path class="uxwe25bjt"/><path class="q22ybybsc"/><path class="ygf6n4b0k"/><path class="gx5t5bbfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rugby-ball-duotone"} {...others} />);
}

export default Component;
