import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o6hulkb9w.css';
import '../../css/o/o09ly9jhy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o6hulkb9w"/><path class="o09ly9jhy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-pie"} {...others} />);
}

export default Component;
