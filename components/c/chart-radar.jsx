import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/c-jin9bka.css';
import '../../css/r/rvzzxo1ih.css';
import '../../css/v/v_7qbebop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="c-jin9bka"/><path class="rvzzxo1ih"/><path class="v_7qbebop"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:chart-radar"} {...others} />);
}

export default Component;
