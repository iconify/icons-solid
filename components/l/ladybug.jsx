import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y78v1_bsg.css';
import '../../css/g/gpjgzbb6a.css';
import '../../css/y/yz669ksoi.css';
import '../../css/x/xp7e9q5sr.css';
import '../../css/f/fqux-actf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="y78v1_bsg"/><path class="gpjgzbb6a"/><path class="yz669ksoi"/><path class="xp7e9q5sr"/><path class="fqux-actf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ladybug"} {...others} />);
}

export default Component;
