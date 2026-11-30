import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/sxb-et-gp.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/q/qsu9n_98r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="sxb-et-gp"/><path class="g-kmxqb-l"/><path class="qsu9n_98r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-minus-duotone"} {...others} />);
}

export default Component;
