import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kz0k30bvf.css';
import '../../css/y/yq_-r-b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kz0k30bvf"/><path class="yq_-r-b7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevrons-left-right"} {...others} />);
}

export default Component;
