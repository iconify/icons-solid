import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v_dxmrock.css';
import '../../css/j/jsa0laczf.css';
import '../../css/n/n4bnh7lfu.css';
import '../../css/b/bjpcngbdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v_dxmrock"/><path class="jsa0laczf"/><path class="n4bnh7lfu"/><path class="bjpcngbdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:stopwatch"} {...others} />);
}

export default Component;
