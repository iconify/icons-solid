import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cy0kgj1io.css';
import '../../css/e/e9cdnyaox.css';
import '../../css/i/i0brn0fwr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="cy0kgj1io"/><path class="e9cdnyaox"/><path class="i0brn0fwr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ship"} {...others} />);
}

export default Component;
