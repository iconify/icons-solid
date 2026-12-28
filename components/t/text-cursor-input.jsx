import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/g/gnkhtjdhp.css';
import '../../css/a/arzy0ccdy.css';
import '../../css/h/hlpj2vbqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGU9bowuvZ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="gnkhtjdhp"/></mask></defs><g mask="url(#SVGU9bowuvZ)"><path class="arzy0ccdy"/></g><path class="hlpj2vbqo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:text-cursor-input"} {...others} />);
}

export default Component;
