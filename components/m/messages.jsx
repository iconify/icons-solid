import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/j/jafo0ybls.css';
import '../../css/k/ki3bjccrd.css';
import '../../css/t/tv_7xl73q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG3K6QpeSg" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="jafo0ybls"/></mask></defs><g mask="url(#SVG3K6QpeSg)"><path class="ki3bjccrd"/></g><path class="tv_7xl73q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:messages"} {...others} />);
}

export default Component;
