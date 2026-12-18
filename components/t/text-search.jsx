import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ytupfq7ua.css';
import '../../css/g/g_wq6bb5e.css';
import '../../css/q/q823lcb8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ytupfq7ua"/><path class="g_wq6bb5e"/><path class="q823lcb8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:text-search"} {...others} />);
}

export default Component;
