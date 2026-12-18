import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rdwq_xvlp.css';
import '../../css/k/kghv86bgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rdwq_xvlp"/><path class="kghv86bgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-histogram"} {...others} />);
}

export default Component;
