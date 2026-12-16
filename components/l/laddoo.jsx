import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fdb8whofd.css';
import '../../css/b/bly4y08xb.css';
import '../../css/x/x7p52bcrf.css';
import '../../css/b/bm_sh5b8e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fdb8whofd wm-k"/><path class="bly4y08xb wm-k"/><path class="wm-k x7p52bcrf"/><path class="bm_sh5b8e wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:laddoo"} {...others} />);
}

export default Component;
