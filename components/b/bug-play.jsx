import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cowrm8wgw.css';
import '../../css/x/xx3vf0bbd.css';
import '../../css/m/muczvvb9i.css';
import '../../css/q/qpm55oe7v.css';
import '../../css/d/dc04fciaj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cowrm8wgw"/><path class="xx3vf0bbd"/><path class="muczvvb9i"/><path class="qpm55oe7v"/><path class="dc04fciaj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bug-play"} {...others} />);
}

export default Component;
