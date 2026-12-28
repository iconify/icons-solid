import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e9pfakb9j.css';
import '../../css/p/p1t3aj7df.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e9pfakb9j"/><path class="p1t3aj7df"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:clipboard-plus"} {...others} />);
}

export default Component;
