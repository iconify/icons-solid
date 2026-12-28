import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zj_r-7yuz.css';
import '../../css/q/q9de90fci.css';
import '../../css/r/rsmwb_bvc.css';
import '../../css/g/gdsd5mb6p.css';
import '../../css/v/vuni9_b7s.css';
import '../../css/r/r3af1abja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zj_r-7yuz"/><path class="q9de90fci"/><path class="rsmwb_bvc"/><path class="gdsd5mb6p"/><path class="vuni9_b7s"/><path class="r3af1abja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:landmark"} {...others} />);
}

export default Component;
