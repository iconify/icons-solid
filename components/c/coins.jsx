import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/fk6rtkbhh.css';
import '../../css/e/ew_qb5bni.css';
import '../../css/u/us3s4fulf.css';
import '../../css/e/e7p5gv2sn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG1zvASccV" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="fk6rtkbhh"/></mask></defs><g mask="url(#SVG1zvASccV)"><path class="ew_qb5bni"/></g><path class="us3s4fulf"/><path class="e7p5gv2sn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:coins"} {...others} />);
}

export default Component;
