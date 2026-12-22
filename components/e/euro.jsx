import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jjb6rf17j.css';
import '../../css/t/t4m1v0b2q.css';
import '../../css/x/xzb3jkb-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="jjb6rf17j"/><path class="t4m1v0b2q"/><path class="xzb3jkb-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:euro"} {...others} />);
}

export default Component;
