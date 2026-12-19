import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qww-eqbwc.css';
import '../../css/f/f45djb06t.css';
import '../../css/i/i2p61i-lw.css';
import '../../css/p/ptlqdbcdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qww-eqbwc"/><path class="f45djb06t"/><path class="i2p61i-lw"/><path class="ptlqdbcdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ftx-token-ftt-broken"} {...others} />);
}

export default Component;
