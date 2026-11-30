import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/llpd8wblk.css';
import '../../css/q/q30okt2gg.css';
import '../../css/a/a7av0mkgx.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="llpd8wblk"/><path class="q30okt2gg"/><path class="a7av0mkgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:mic"} {...others} />);
}

export default Component;
