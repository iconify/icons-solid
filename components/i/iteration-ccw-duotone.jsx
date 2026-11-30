import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qgfkbzb5p.css';
import '../../css/r/rsak3cfbe.css';
import '../../css/g/gwnzmxb1a.css';
import '../../css/c/c4pmn2eue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qgfkbzb5p"/><path class="rsak3cfbe"/><path class="gwnzmxb1a"/><path class="c4pmn2eue"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:iteration-ccw-duotone"} {...others} />);
}

export default Component;
