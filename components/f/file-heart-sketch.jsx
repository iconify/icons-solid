import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zdpxkzbhy.css';
import '../../css/h/hl44c59gt.css';
import '../../css/c/clwa10b9i.css';
import '../../css/r/rax3dpgbf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="zdpxkzbhy"/><path class="hl44c59gt wm-a"/><path class="clwa10b9i wm-k"/><path class="rax3dpgbf wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-heart-sketch"} {...others} />);
}

export default Component;
