import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cowrm8wgw.css';
import '../../css/d/dwa96xu8s.css';
import '../../css/z/zl2vwcmbb.css';
import '../../css/q/qpm55oe7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cowrm8wgw"/><path class="dwa96xu8s"/><path class="zl2vwcmbb"/><path class="qpm55oe7v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bug"} {...others} />);
}

export default Component;
