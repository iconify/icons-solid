import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/l/l52jgha7w.css';
import '../../css/j/j-08ju0eu.css';
import '../../css/z/zpswnobpw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGq5DsvewQ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="l52jgha7w"/></mask></defs><g mask="url(#SVGq5DsvewQ)"><path class="j-08ju0eu"/></g><path class="zpswnobpw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folders"} {...others} />);
}

export default Component;
