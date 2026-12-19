import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wa-hoobin.css';
import '../../css/q/qshi8wbvv.css';
import '../../css/c/c7ass9but.css';
import '../../css/i/imko651pz.css';
import '../../css/w/wpvpqj1bq.css';
import '../../css/d/dx7tp0k8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="wa-hoobin"/><path class="qshi8wbvv"/><path class="c7ass9but"/><path class="imko651pz"/><path class="wpvpqj1bq"/><path class="dx7tp0k8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-remove-twotone"} {...others} />);
}

export default Component;
