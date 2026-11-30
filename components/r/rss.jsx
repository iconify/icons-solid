import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/i/i9suvvb0z.css';
import '../../css/m/mrc6keb-j.css';
import '../../css/g/gkq1d3bmj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="i9suvvb0z"/><path transform="translate(-.664 -.664)scale(1.083)" class="mrc6keb-j"/><path transform="translate(-.664 -.664)scale(1.083)" class="gkq1d3bmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rss"} {...others} />);
}

export default Component;
