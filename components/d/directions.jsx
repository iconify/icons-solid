import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/glra_hbrb.css';
import '../../css/d/d3yk2r4gm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="glra_hbrb"/><path class="d3yk2r4gm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:directions"} {...others} />);
}

export default Component;
