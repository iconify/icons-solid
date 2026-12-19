import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mt3tde5sh.css';
import '../../css/l/l8__r9yza.css';
import '../../css/q/qu7s19y8e.css';
import '../../css/s/s5agj8b2k.css';
import '../../css/n/nuft6k_mb.css';
import '../../css/x/xc508bcwk.css';
import '../../css/x/x084klcfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mt3tde5sh"/><path class="l8__r9yza"/><path class="qu7s19y8e"/><path class="s5agj8b2k"/><path class="nuft6k_mb"/><path class="xc508bcwk"/><path class="x084klcfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-edit-broken"} {...others} />);
}

export default Component;
