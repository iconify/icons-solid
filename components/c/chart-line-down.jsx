import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y4yub1b5g.css';
import '../../css/q/qb8wgs1dk.css';
import '../../css/t/tudgjj5pv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y4yub1b5g"/><path class="qb8wgs1dk"/><path class="tudgjj5pv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-line-down"} {...others} />);
}

export default Component;
