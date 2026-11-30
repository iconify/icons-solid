import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t0llx2bqx.css';
import '../../css/g/gwi8ygbbn.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="t0llx2bqx"/><path class="gwi8ygbbn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rotate-ccw"} {...others} />);
}

export default Component;
