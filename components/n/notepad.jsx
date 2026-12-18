import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y2z_6rbfi.css';
import '../../css/m/m_i1-drxh.css';
import '../../css/m/m-v7cz7kd.css';
import '../../css/t/t4i5wyb0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y2z_6rbfi"/><path class="m_i1-drxh"/><path class="m-v7cz7kd"/><path class="t4i5wyb0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notepad"} {...others} />);
}

export default Component;
