import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wa9egbbek.css';
import '../../css/w/wb8i3cc9b.css';
import '../../css/h/hp4-7lr4p.css';
import '../../css/n/njqiplbtq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wa9egbbek"/><path class="wb8i3cc9b"/><path class="hp4-7lr4p"/><path class="njqiplbtq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pt-30-1x1"} {...others} />);
}

export default Component;
