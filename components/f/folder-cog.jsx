import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/faw45bxei.css';
import '../../css/n/nos7otbii.css';
import '../../css/v/v1e4fbcdu.css';
import '../../css/m/mrfd8bbji.css';
import '../../css/w/wg6ziwifl.css';
import '../../css/s/shgew9ugv.css';
import '../../css/w/wnwctm0db.css';
import '../../css/f/fn4hprg9s.css';
import '../../css/g/gvvatr54z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="faw45bxei wm-shadow"/><path class="nos7otbii"/><path class="v1e4fbcdu"/><path class="mrfd8bbji"/><path class="wg6ziwifl wm-shine"/><path class="shgew9ugv wm-s"/><path class="wm-s wnwctm0db"/><path class="fn4hprg9s wm-s"/><path class="gvvatr54z wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:folder-cog"} {...others} />);
}

export default Component;
