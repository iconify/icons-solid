import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zpuoxbmnm.css';
import '../../css/w/wngkapyij.css';
import '../../css/r/rq7yr5bgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="zpuoxbmnm"/><path class="wngkapyij"/><path class="rq7yr5bgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:blinds"} {...others} />);
}

export default Component;
