import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/x/xng-4w08c.css';
import '../../css/d/dnjq5pbwv.css';
import '../../css/i/iadgp98do.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="xng-4w08c"/><path class="dnjq5pbwv"/><path class="iadgp98do"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:kanban"} {...others} />);
}

export default Component;
