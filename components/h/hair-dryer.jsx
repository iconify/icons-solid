import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0n5uzb9l.css';
import '../../css/y/yb4alwbwq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v0n5uzb9l"/><path class="yb4alwbwq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hair-dryer"} {...others} />);
}

export default Component;
