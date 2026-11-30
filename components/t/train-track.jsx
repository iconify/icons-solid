import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ik271zb2w.css';
import '../../css/h/hw_sn9wmj.css';
import '../../css/l/l083t_yqb.css';
import '../../css/m/mv7cedcof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ik271zb2w"/><path class="hw_sn9wmj"/><path class="l083t_yqb"/><path class="mv7cedcof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:train-track"} {...others} />);
}

export default Component;
