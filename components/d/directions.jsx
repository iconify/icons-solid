import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c6_edfw1p.css';
import '../../css/b/brhdg25my.css';
import '../../css/n/nx9xspb6t.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="c6_edfw1p"/><path transform="translate(-.664 -.664)scale(1.083)" class="brhdg25my"/><path transform="translate(-.664 -.664)scale(1.083)" class="nx9xspb6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:directions"} {...others} />);
}

export default Component;
