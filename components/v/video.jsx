import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wmnfgic5h.css';
import '../../css/s/s-qzqw-bn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wmnfgic5h"/><path class="s-qzqw-bn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:video"} {...others} />);
}

export default Component;
