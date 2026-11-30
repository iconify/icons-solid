import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k7uu6hs2p.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/o/ovpb2acqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k7uu6hs2p"/><path class="jy2u6qbys"/><path class="ovpb2acqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:type"} {...others} />);
}

export default Component;
