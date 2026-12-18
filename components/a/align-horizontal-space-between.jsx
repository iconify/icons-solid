import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q0dvx-b2s.css';
import '../../css/a/apc20z81b.css';
import '../../css/a/axd3ie84n.css';
import '../../css/i/i0syplbsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q0dvx-b2s"/><path class="apc20z81b"/><path class="axd3ie84n"/><path class="i0syplbsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-horizontal-space-between"} {...others} />);
}

export default Component;
