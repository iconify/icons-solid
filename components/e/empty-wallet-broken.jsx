import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebqa-cb5l.css';
import '../../css/w/wyu5t6bms.css';
import '../../css/i/iauj7oj8d.css';
import '../../css/l/lblxk3kne.css';
import '../../css/v/vg9otabsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ebqa-cb5l"/><path class="wyu5t6bms"/><path class="iauj7oj8d"/><path class="lblxk3kne"/><path class="vg9otabsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-broken"} {...others} />);
}

export default Component;
