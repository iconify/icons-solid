import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vamq3s_4q.css';
import '../../css/q/q5fp7ub-u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vamq3s_4q"/><path class="q5fp7ub-u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:hand-fist"} {...others} />);
}

export default Component;
