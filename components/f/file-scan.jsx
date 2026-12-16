import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/x7rvucc_d.css';
import '../../css/n/ndbpsyb6z.css';
import '../../css/c/cn47hmbjp.css';
import '../../css/c/cbg8tvxai.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow x7rvucc_d"/><path class="ndbpsyb6z wm-shadow"/><path class="cn47hmbjp"/><path class="cbg8tvxai"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:file-scan"} {...others} />);
}

export default Component;
