import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j2muwcb2f.css';
import '../../css/r/rqq_b4r7v.css';
import '../../css/a/ajbnrkxpp.css';
import '../../css/i/i050mfion.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="j2muwcb2f"/><path class="rqq_b4r7v wm-shadow"/><path class="ajbnrkxpp"/><path class="i050mfion wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:worm-engrave"} {...others} />);
}

export default Component;
