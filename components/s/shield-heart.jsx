import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q769e_n4o.css';
import '../../css/f/f8bxp7bqa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q769e_n4o"/><path class="f8bxp7bqa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shield-heart"} {...others} />);
}

export default Component;
