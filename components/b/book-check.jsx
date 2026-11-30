import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ccaeoqbuz.css';
import '../../css/g/gs72rabhy.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ccaeoqbuz"/><path class="gs72rabhy"/><path class="wy_67ibjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-check"} {...others} />);
}

export default Component;
