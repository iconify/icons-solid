import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vdy6zqbof.css';
import '../../css/l/lnfserj5n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vdy6zqbof"/><path clip-rule="evenodd" class="lnfserj5n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:camera-solid"} {...others} />);
}

export default Component;
