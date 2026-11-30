import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r550zgb-x.css';
import '../../css/j/jbe-7z2es.css';
import '../../css/y/yz5c2ybqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r550zgb-x"/><path class="jbe-7z2es"/><path class="yz5c2ybqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bath"} {...others} />);
}

export default Component;
