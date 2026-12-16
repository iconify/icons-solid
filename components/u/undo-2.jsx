import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/sqaj3wbtr.css';
import '../../css/t/tnjv_5b4d.css';
import '../../css/i/igoaicbgm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="sqaj3wbtr"/><path class="tnjv_5b4d"/><path class="igoaicbgm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:undo-2"} {...others} />);
}

export default Component;
