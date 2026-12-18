import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yyi_7f95v.css';
import '../../css/q/qcqtpob0j.css';
import '../../css/j/juax4wbvu.css';
import '../../css/z/zsx2_nbvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yyi_7f95v"/><path class="qcqtpob0j"/><path class="juax4wbvu"/><path class="zsx2_nbvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gamepad-directional"} {...others} />);
}

export default Component;
