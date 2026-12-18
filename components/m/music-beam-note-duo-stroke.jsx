import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pz836ibuu.css';
import '../../css/w/wcxfyobvr.css';
import '../../css/d/d6c7fgbua.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pz836ibuu"/><path class="wcxfyobvr"/><path class="d6c7fgbua"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:music-beam-note-duo-stroke"} {...others} />);
}

export default Component;
