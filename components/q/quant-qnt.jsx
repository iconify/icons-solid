import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/y/y24yk79gc.css';
import '../../css/e/epart9zvb.css';
import '../../css/l/ljh_7bqae.css';
import '../../css/u/uprahexbs.css';
import '../../css/j/jjmbksmvd.css';
import '../../css/r/rev4qf8jr.css';
import '../../css/n/n0ccaac7r.css';
import '../../css/u/u-ok7obel.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="y24yk79gc"/><path class="epart9zvb"/><path class="ljh_7bqae"/><path class="uprahexbs"/><path class="jjmbksmvd"/><path class="rev4qf8jr"/><path class="n0ccaac7r"/><path class="u-ok7obel"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quant-qnt"} {...others} />);
}

export default Component;
