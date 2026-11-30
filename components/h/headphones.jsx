import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a7x2mkb7t.css';
import '../../css/n/ntvba5vqt.css';
import '../../css/p/p0cwi0hrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a7x2mkb7t"/><path class="ntvba5vqt"/><path class="p0cwi0hrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:headphones"} {...others} />);
}

export default Component;
