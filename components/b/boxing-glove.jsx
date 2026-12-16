import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/db1icxbxv.css';
import '../../css/w/whrwbdbzq.css';
import '../../css/w/wehagntaz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="db1icxbxv"/><path class="whrwbdbzq"/><path class="wehagntaz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:boxing-glove"} {...others} />);
}

export default Component;
