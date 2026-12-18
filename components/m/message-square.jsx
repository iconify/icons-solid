import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/phmn2lefk.css';
import '../../css/p/p8yodsbht.css';
import '../../css/u/uv6qcy5qc.css';
import '../../css/o/ok862hsap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="phmn2lefk"/><path class="p8yodsbht"/><path class="uv6qcy5qc"/><path class="ok862hsap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-square"} {...others} />);
}

export default Component;
