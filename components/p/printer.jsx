import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/a/ag040bc-t.css';
import '../../css/o/oexy5_klq.css';
import '../../css/t/tg74g3b7n.css';
import '../../css/a/a259lpoyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGQq73jbWg" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ag040bc-t"/></mask></defs><g mask="url(#SVGQq73jbWg)"><path class="oexy5_klq"/></g><g mask="url(#SVGQq73jbWg)"><path class="tg74g3b7n"/></g><path class="a259lpoyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:printer"} {...others} />);
}

export default Component;
