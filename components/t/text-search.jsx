import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bi1hvpb2p.css';
import '../../css/y/y37lxsscc.css';
import '../../css/o/oog_bebpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bi1hvpb2p"/><path class="y37lxsscc"/><path class="oog_bebpt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:text-search"} {...others} />);
}

export default Component;
