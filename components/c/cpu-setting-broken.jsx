import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sas78-b1f.css';
import '../../css/e/earen4bjf.css';
import '../../css/j/jzgavy-zl.css';
import '../../css/c/cd5mfpgqy.css';
import '../../css/x/xgc53mb4m.css';
import '../../css/r/rx60q3u_d.css';
import '../../css/w/wmax5tu2u.css';
import '../../css/w/w44z6ybzz.css';
import '../../css/c/ctg14gobl.css';
import '../../css/o/o3lk08g7r.css';
import '../../css/o/o-r90qbbv.css';
import '../../css/i/iqia67byt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sas78-b1f"/><path class="earen4bjf"/><path class="jzgavy-zl"/><path class="cd5mfpgqy"/><path class="xgc53mb4m"/><path class="rx60q3u_d"/><path class="wmax5tu2u"/><path class="w44z6ybzz"/><path class="ctg14gobl"/><path class="o3lk08g7r"/><path class="o-r90qbbv"/><path class="iqia67byt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cpu-setting-broken"} {...others} />);
}

export default Component;
