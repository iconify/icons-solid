import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iuhk-ccgt.css';
import '../../css/u/u5lp0rbqq.css';
import '../../css/h/h_nr0tcpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iuhk-ccgt"/><path class="u5lp0rbqq"/><path class="h_nr0tcpr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:save-all"} {...others} />);
}

export default Component;
