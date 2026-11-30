import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d5299rerk.css';
import '../../css/s/s87-ewoul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d5299rerk"/><path class="s87-ewoul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:running-shoe"} {...others} />);
}

export default Component;
