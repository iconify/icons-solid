import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a8oyks3jb.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/r7dluibce.css';
import '../../css/s/shx5uobcb.css';
import '../../css/i/iybs_yend.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGFHIvTcmC"><rect class="a8oyks3jb"/></clipPath></defs><g clip-path="url(#SVGFHIvTcmC)" transform="scale(1.33333 1)" class="d2kvgvbvc"><path class="r7dluibce"/><path class="shx5uobcb"/><path class="iybs_yend"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sl-1x1"} {...others} />);
}

export default Component;
