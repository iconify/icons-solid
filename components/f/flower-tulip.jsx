import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t7bva0bqi.css';
import '../../css/z/ziytgzz7w.css';
import '../../css/y/y7j4ftb2j.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="t7bva0bqi"/><path class="ziytgzz7w"/><path class="y7j4ftb2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:flower-tulip"} {...others} />);
}

export default Component;
