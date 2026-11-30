import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xrdve4bnt.css';
import '../../css/t/t4oaxnbys.css';
import '../../css/a/agiu-ccls.css';
import '../../css/i/i7lkcp-me.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xrdve4bnt"/><path class="t4oaxnbys"/><path class="agiu-ccls"/><path class="i7lkcp-me"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cherry"} {...others} />);
}

export default Component;
