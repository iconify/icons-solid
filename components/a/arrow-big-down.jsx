import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v7_5x7vdt.css';
import '../../css/q/qtthnvb4a.css';
import '../../css/v/vn5l2ybhn.css';
import '../../css/d/d6_g8ebvq.css';
import '../../css/d/dqr535_tj.css';
import '../../css/z/znmttybxw.css';
import '../../css/u/uajjbqbno.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v7_5x7vdt wm-shadow"/><path class="qtthnvb4a"/><path class="vn5l2ybhn"/><path class="d6_g8ebvq"/><path class="dqr535_tj"/><path class="wm-shine znmttybxw"/><path class="uajjbqbno"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-plush:arrow-big-down"} {...others} />);
}

export default Component;
