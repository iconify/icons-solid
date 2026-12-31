import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nuseu5z2g.css';
import '../../css/t/t_8-575hq.css';
import '../../css/u/uqzxroixz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nuseu5z2g"/><path class="t_8-575hq"/><path class="uqzxroixz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rotate-to-landscape"} {...others} />);
}

export default Component;
