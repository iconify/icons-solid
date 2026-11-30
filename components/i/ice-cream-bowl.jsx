import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/tensjm_2v.css';
import '../../css/h/hgec8fjxd.css';
import '../../css/n/nadyvvbqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG5JLn6lwT" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="tensjm_2v"/></mask></defs><g mask="url(#SVG5JLn6lwT)"><path class="hgec8fjxd"/></g><path class="nadyvvbqf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ice-cream-bowl"} {...others} />);
}

export default Component;
