import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y3wrpe-8m.css';
import '../../css/i/imdyhitge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y3wrpe-8m"/><path class="imdyhitge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:tray-filled"} {...others} />);
}

export default Component;
