import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wgg6w-bgo.css';
import '../../css/n/nqhd1pbhl.css';
import '../../css/p/p-e8mzb4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wgg6w-bgo wm-k"/><path class="nqhd1pbhl wm-a"/><path class="p-e8mzb4o wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:door-lock-solid"} {...others} />);
}

export default Component;
