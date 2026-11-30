import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/b/b2fwy8bow.css';
import '../../css/c/c0w_9i-tr.css';
import '../../css/c/cfcllo1xc.css';
import '../../css/o/o9cra_ltt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGrw5TEbHe" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="b2fwy8bow"/></mask></defs><g mask="url(#SVGrw5TEbHe)"><path class="c0w_9i-tr"/></g><path class="cfcllo1xc"/><path class="o9cra_ltt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tags"} {...others} />);
}

export default Component;
