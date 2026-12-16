import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j1hlz_4ng.css';
import '../../css/g/gzt2fym2j.css';
import '../../css/p/pzzvdv3nt.css';
import '../../css/s/ssbemsxmg.css';
import '../../css/t/t-4qeipvq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j1hlz_4ng wm-a"/><path class="gzt2fym2j wm-k"/><path class="pzzvdv3nt wm-k"/><path class="ssbemsxmg wm-a"/><path class="t-4qeipvq wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:thandai"} {...others} />);
}

export default Component;
