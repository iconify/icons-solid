import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/n0otu5r-v.css';
import '../../css/y/y8if41bmv.css';
import '../../css/x/x48qhplwd.css';
import '../../css/z/z50iftowg.css';
import '../../css/d/duionkbpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="n0otu5r-v wm-shadow"/><path class="wm-shadow y8if41bmv"/><path class="x48qhplwd"/><path class="z50iftowg"/><path class="duionkbpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:pen-tool"} {...others} />);
}

export default Component;
