import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/v/vymk7ebka.css';
import '../../css/w/wq7kv0bzn.css';
import '../../css/l/ljw58rblo.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/d/dk7ma5pkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><g class="q6jngzbaq"><path class="vymk7ebka"/><path class="wq7kv0bzn"/><path class="ljw58rblo"/></g><path class="g6vr5tzqg"/><path class="dk7ma5pkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-tick-twotone"} {...others} />);
}

export default Component;
