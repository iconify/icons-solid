import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o9job6blj.css';
import '../../css/m/m-1qrhbur.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o9job6blj"/><path class="m-1qrhbur"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:tray-empty"} {...others} />);
}

export default Component;
