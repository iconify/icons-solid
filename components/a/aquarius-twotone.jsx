import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wsxm2_o6k.css';
import '../../css/v/v5-pzcb9j.css';
import '../../css/u/u76qn6b7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wsxm2_o6k"/><path class="v5-pzcb9j"/><path class="u76qn6b7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:aquarius-twotone"} {...others} />);
}

export default Component;
