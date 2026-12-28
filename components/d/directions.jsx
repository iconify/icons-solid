import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c6_edfw1p.css';
import '../../css/f/ffx2z-bgu.css';
import '../../css/d/d1tm1-hma.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="c6_edfw1p"/><path transform="translate(-.664 -.664)scale(1.083)" class="ffx2z-bgu"/><path transform="translate(-.664 -.664)scale(1.083)" class="d1tm1-hma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:directions"} {...others} />);
}

export default Component;
