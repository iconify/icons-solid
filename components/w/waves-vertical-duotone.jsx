import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ipkelzb-c.css';
import '../../css/d/drwliwl_x.css';
import '../../css/m/minhdoa6b.css';
import '../../css/n/n31ng1brf.css';
import '../../css/b/bgz-cjbhy.css';
import '../../css/m/mmjov906z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ipkelzb-c"/><path class="drwliwl_x"/><path class="minhdoa6b"/><path class="n31ng1brf"/><path class="bgz-cjbhy"/><path class="mmjov906z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:waves-vertical-duotone"} {...others} />);
}

export default Component;
