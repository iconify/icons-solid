import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/n/n5mptvbin.css';
import '../../css/p/p-fqadbpj.css';
import '../../css/p/p2uf0lbbs.css';
import '../../css/a/akxqazbfz.css';
import '../../css/l/lbmpclr6l.css';
import '../../css/h/h8ldgnb7z.css';
import '../../css/r/rdrrppscm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="n5mptvbin wm-shadow"/><path class="p-fqadbpj"/><path class="p2uf0lbbs"/><path class="akxqazbfz"/><path class="lbmpclr6l"/><path class="h8ldgnb7z"/><path class="rdrrppscm wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:rotate-3d"} {...others} />);
}

export default Component;
