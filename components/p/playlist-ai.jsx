import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gypx9rbsj.css';
import '../../css/x/xpb0pqbdj.css';
import '../../css/z/zej1jnb8s.css';
import '../../css/k/k7gwa632g.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gypx9rbsj"/><path class="xpb0pqbdj"/><path class="zej1jnb8s"/><path class="k7gwa632g"/><path class="fvd6inbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:playlist-ai"} {...others} />);
}

export default Component;
