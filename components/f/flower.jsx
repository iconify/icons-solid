import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s_y_y8qvv.css';
import '../../css/s/s25-o9b5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s_y_y8qvv"/><path class="s25-o9b5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flower"} {...others} />);
}

export default Component;
