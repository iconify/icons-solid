import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bry9-jg7a.css';
import '../../css/s/st5t-webl.css';
import '../../css/a/a0_vv71ul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="bry9-jg7a"/><path class="st5t-webl wm-a"/><path class="a0_vv71ul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:black-cat-duo"} {...others} />);
}

export default Component;
