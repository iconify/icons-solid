import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etspeac7a.css';
import '../../css/u/udpd98u6k.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="etspeac7a"/><path class="udpd98u6k"/><path class="idia3yrow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-bag-plus"} {...others} />);
}

export default Component;
