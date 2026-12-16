import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l10qo0b4a.css';
import '../../css/m/m_d1bjabk.css';
import '../../css/y/ytxtiybit.css';
import '../../css/m/mtreugqse.css';
import '../../css/o/o827bbcav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l10qo0b4a"/><path class="m_d1bjabk wm-a"/><path class="ytxtiybit"/><path class="mtreugqse wm-a"/><path class="o827bbcav wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:dental-chair-duo"} {...others} />);
}

export default Component;
