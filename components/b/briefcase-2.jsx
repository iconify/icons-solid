import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/u8sbev20j.css';
import '../../css/g/gu0fsn7lr.css';
import '../../css/a/ahqzbebxn.css';
import '../../css/b/bwdrw_biw.css';
import '../../css/e/e8o21cb5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="u8sbev20j"/><path class="gu0fsn7lr"/><path class="ahqzbebxn"/><path class="bwdrw_biw"/><path class="e8o21cb5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:briefcase-2"} {...others} />);
}

export default Component;
