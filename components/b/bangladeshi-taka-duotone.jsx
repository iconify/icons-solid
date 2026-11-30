import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/be00obcqd.css';
import '../../css/p/peyzaqfxx.css';
import '../../css/a/amrw_1_2m.css';
import '../../css/h/hpmnlabtt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="be00obcqd"/><path class="peyzaqfxx"/><path class="amrw_1_2m"/><path class="hpmnlabtt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bangladeshi-taka-duotone"} {...others} />);
}

export default Component;
