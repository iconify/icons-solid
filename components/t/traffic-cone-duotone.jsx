import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sy8it_bih.css';
import '../../css/e/e-dxxo2dk.css';
import '../../css/z/zwkom_bpq.css';
import '../../css/s/sw3gs951t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sy8it_bih"/><path class="e-dxxo2dk"/><path class="zwkom_bpq"/><path class="sy8it_bih"/><path class="sw3gs951t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:traffic-cone-duotone"} {...others} />);
}

export default Component;
