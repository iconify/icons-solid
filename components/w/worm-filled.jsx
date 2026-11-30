import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/enuzkdbxk.css';
import '../../css/s/s5f01bbjw.css';
import '../../css/o/oz_xq8bid.css';
import '../../css/z/z_wql7jhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="enuzkdbxk"/><path class="s5f01bbjw"/><path class="oz_xq8bid"/><path class="z_wql7jhm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:worm-filled"} {...others} />);
}

export default Component;
