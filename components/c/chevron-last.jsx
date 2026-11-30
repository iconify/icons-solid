import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w312zsb4r.css';
import '../../css/a/atk8lmuis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w312zsb4r"/><path class="atk8lmuis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevron-last"} {...others} />);
}

export default Component;
