import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/togtlhb3z.css';
import '../../css/y/ys3gysbwf.css';
import '../../css/g/gypnqi39j.css';
import '../../css/i/it_edguwx.css';
import '../../css/o/ou_-ngvkq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="togtlhb3z"/><path class="ys3gysbwf"/><path class="gypnqi39j"/><path class="it_edguwx"/><path class="ou_-ngvkq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:routing-2-broken"} {...others} />);
}

export default Component;
