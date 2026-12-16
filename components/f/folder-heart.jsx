import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oesloqbxv.css';
import '../../css/c/c4mgimmib.css';
import '../../css/b/b2big-bjd.css';
import '../../css/n/n-x_jrbss.css';
import '../../css/d/d-a_7iumc.css';
import '../../css/y/y_k_vfzxd.css';
import '../../css/v/v5y0ljltn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oesloqbxv wm-shadow"/><path class="c4mgimmib wm-shadow"/><path class="b2big-bjd"/><path class="n-x_jrbss"/><path class="d-a_7iumc"/><path class="y_k_vfzxd"/><path class="v5y0ljltn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:folder-heart"} {...others} />);
}

export default Component;
