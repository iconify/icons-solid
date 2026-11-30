import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/ademoobzz.css';
import '../../css/f/fhs0ucwcy.css';
import '../../css/c/c5rm488bv.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="ademoobzz"/><path class="fhs0ucwcy"/><path class="c5rm488bv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:whiteboard"} {...others} />);
}

export default Component;
