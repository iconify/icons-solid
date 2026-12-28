import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cn2anhbun.css';
import '../../css/z/zuql62bsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cn2anhbun"/><path class="zuql62bsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:book-down"} {...others} />);
}

export default Component;
