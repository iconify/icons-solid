import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/y/yo7wrebls.css';
import '../../css/w/wbewogzuh.css';
import '../../css/h/hokef-7bn.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGnKp9tnTU" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="yo7wrebls"/></mask></defs><g mask="url(#SVGnKp9tnTU)"><path class="wbewogzuh"/></g><path class="hokef-7bn"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:copy-ai"} {...others} />);
}

export default Component;
