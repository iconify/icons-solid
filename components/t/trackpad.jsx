import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uf_wwvbrz.css';
import '../../css/y/y71ss03yo.css';
import '../../css/p/p35c3m81b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uf_wwvbrz"/><path class="y71ss03yo"/><path class="p35c3m81b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trackpad"} {...others} />);
}

export default Component;
