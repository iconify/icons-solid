import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g4zs08s-q.css';
import '../../css/t/t5p96kbde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="g4zs08s-q"/><path class="t5p96kbde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:person-wheelchair-mobility"} {...others} />);
}

export default Component;
