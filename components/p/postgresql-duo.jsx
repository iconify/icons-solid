import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u34k7p6ll.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vcy4yzbxr.css';
import '../../css/v/v5wwi-bdo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary u34k7p6ll"/><g class="dt0cm9dhy primary"><path class="vcy4yzbxr"/><path class="v5wwi-bdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:postgresql-duo"} {...others} />);
}

export default Component;
