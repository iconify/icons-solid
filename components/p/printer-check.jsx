import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/b/baxnmoe7g.css';
import '../../css/o/oexy5_klq.css';
import '../../css/e/ej6apzpaj.css';
import '../../css/v/vyz3k-bdn.css';
import '../../css/z/zyz36ibdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGvE3MgbJV" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="baxnmoe7g"/></mask></defs><g mask="url(#SVGvE3MgbJV)"><path class="oexy5_klq"/></g><g mask="url(#SVGvE3MgbJV)"><path class="ej6apzpaj"/></g><path class="vyz3k-bdn"/><path class="zyz36ibdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:printer-check"} {...others} />);
}

export default Component;
