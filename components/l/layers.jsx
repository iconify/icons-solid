import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eoowpkx7i.css';
import '../../css/y/yq75rzbmq.css';
import '../../css/w/wwyvoboyw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="eoowpkx7i"/><path class="yq75rzbmq"/><path class="wwyvoboyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layers"} {...others} />);
}

export default Component;
