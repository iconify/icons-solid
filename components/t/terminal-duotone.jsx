import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f2gmbjo6e.css';
import '../../css/b/bvz1o6bnn.css';
import '../../css/v/vk8fbtbvl.css';
import '../../css/s/sicawfb-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f2gmbjo6e"/><path class="bvz1o6bnn"/><path class="vk8fbtbvl"/><path class="sicawfb-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:terminal-duotone"} {...others} />);
}

export default Component;
