import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/px9u0ccsx.css';
import '../../css/y/ylehi3hhy.css';
import '../../css/t/tnk37-ott.css';
import '../../css/q/q51bqy-rf.css';
import '../../css/i/illiaj-tv.css';
import '../../css/o/o7s5oxv7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="px9u0ccsx"/><path class="ylehi3hhy"/><path class="tnk37-ott"/><path class="q51bqy-rf"/><path class="illiaj-tv"/><path class="o7s5oxv7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:remote-control"} {...others} />);
}

export default Component;
