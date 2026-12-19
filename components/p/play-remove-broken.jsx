import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ee7k38byb.css';
import '../../css/x/xcsm60brv.css';
import '../../css/i/imi5iyxrc.css';
import '../../css/i/i1m9jmb1p.css';
import '../../css/p/pt9my94lq.css';
import '../../css/x/xe6v-cb6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ee7k38byb"/><path class="xcsm60brv"/><path class="imi5iyxrc"/><path class="i1m9jmb1p"/><path class="pt9my94lq"/><path class="xe6v-cb6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-remove-broken"} {...others} />);
}

export default Component;
