import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ure88zb4t.css';
import '../../css/d/dy1-jcc9f.css';
import '../../css/u/u-5gsgb7d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ure88zb4t"/><path class="dy1-jcc9f"/><path class="u-5gsgb7d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:award-twotone"} {...others} />);
}

export default Component;
