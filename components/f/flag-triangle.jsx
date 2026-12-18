import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dczlkoj7u.css';
import '../../css/g/g5ctusbfz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dczlkoj7u"/><path class="g5ctusbfz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flag-triangle"} {...others} />);
}

export default Component;
