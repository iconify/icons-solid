import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zwko3rb-r.css';
import '../../css/w/wi2ialb8s.css';
import '../../css/n/nqnbdac0p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zwko3rb-r"/><path class="wi2ialb8s"/><path class="nqnbdac0p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sitemap"} {...others} />);
}

export default Component;
