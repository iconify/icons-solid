import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/s/sfvjd_ppk.css';
import '../../css/y/yce12fbfv.css';
import '../../css/j/jo2t_0kdz.css';
import '../../css/h/hxvi8qb9a.css';
import '../../css/h/h8rm4bbin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="sfvjd_ppk"/></g><path class="yce12fbfv"/><path class="jo2t_0kdz"/><path class="hxvi8qb9a"/><path class="h8rm4bbin"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-programing-duotone"} {...others} />);
}

export default Component;
