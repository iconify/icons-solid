import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wi_xp5pnj.css';
import '../../css/d/d-yhs68ru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wi_xp5pnj"/><path class="d-yhs68ru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:earth"} {...others} />);
}

export default Component;
