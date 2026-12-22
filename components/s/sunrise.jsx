import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3n0ydboy.css';
import '../../css/v/vzp-_nb5s.css';
import '../../css/p/pp53k-bqg.css';
import '../../css/v/v7a0542km.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n3n0ydboy"/><path class="vzp-_nb5s"/><path class="pp53k-bqg"/><path class="v7a0542km"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sunrise"} {...others} />);
}

export default Component;
