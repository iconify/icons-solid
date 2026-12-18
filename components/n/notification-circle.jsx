import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n8dha4b1u.css';
import '../../css/v/vj25scb-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n8dha4b1u"/><path class="vj25scb-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:notification-circle"} {...others} />);
}

export default Component;
