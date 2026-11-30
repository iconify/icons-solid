import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s2xh7utdb.css';
import '../../css/e/em7m-f5ww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="s2xh7utdb"/><path class="em7m-f5ww"/><path class="s2xh7utdb"/><path class="em7m-f5ww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rectangle-circle-duotone"} {...others} />);
}

export default Component;
