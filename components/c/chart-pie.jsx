import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymn255b-t.css';
import '../../css/c/c1xdusqar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ymn255b-t"/><path class="c1xdusqar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-pie"} {...others} />);
}

export default Component;
