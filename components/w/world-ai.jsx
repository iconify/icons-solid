import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k4gb_qbpc.css';
import '../../css/e/elyu2vpcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k4gb_qbpc"/><path class="elyu2vpcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:world-ai"} {...others} />);
}

export default Component;
