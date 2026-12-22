import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hroc3zpli.css';
import '../../css/v/v77h2-0sc.css';
import '../../css/s/s5_71lbjs.css';
import '../../css/o/oqj0ebx5l.css';
import '../../css/c/cdwbykblh.css';
import '../../css/i/iws054s8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="hroc3zpli"/><path class="v77h2-0sc"/><path class="s5_71lbjs"/><path class="oqj0ebx5l"/><path class="cdwbykblh"/><path class="iws054s8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:package-x"} {...others} />);
}

export default Component;
