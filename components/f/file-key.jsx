import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/so7mw9b0c.css';
import '../../css/e/elccv904i.css';
import '../../css/a/ahjtlksti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="so7mw9b0c"/><path class="elccv904i"/><path class="ahjtlksti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:file-key"} {...others} />);
}

export default Component;
