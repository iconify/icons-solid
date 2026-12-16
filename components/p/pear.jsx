import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n51xd45ni.css';
import '../../css/o/o-o3s5bjo.css';
import '../../css/z/zf259la7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n51xd45ni wm-k"/><path class="o-o3s5bjo wm-k"/><path class="wm-a zf259la7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pear"} {...others} />);
}

export default Component;
