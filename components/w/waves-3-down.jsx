import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sks55tx5i.css';
import '../../css/b/bgw87wewg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sks55tx5i"/><path class="bgw87wewg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:waves-3-down"} {...others} />);
}

export default Component;
