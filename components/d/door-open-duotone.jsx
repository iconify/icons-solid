import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d3_-5tbno.css';
import '../../css/m/m4cn4t9np.css';
import '../../css/k/k8pwn6lid.css';
import '../../css/x/xufc0h9uf.css';
import '../../css/q/qccyb1bcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d3_-5tbno"/><path class="m4cn4t9np"/><path class="k8pwn6lid"/><path class="xufc0h9uf"/><path class="d3_-5tbno"/><path class="qccyb1bcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-open-duotone"} {...others} />);
}

export default Component;
