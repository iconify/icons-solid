import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/d/dv8zx-yns.css';
import '../../css/l/ljdea-6bc.css';
import '../../css/n/nxo5nl5rr.css';
import '../../css/w/w5f16sbvw.css';
import '../../css/x/xyqfsjodi.css';
import '../../css/r/rev4qf8jr.css';
import '../../css/n/n0ccaac7r.css';
import '../../css/u/u-ok7obel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="dv8zx-yns"/><path class="ljdea-6bc"/><path class="nxo5nl5rr"/><path class="w5f16sbvw"/><path class="xyqfsjodi"/><path class="rev4qf8jr"/><path class="n0ccaac7r"/><path class="u-ok7obel"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quant-qnt-broken"} {...others} />);
}

export default Component;
