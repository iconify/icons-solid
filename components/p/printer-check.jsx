import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s-d8rkb-v.css';
import '../../css/h/hpv06zfmd.css';
import '../../css/o/osnkhl3bx.css';
import '../../css/k/ka-jgnm7z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s-d8rkb-v wm-k"/><path class="hpv06zfmd wm-k"/><path class="osnkhl3bx wm-a"/><path class="ka-jgnm7z wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:printer-check"} {...others} />);
}

export default Component;
