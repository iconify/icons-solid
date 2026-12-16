import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mjhx_yb_c.css';
import '../../css/p/pbudkqucx.css';
import '../../css/f/f2h9lqb3q.css';
import '../../css/w/wxzxeiaae.css';
import '../../css/l/lolqdzbmg.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="mjhx_yb_c"/><path class="pbudkqucx"/><path class="f2h9lqb3q"/><path class="wxzxeiaae"/><path class="lolqdzbmg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"gcp:distributed-cloud"} {...others} />);
}

export default Component;
