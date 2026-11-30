import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xbh8agc3x.css';
import '../../css/p/pbzeq4b1a.css';
import '../../css/e/e38t2ub2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xbh8agc3x"/><path class="xbh8agc3x"/><path class="pbzeq4b1a"/><path class="e38t2ub2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:feather-duotone"} {...others} />);
}

export default Component;
