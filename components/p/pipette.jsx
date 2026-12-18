import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y7smkvnjq.css';
import '../../css/x/xl_2b01gx.css';
import '../../css/y/y24m_ebnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y7smkvnjq"/><path class="xl_2b01gx"/><path class="y24m_ebnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pipette"} {...others} />);
}

export default Component;
