import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tvx-qzh7d.css';
import '../../css/i/i4sc9nbfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tvx-qzh7d"/><path class="i4sc9nbfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-left-to-line"} {...others} />);
}

export default Component;
