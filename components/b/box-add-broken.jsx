import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iznzvcbem.css';
import '../../css/o/o6t0kpbfn.css';
import '../../css/a/ar6ifvlte.css';
import '../../css/s/s30ep7boz.css';
import '../../css/z/zlwqqkrze.css';
import '../../css/l/lnpjmqpbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iznzvcbem"/><path class="o6t0kpbfn"/><path class="ar6ifvlte"/><path class="s30ep7boz"/><path class="zlwqqkrze"/><path class="lnpjmqpbo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-add-broken"} {...others} />);
}

export default Component;
