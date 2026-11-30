import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/u/usqoo0biv.css';
import '../../css/x/x17sg2sil.css';
import '../../css/u/uik7l-bvt.css';
import '../../css/w/wneoubc6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h2-2dgnfu"/><path class="usqoo0biv"/><path class="x17sg2sil"/><path class="uik7l-bvt"/><path class="wneoubc6n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:balance"} {...others} />);
}

export default Component;
