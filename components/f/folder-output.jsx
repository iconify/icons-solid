import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h2et9nsoq.css';
import '../../css/e/e_c8zp_xv.css';
import '../../css/r/r8oa1xbur.css';
import '../../css/w/wyh4gusmg.css';
import '../../css/z/zqbv0o8gn.css';
import '../../css/p/psra-oonx.css';
import '../../css/g/gx1prnbso.css';
import '../../css/c/cz2hpjbbt.css';
import '../../css/o/o0nz2yb_y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h2et9nsoq wm-k"/><path class="e_c8zp_xv wm-a"/><path class="r8oa1xbur wm-deco"/><path class="wm-k wyh4gusmg"/><path class="wm-a zqbv0o8gn"/><path class="psra-oonx wm-shadow"/><path class="gx1prnbso wm-shine"/><path class="cz2hpjbbt wm-shine"/><path class="o0nz2yb_y wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-output"} {...others} />);
}

export default Component;
