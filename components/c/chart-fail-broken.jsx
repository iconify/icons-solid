import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sz14lub0c.css';
import '../../css/r/rp38qmxjf.css';
import '../../css/h/h_ohm7bbp.css';
import '../../css/n/n2fe_2twb.css';
import '../../css/l/li-43pb8r.css';
import '../../css/u/utdb8_bzs.css';
import '../../css/b/bfx8flbhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sz14lub0c"/><path class="rp38qmxjf"/><path class="h_ohm7bbp"/><path class="n2fe_2twb"/><path class="li-43pb8r"/><path class="utdb8_bzs"/><path class="bfx8flbhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-fail-broken"} {...others} />);
}

export default Component;
