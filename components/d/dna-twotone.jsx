import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/san96q2cg.css';
import '../../css/s/scg_qrb_p.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/gx_thqc7i.css';
import '../../css/m/m6dj4rriq.css';
import '../../css/a/ajww9mb4b.css';
import '../../css/p/pxxarabao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="san96q2cg"/><path class="scg_qrb_p"/><g class="n52mgrb1s"><path class="gx_thqc7i"/><path class="m6dj4rriq"/><path class="ajww9mb4b"/><path class="pxxarabao"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dna-twotone"} {...others} />);
}

export default Component;
