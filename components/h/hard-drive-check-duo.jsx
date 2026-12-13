import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/ji_5xibyu.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fem37ac5z.css';
import '../../css/z/z5xbstbbf.css';
import '../../css/x/xgp9xq0-j.css';
import '../../css/u/up4rwfbbw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ji_5xibyu secondary"/><g class="dt0cm9dhy primary"><path class="fem37ac5z"/><path class="z5xbstbbf"/><path class="xgp9xq0-j"/><path class="up4rwfbbw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:hard-drive-check-duo"} {...others} />);
}

export default Component;
