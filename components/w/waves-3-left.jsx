import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f3zwyrtdc.css';
import '../../css/p/pjq4yhnde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f3zwyrtdc"/><path class="pjq4yhnde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:waves-3-left"} {...others} />);
}

export default Component;
