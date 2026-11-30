import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k8d7bd2_j.css';
import '../../css/g/gnzsd0nbc.css';
import '../../css/c/c7f6jg4mz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k8d7bd2_j"/><path class="gnzsd0nbc"/><path class="c7f6jg4mz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chair"} {...others} />);
}

export default Component;
