import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzmhhx6zz.css';
import '../../css/u/uewxe76or.css';
import '../../css/n/n06ep1wqz.css';
import '../../css/o/otaqn0y-u.css';
import '../../css/j/jo6pj7bdp.css';
import '../../css/g/g_2rfpaoz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qzmhhx6zz"/><path class="uewxe76or"/><path class="n06ep1wqz"/><path class="otaqn0y-u"/><path class="jo6pj7bdp"/><path class="g_2rfpaoz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wifi-broken"} {...others} />);
}

export default Component;
