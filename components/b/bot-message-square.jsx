import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y-v_4zbuj.css';
import '../../css/p/prfp6_iya.css';
import '../../css/g/gi58yvb7m.css';
import '../../css/m/m0jtp6b6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="y-v_4zbuj"/><path class="prfp6_iya"/><path class="gi58yvb7m"/><path class="m0jtp6b6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bot-message-square"} {...others} />);
}

export default Component;
