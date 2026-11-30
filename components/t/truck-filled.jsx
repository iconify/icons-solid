import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xin6pgb3a.css';
import '../../css/q/qldcecbuz.css';
import '../../css/p/pra-zlf_j.css';
import '../../css/o/odnwcubgc.css';
import '../../css/a/a_o8hy1wq.css';
import '../../css/i/ipjfvn8mz.css';
import '../../css/j/j8_7y3biq.css';
import '../../css/j/jsf0l6bem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xin6pgb3a"/><path class="qldcecbuz"/><path class="pra-zlf_j"/><path class="odnwcubgc"/><path class="a_o8hy1wq"/><path class="ipjfvn8mz"/><path class="j8_7y3biq"/><path class="jsf0l6bem"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:truck-filled"} {...others} />);
}

export default Component;
