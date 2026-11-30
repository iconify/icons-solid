import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xhudusbgy.css';
import '../../css/w/weuamrbfh.css';
import '../../css/w/wlp3ibbib.css';
import '../../css/t/taxmbub4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xhudusbgy"/><path class="weuamrbfh"/><path class="xhudusbgy"/><path class="wlp3ibbib"/><path class="taxmbub4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:warehouse-duotone"} {...others} />);
}

export default Component;
