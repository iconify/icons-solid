import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l5y3qehpz.css';
import '../../css/o/o-99zybwe.css';
import '../../css/h/har2w3mkv.css';
import '../../css/g/g6jjwho2g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l5y3qehpz"/><path class="o-99zybwe"/><path class="l5y3qehpz"/><path class="o-99zybwe"/><path class="har2w3mkv"/><path class="g6jjwho2g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:footprints-duotone"} {...others} />);
}

export default Component;
