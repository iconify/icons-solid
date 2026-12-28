import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jjt6mabwq.css';
import '../../css/k/k9vt4ibqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jjt6mabwq"/><path class="k9vt4ibqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:image-up"} {...others} />);
}

export default Component;
