import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3n0ydboy.css';
import '../../css/d/d_0idac9n.css';
import '../../css/m/m_hve_7ri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n3n0ydboy"/><path class="d_0idac9n"/><path class="m_hve_7ri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-end-horizontal"} {...others} />);
}

export default Component;
