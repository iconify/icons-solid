import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q0dvx-b2s.css';
import '../../css/v/vsov8dron.css';
import '../../css/l/lzbxov5iz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q0dvx-b2s"/><path class="vsov8dron"/><path class="lzbxov5iz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-start-vertical"} {...others} />);
}

export default Component;
