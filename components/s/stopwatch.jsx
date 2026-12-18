import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wxcab0mgu.css';
import '../../css/w/wuhq8esdh.css';
import '../../css/j/j49_hco9k.css';
import '../../css/u/ucd5nr6yu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wxcab0mgu"/><path class="wuhq8esdh"/><path class="j49_hco9k"/><path class="ucd5nr6yu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:stopwatch"} {...others} />);
}

export default Component;
