import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yzoi8eb1o.css';
import '../../css/f/f64o1xb1m.css';
import '../../css/u/uqwnyhbyu.css';
import '../../css/n/nowrnsble.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yzoi8eb1o"/><path class="f64o1xb1m"/><path class="uqwnyhbyu"/><path class="nowrnsble"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-shield-filled"} {...others} />);
}

export default Component;
