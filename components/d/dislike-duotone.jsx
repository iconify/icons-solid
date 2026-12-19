import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gr7itac0z.css';
import '../../css/z/z2u-8kbmj.css';
import '../../css/x/x8c5sfblk.css';
import '../../css/s/s-eo7wblq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gr7itac0z"/><path class="z2u-8kbmj"/></g><path class="x8c5sfblk"/><path class="s-eo7wblq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dislike-duotone"} {...others} />);
}

export default Component;
