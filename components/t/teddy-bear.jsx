import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vml7igb9i.css';
import '../../css/k/k1uos9wpm.css';
import '../../css/e/eklu0tblj.css';
import '../../css/m/m18zo3mph.css';
import '../../css/y/yq9r2yz4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="vml7igb9i wm-shadow"/><path class="k1uos9wpm wm-shadow"/><path class="eklu0tblj"/><path class="m18zo3mph"/><path class="yq9r2yz4v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:teddy-bear"} {...others} />);
}

export default Component;
