import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l09jnm_qa.css';
import '../../css/v/vhpg3km0f.css';
import '../../css/l/lue-90bvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l09jnm_qa"/><path class="vhpg3km0f"/><path class="lue-90bvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-horizontal"} {...others} />);
}

export default Component;
