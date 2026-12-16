import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lfdh9bp-v.css';
import '../../css/d/djn2crbax.css';
import '../../css/j/jgxevjs2d.css';
import '../../css/b/bdshlwlss.css';
import '../../css/x/x6azrdbre.css';
import '../../css/o/ot24yx15p.css';
import '../../css/i/ionl_fgpr.css';
import '../../css/r/r-0xxxb4c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="lfdh9bp-v wm-shadow"/><path class="djn2crbax wm-s"/><path class="jgxevjs2d wm-shadow"/><path class="bdshlwlss"/><path class="x6azrdbre"/><path class="ot24yx15p wm-s"/><path class="ionl_fgpr wm-s"/><path class="r-0xxxb4c wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:user-key"} {...others} />);
}

export default Component;
