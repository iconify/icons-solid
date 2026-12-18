import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wxcab0mgu.css';
import '../../css/q/q79bg_b9w.css';
import '../../css/m/mnly4jq0w.css';
import '../../css/u/ucd5nr6yu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wxcab0mgu"/><path class="q79bg_b9w"/><path class="mnly4jq0w"/><path class="ucd5nr6yu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:timer-reset"} {...others} />);
}

export default Component;
