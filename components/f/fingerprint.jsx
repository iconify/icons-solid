import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cfsyjsb7f.css';
import '../../css/o/ozar16q5e.css';
import '../../css/p/pigh5mb4j.css';
import '../../css/a/aipz4tbxt.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="cfsyjsb7f"/><path class="ozar16q5e"/><path class="pigh5mb4j"/><path class="aipz4tbxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:fingerprint"} {...others} />);
}

export default Component;
