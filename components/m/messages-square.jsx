import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/tt1kxob-x.css';
import '../../css/q/q388co95f.css';
import '../../css/j/j20814kti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGYpj8pcSz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="tt1kxob-x"/></mask></defs><g mask="url(#SVGYpj8pcSz)"><path class="q388co95f"/></g><path class="j20814kti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:messages-square"} {...others} />);
}

export default Component;
