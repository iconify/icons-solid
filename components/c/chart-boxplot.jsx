import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ctxtoyb6q.css';
import '../../css/a/a2l8_-s6d.css';
import '../../css/u/ugcy8v5yc.css';
import '../../css/e/eddvot3rr.css';
import '../../css/m/m4e0bpbqf.css';
import '../../css/w/war2o3bfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ctxtoyb6q"/><path class="a2l8_-s6d"/><path class="ugcy8v5yc"/><path class="eddvot3rr"/><path class="m4e0bpbqf"/><path class="war2o3bfx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-boxplot"} {...others} />);
}

export default Component;
