import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/l/lnpjmqpbo.css';
import '../../css/m/mi_xf8bmo.css';
import '../../css/c/clup_ybuv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="lnpjmqpbo"/><path class="mi_xf8bmo"/><path class="clup_ybuv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-time-broken"} {...others} />);
}

export default Component;
