import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dqv9ok9vz.css';
import '../../css/g/g8d9oabzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dqv9ok9vz"/><path class="g8d9oabzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:squares-exclude"} {...others} />);
}

export default Component;
