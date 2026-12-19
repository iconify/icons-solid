import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sas78-b1f.css';
import '../../css/e/earen4bjf.css';
import '../../css/x/xuqpi3mec.css';
import '../../css/b/bq5gk6b1h.css';
import '../../css/q/qu_zc980e.css';
import '../../css/o/ob_78wbzy.css';
import '../../css/m/m7qi3ok4v.css';
import '../../css/k/kddisjjvq.css';
import '../../css/c/cufx6nemr.css';
import '../../css/p/prhyfz6bk.css';
import '../../css/x/xnjva9btz.css';
import '../../css/i/iqia67byt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sas78-b1f"/><path class="earen4bjf"/><path class="xuqpi3mec"/><path class="bq5gk6b1h"/><path class="qu_zc980e"/><path class="ob_78wbzy"/><path class="m7qi3ok4v"/><path class="kddisjjvq"/><path class="cufx6nemr"/><path class="prhyfz6bk"/><path class="xnjva9btz"/><path class="iqia67byt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cpu-setting-twotone"} {...others} />);
}

export default Component;
