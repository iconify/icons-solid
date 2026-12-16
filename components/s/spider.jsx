import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lcx2l6uel.css';
import '../../css/n/nyp2sdb7e.css';
import '../../css/h/h147yobbv.css';
import '../../css/f/f_ifujbnw.css';
import '../../css/d/d-m7c2_sj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="lcx2l6uel wm-shadow"/><path class="nyp2sdb7e wm-shadow"/><path class="h147yobbv"/><path class="f_ifujbnw"/><path class="d-m7c2_sj wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:spider"} {...others} />);
}

export default Component;
