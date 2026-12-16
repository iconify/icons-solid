import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/e/e3sbeusff.css';
import '../../css/y/y7g3r1wkf.css';
import '../../css/m/mwdlutbzj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="e3sbeusff"/><path class="y7g3r1wkf"/><path class="mwdlutbzj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:mail-account-01"} {...others} />);
}

export default Component;
