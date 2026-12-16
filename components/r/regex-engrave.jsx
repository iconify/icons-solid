import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nj0sqybit.css';
import '../../css/f/f8jduhb-m.css';
import '../../css/u/uva4xacix.css';
import '../../css/f/fj89edb9y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="nj0sqybit wm-k"/><path class="f8jduhb-m wm-shadow"/><path class="uva4xacix wm-k"/><path class="fj89edb9y wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:regex-engrave"} {...others} />);
}

export default Component;
