import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ievmjkb-z.css';
import '../../css/m/m3m_ci5yd.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/e/eytna43vg.css';
import '../../css/f/fu30scr9y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ievmjkb-z"/><path class="m3m_ci5yd"/><path class="lxqdbpbzn"/><path class="eytna43vg"/><path class="fu30scr9y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sound"} {...others} />);
}

export default Component;
