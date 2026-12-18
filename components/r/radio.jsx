import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t4fug8b_f.css';
import '../../css/j/j9cbnlb9z.css';
import '../../css/w/w57r108ow.css';
import '../../css/t/t7jkkobcq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="t4fug8b_f"/><path class="j9cbnlb9z"/><path class="w57r108ow"/><path class="t7jkkobcq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radio"} {...others} />);
}

export default Component;
