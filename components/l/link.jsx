import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xb0f4wq9e.css';
import '../../css/k/kfzxhe6hz.css';
import '../../css/u/uro87dbly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xb0f4wq9e"/><path class="kfzxhe6hz"/><path class="uro87dbly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:link"} {...others} />);
}

export default Component;
