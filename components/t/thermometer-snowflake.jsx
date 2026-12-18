import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d6vkfjbwg.css';
import '../../css/h/h30g5-bvb.css';
import '../../css/s/saee3heis.css';
import '../../css/i/izlowrb2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="d6vkfjbwg"/><path class="h30g5-bvb"/><path class="saee3heis"/><path class="izlowrb2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:thermometer-snowflake"} {...others} />);
}

export default Component;
