import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/b/bq5p-dbnf.css';
import '../../css/v/vcba39qvu.css';
import '../../css/c/co_6-4bmn.css';
import '../../css/z/z01llac4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG1iwQwdGK" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="bq5p-dbnf"/></mask></defs><g mask="url(#SVG1iwQwdGK)"><path class="vcba39qvu"/></g><g mask="url(#SVG1iwQwdGK)"><path class="co_6-4bmn"/></g><path class="z01llac4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:library"} {...others} />);
}

export default Component;
