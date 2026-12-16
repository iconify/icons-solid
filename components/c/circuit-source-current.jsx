import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xjk2ptx8k.css';
import '../../css/b/buqmkq1by.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xjk2ptx8k"/><path class="buqmkq1by"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:circuit-source-current"} {...others} />);
}

export default Component;
