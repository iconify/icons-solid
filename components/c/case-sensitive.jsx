import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tk9z1gb9x.css';
import '../../css/f/fwitpsedy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tk9z1gb9x"/><path class="fwitpsedy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:case-sensitive"} {...others} />);
}

export default Component;
