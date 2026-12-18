import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/n/nfovz7bcj.css';
import '../../css/v/vtpb04b5h.css';
import '../../css/g/g7w38b5fz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="nfovz7bcj"/></g><g mask="url(#SVG4cLVzcXH)"><path class="vtpb04b5h"/></g><g mask="url(#SVG4cLVzcXH)"><path class="g7w38b5fz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scan-fingerprint"} {...others} />);
}

export default Component;
