import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ab_sk2b7o.css';
import '../../css/u/uwvw-ebbw.css';
import '../../css/w/wr1e08apd.css';
import '../../css/u/ubu85i2zk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ab_sk2b7o"/><path class="uwvw-ebbw"/><path class="wr1e08apd"/><path class="ubu85i2zk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chevrons-right-duotone"} {...others} />);
}

export default Component;
