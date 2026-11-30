import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b01cajcnv.css';
import '../../css/f/f-vj9j0rp.css';
import '../../css/r/rqtyv2bar.css';
import '../../css/q/q22zsxedi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b01cajcnv"/><path class="f-vj9j0rp"/><path class="rqtyv2bar"/><path class="b01cajcnv"/><path class="f-vj9j0rp"/><path class="q22zsxedi"/><path class="rqtyv2bar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cherry-duotone"} {...others} />);
}

export default Component;
