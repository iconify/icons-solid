import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gx33fob5m.css';
import '../../css/d/dwx9w6slu.css';
import '../../css/r/r9ljl70tw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gx33fob5m"/><path class="dwx9w6slu"/><path class="r9ljl70tw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-down-a-z"} {...others} />);
}

export default Component;
