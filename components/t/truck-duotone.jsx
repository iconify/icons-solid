import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxegn6b_m.css';
import '../../css/p/pra-zlf_j.css';
import '../../css/a/a_o8hy1wq.css';
import '../../css/i/ipjfvn8mz.css';
import '../../css/j/j8_7y3biq.css';
import '../../css/j/jsf0l6bem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yxegn6b_m"/><path class="pra-zlf_j"/><path class="a_o8hy1wq"/><path class="ipjfvn8mz"/><path class="j8_7y3biq"/><path class="jsf0l6bem"/><path class="pra-zlf_j"/><path class="a_o8hy1wq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:truck-duotone"} {...others} />);
}

export default Component;
