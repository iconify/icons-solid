import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xgfhkfb9d.css';
import '../../css/u/u4cpubl1l.css';
import '../../css/q/qw-frqetr.css';
import '../../css/t/tv30-hmry.css';
import '../../css/j/jktw0zb9u.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGhVu07dsg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xgfhkfb9d"/></mask></defs><g mask="url(#SVGhVu07dsg)"><path class="u4cpubl1l"/></g><g mask="url(#SVGhVu07dsg)"><path class="qw-frqetr"/></g><path class="tv30-hmry"/><path class="jktw0zb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:trees"} {...others} />);
}

export default Component;
