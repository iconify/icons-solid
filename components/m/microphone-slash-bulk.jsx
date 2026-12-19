import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ljzt98bcb.css';
import '../../css/n/n7hnbybag.css';
import '../../css/a/ab-dk5rqb.css';
import '../../css/i/i58vyeb_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ljzt98bcb"/><path class="n7hnbybag"/><path class="ab-dk5rqb"/><path class="i58vyeb_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-slash-bulk"} {...others} />);
}

export default Component;
