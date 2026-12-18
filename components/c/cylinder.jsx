import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kqepcu0sw.css';
import '../../css/i/iehrcg4tz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kqepcu0sw"/><path class="iehrcg4tz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cylinder"} {...others} />);
}

export default Component;
