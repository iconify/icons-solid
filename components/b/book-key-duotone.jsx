import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mjsvfacvl.css';
import '../../css/j/jdeon9bvf.css';
import '../../css/j/j63up2pjm.css';
import '../../css/g/gb43o-b8h.css';
import '../../css/s/sqs_qacof.css';
import '../../css/y/yde7g9buw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mjsvfacvl"/><path class="jdeon9bvf"/><path class="j63up2pjm"/><path class="gb43o-b8h"/><path class="sqs_qacof"/><path class="yde7g9buw"/><path class="jdeon9bvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-key-duotone"} {...others} />);
}

export default Component;
