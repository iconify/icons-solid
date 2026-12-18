import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f0200--8n.css';
import '../../css/z/z-12d-87v.css';
import '../../css/v/vrmvnv57k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f0200--8n"/><path class="z-12d-87v"/><path class="vrmvnv57k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:troubleshoot-duo-stroke"} {...others} />);
}

export default Component;
