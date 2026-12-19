import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxyheqb6v.css';
import '../../css/a/ajiy1ur8d.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/s/s_hrv49iu.css';
import '../../css/j/j1gzww82h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxyheqb6v"/><path class="ajiy1ur8d"/><g class="fj-6xh4wb"><path class="s_hrv49iu"/><path class="j1gzww82h"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xd-twotone"} {...others} />);
}

export default Component;
