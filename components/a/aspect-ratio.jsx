import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qovq7tbqz.css';
import '../../css/v/vyaa20bqq.css';
import '../../css/p/p1t3lwb8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qovq7tbqz"/><path class="vyaa20bqq"/><path class="p1t3lwb8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:aspect-ratio"} {...others} />);
}

export default Component;
