import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sg2fedcps.css';
import '../../css/o/of_a1_v_p.css';
import '../../css/j/j1v_2de8o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sg2fedcps"/><path class="of_a1_v_p"/><path class="j1v_2de8o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scan-search"} {...others} />);
}

export default Component;
