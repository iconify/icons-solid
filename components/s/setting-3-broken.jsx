import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bepcpjbpd.css';
import '../../css/d/d5e-z4m3w.css';
import '../../css/e/eo_j8ddrt.css';
import '../../css/f/ff94dq53l.css';
import '../../css/k/kbsnmnz8r.css';
import '../../css/m/mkr90y73s.css';
import '../../css/b/bipawlbtc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bepcpjbpd"/><path class="d5e-z4m3w"/><path class="eo_j8ddrt"/><path class="ff94dq53l"/><path class="kbsnmnz8r"/><path class="mkr90y73s"/><path class="bipawlbtc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-3-broken"} {...others} />);
}

export default Component;
