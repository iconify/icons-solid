import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/u/utnk78btr.css';
import '../../css/k/k7kr8n09a.css';
import '../../css/f/f4arqabep.css';
import '../../css/y/y_b03zbif.css';
import '../../css/y/y-6xlzbeg.css';
import '../../css/y/y9amkh99y.css';
import '../../css/k/kn6ik1w-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="utnk78btr wm-shadow"/><path class="k7kr8n09a"/><path class="f4arqabep"/><path class="y_b03zbif"/><path class="y-6xlzbeg"/><path class="wm-shine y9amkh99y"/><path class="kn6ik1w-e wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:taco"} {...others} />);
}

export default Component;
