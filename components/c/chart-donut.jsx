import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/ttp6onf0e.css';
import '../../css/a/am7p8eh_i.css';
import '../../css/z/zt-nbtb4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ttp6onf0e"/><path class="am7p8eh_i"/><path class="zt-nbtb4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-donut"} {...others} />);
}

export default Component;
