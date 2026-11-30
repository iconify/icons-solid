import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/g/gblecp6jb.css';
import '../../css/z/zo0n-0bxn.css';
import '../../css/g/g7sft971f.css';
import '../../css/d/d2b9l-bei.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGHkuKgdiM" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="gblecp6jb"/></mask></defs><g mask="url(#SVGHkuKgdiM)"><path class="zo0n-0bxn"/></g><g mask="url(#SVGHkuKgdiM)"><path class="g7sft971f"/></g><path class="d2b9l-bei"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:battery-charging"} {...others} />);
}

export default Component;
