import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gww3-cb_h.css';
import '../../css/m/mf9xlevdz.css';
import '../../css/o/o48dsyvlb.css';
import '../../css/c/cae6aabrt.css';
import '../../css/w/w-n-jbbip.css';
import '../../css/q/qg9q62bus.css';
import '../../css/p/p82f2p_hn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gww3-cb_h wm-shadow"/><path class="mf9xlevdz wm-shadow"/><path class="o48dsyvlb"/><path class="cae6aabrt"/><path class="w-n-jbbip"/><path class="qg9q62bus"/><path class="p82f2p_hn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:map-pin-house"} {...others} />);
}

export default Component;
