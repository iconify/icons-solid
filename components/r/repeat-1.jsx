import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p2oi95ydu.css';
import '../../css/t/t3eeo4b5n.css';
import '../../css/y/y6zwgitia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p2oi95ydu"/><path class="t3eeo4b5n"/><path class="y6zwgitia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:repeat-1"} {...others} />);
}

export default Component;
