import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/m1xbfebow.css';
import '../../css/y/yt2tk5but.css';
import '../../css/f/f9z2reb0v.css';
import '../../css/t/tuxmank3a.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="m1xbfebow"/><path class="yt2tk5but"/><path class="f9z2reb0v"/><path class="tuxmank3a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:jm-4x3"} {...others} />);
}

export default Component;
