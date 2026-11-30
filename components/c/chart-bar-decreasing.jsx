import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/i/ilqv3bb0i.css';
import '../../css/d/d01-dbc6p.css';
import '../../css/i/i58dq7vfd.css';
import '../../css/u/udgse8txy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="ilqv3bb0i"/><path class="d01-dbc6p"/><path class="i58dq7vfd"/><path class="udgse8txy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-bar-decreasing"} {...others} />);
}

export default Component;
