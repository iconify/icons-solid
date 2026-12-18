import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/n/nauw9nb6e.css';
import '../../css/a/a_0h-1rgt.css';
import '../../css/a/a7d4ey0be.css';
import '../../css/m/m64v_82zn.css';
import '../../css/f/fr_1bebes.css';
import '../../css/c/clehebtlb.css';
import '../../css/r/ri6w1ub5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG9rX5jbdI" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="nauw9nb6e"/></mask></defs><g mask="url(#SVG9rX5jbdI)"><path class="a_0h-1rgt"/></g><path class="a7d4ey0be"/><path class="m64v_82zn"/><path class="fr_1bebes"/><path class="clehebtlb"/><path class="ri6w1ub5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:group"} {...others} />);
}

export default Component;
