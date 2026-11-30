import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ogts9i2ef.css';
import '../../css/k/ku_choobn.css';
import '../../css/q/q7wwxcb1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ogts9i2ef"/><path class="ku_choobn"/><path class="q7wwxcb1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:phone-call"} {...others} />);
}

export default Component;
