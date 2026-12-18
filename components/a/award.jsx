import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s04rni6wr.css';
import '../../css/d/d-e4k4xjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s04rni6wr"/><path class="d-e4k4xjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:award"} {...others} />);
}

export default Component;
