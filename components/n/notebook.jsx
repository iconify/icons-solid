import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho3qmv7w.css';
import '../../css/m/m1hjpnbmu.css';
import '../../css/k/k9cxcyg8n.css';
import '../../css/m/mt-yx9-9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tho3qmv7w"/><path class="m1hjpnbmu"/><path class="k9cxcyg8n"/><path class="mt-yx9-9f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notebook"} {...others} />);
}

export default Component;
