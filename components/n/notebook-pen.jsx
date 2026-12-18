import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/y/y9r47jb8k.css';
import '../../css/k/kg8mcsbqr.css';
import '../../css/p/pjlsw2z7e.css';
import '../../css/x/xqeekubyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG29ySbdri" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="y9r47jb8k"/></mask></defs><g mask="url(#SVG29ySbdri)"><path class="kg8mcsbqr"/></g><g mask="url(#SVG29ySbdri)"><path class="pjlsw2z7e"/></g><path class="xqeekubyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notebook-pen"} {...others} />);
}

export default Component;
