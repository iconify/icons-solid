import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wwq87mt7m.css';
import '../../css/y/ysb7fub1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wwq87mt7m"/><path class="ysb7fub1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:database-x"} {...others} />);
}

export default Component;
