import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x0gka0b9y.css';
import '../../css/p/pra-zlf_j.css';
import '../../css/a/a_o8hy1wq.css';
import '../../css/w/wrsa6masq.css';
import '../../css/i/ipjfvn8mz.css';
import '../../css/e/eioj8-4zb.css';
import '../../css/o/od2b1pbqk.css';
import '../../css/x/x3sflacnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x0gka0b9y"/><path class="pra-zlf_j"/><path class="a_o8hy1wq"/><path class="wrsa6masq"/><path class="ipjfvn8mz"/><path class="eioj8-4zb"/><path class="od2b1pbqk"/><path class="x3sflacnk"/><path class="pra-zlf_j"/><path class="a_o8hy1wq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ambulance-duotone"} {...others} />);
}

export default Component;
