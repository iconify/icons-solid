import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gg0ktwbmc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pb3n620ay.css';
import '../../css/v/v97oa84as.css';
import '../../css/j/j6763ib0i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gg0ktwbmc secondary"/><g class="dt0cm9dhy primary"><path class="pb3n620ay"/><path class="v97oa84as"/><path class="j6763ib0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:align-horizontal-justify-end-duo"} {...others} />);
}

export default Component;
