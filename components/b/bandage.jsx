import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h4uo8lv3n.css';
import '../../css/w/wo3yh-bsz.css';
import '../../css/b/b8zngsbjw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h4uo8lv3n"/><path class="wo3yh-bsz"/><path class="b8zngsbjw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bandage"} {...others} />);
}

export default Component;
