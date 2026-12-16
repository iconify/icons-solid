import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/juwbpsbzm.css';
import '../../css/j/j67p3xn-f.css';
import '../../css/k/k-moqubxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="juwbpsbzm"/><path class="j67p3xn-f"/><path class="k-moqubxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:shield-ban"} {...others} />);
}

export default Component;
