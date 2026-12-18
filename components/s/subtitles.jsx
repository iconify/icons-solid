import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/db_dqgbwn.css';
import '../../css/f/frha16b0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="db_dqgbwn"/><path class="frha16b0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:subtitles"} {...others} />);
}

export default Component;
