import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/onvhrmb9o.css';
import '../../css/n/n50da4bal.css';
import '../../css/w/wpdo1ob5u.css';
import '../../css/r/ry3lhn1-a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="onvhrmb9o"/><path class="n50da4bal"/><path class="wpdo1ob5u"/><path class="ry3lhn1-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:award-3"} {...others} />);
}

export default Component;
