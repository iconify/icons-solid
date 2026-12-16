import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oqf66vajy.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/a/aflf6sr1x.css';
import '../../css/d/d2_0c3bwi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oqf66vajy"/><path class="qr4ochb5c wm-s"/><path class="aflf6sr1x"/><path class="d2_0c3bwi wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:umbrella-off-duo"} {...others} />);
}

export default Component;
