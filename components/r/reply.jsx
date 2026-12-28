import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/ofhv-rfpo.css';
import '../../css/b/buas0db-o.css';
import '../../css/m/mlgnq6dvt.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="ofhv-rfpo"/><path class="buas0db-o"/><path class="mlgnq6dvt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:reply"} {...others} />);
}

export default Component;
