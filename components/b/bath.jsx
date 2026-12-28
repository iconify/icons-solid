import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/opp-12b-k.css';
import '../../css/j/jgfbosbco.css';
import '../../css/c/cy1x1h35w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="opp-12b-k"/><path class="jgfbosbco"/><path class="cy1x1h35w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bath"} {...others} />);
}

export default Component;
