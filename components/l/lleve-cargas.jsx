import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x7s_lvscy.css';
import '../../css/v/vvjur2tby.css';
import '../../css/d/dms53wbmr.css';
import '../../css/z/z4fdhk23k.css';
import '../../css/s/svn510c5s.css';
import '../../css/p/p9_2lgblr.css';

const viewBox = {"width":300,"height":300};
const content = `<path class="x7s_lvscy"/><path class="vvjur2tby"/><path class="dms53wbmr"/><path class="z4fdhk23k"/><path class="svn510c5s"/><path class="p9_2lgblr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:lleve-cargas"} {...others} />);
}

export default Component;
